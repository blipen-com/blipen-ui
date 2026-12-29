// Testes que não precisam de navegador: node --test. A hidratação, o visual e o peso estão em exemplos/next/testes.
import assert from "node:assert/strict"; import { createHash } from "node:crypto"; import { execFileSync } from "node:child_process"; import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path"; import test from "node:test"; import { createElement as h, Suspense, use } from "react"; import { renderToString, renderToReadableStream } from "react-dom/server";
import * as UI from "../dist/blipen-ui.mjs"; import * as servidor from "../dist/servidor.mjs"; import * as apoio from "../dist/apoio.mjs";
const raiz = join(import.meta.dirname, ".."), le = (f) => readFileSync(join(raiz, f), "utf8"), tipos = le("types/index.d.ts");
const PECAS = readdirSync(join(raiz, "components")).filter((n) => /^[A-Z]/.test(n));

test("tipos: TypeScript estrito aceita os usos certos e recusa os errados", () => { execFileSync(process.execPath, [join(raiz, "node_modules/typescript/bin/tsc"), "-p", join(raiz, "testes/tsconfig.json")], { stdio: "pipe", encoding: "utf8" }); });
test("tipos: cada nome exportado tem tipo, e cada tipo tem um nome exportado", () => {
  assert.deepEqual([...tipos.matchAll(/declare (?:function|const) (\w+)/g)].map((m) => m[1]).sort(), Object.keys(UI).sort());
  assert.deepEqual([...le("types/servidor.d.ts").matchAll(/declare function (\w+)/g)].map((m) => m[1]).sort(), Object.keys(servidor).sort());
  assert.deepEqual([...le("types/apoio.d.ts").matchAll(/declare function (\w+)/g)].map((m) => m[1]).sort(), Object.keys(apoio).sort());
});
test("tipos: IconName é igual ao conjunto de ícones", () => { assert.deepEqual([.../type IconName = ([^;]*);/.exec(tipos)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]).sort(), [...UI.iconNames].sort()); });
test("as 97 peças: cada uma tem o seu arquivo, com tipos e no teste de tipos", () => {
  assert.equal(PECAS.length, 97);
  const usos = le("testes/tipos.tsx");
  for (const n of PECAS.filter((x) => x !== "StepDialog")) {
    assert.ok(UI[n], n); assert.match(usos, new RegExp(`^  ${n}: `, "m"));
    for (const f of [`pecas/${n}.mjs`, `pecas/${n}.d.mts`]) assert.ok(existsSync(join(raiz, "dist", f)), f);
    assert.match(le(`dist/pecas/${n}.mjs`), /^"use client";/);
  }
  assert.doesNotMatch(le("dist/blipen-ui.mjs"), /use client/); // com ele, uma página carregaria as peças de todas
});
test("cada peça de pecas/ traz os comportamentos da página e tem código próprio: o que só repassa é pulado pelo empacotador", () => {
  for (const f of readdirSync(join(raiz, "dist/pecas")).filter((x) => x.endsWith(".mjs") && x !== "LocaleRoot.mjs")) {
    const codigo = le("dist/pecas/" + f);
    assert.match(codigo, /^import "\.\.\/interno\/comportamentos\.mjs";$/m, f); assert.doesNotMatch(codigo, /^export .* from /m, f);
  }
});
const senha = h(UI.TextField, { type: "password", label: "x", optional: true });
const NOME = { "pt-BR": "Mostrar senha", en: "Show password", es: "Mostrar contraseña", fr: "Afficher le mot de passe", de: "Passwort anzeigen", it: "Mostra password" };
test("servidor: cada LocaleRoot no seu idioma, e sem ele, inglês", () => {
  for (const [l, texto] of Object.entries(NOME)) { const html = renderToString(h(UI.LocaleRoot, { locale: l }, senha)); assert.ok(html.includes(texto), l); assert.ok(html.includes(`lang="${l}"`)); }
  assert.ok(renderToString(senha).includes(NOME.en));
});
test("servidor: um pedido que espera dados não pega o idioma do outro", async () => {
  const Espera = ({ dado }) => { use(dado); return senha; };
  const saida = await Promise.all(Object.keys(NOME).map(async (l, i) => {
    const dado = new Promise((r) => setTimeout(r, 40 - i * 6));
    return [l, await new Response(await renderToReadableStream(h(UI.LocaleRoot, { locale: l }, h(Suspense, { fallback: null }, h(Espera, { dado }))))).text()];
  }));
  for (const [l, html] of saida) assert.ok(html.includes(NOME[l]), l);
});
test("servidor.mjs: idioma e tema do pedido", () => {
  const { requestLocale, requestTheme, matchLocale } = servidor;
  assert.equal(requestLocale({ chosen: "it", acceptLanguage: "de" }), "it");
  assert.equal(requestLocale({ chosen: "xx", acceptLanguage: "ja, en;q=0.4, pt-PT;q=0.9" }), "pt-BR");
  assert.equal(requestLocale({ acceptLanguage: "fr;q=0, ja", fallback: "es" }), "es"); assert.equal(requestLocale(), "en");
  assert.equal(matchLocale("es_MX"), "es"); assert.equal(matchLocale("de", ["en"]), null);
  assert.deepEqual(servidor.getLocales(), UI.getLocales());
  assert.deepEqual([undefined, null, "light", "dark", '"><script>'].map(requestTheme), ["dark", "dark", "light", "dark", "dark"]);
});
test("só itens gratuitos da affectUI entram na biblioteca", () => {
  const itens = readdirSync(join(raiz, "src/itens"));
  for (const pago of ["stat-card", "trend-chart"]) assert.ok(!itens.some((f) => f.startsWith(pago)), pago);
});
const desenha = (peca, props, locale = "pt-BR") => renderToString(h(UI.LocaleRoot, { locale }, h(UI[peca], props))).replace(/<!-- -->/g, "");
test("StatCard: número no idioma, texto como veio, e o lado bom não depende só da cor", () => {
  const nota = { label: "Nota", value: 1234.5, change: 6, changeUnit: "pontos", period: "em 30 dias" };
  assert.match(desenha("StatCard", nota), />1\.234,5</); assert.match(desenha("StatCard", nota, "en"), />1,234\.5</); assert.match(desenha("StatCard", { ...nota, value: "1234.5" }), />1234\.5</);
  assert.match(desenha("StatCard", nota), /data-tom="bom" data-rumo="up".*subiu 6 pontos/); assert.match(desenha("StatCard", { ...nota, betterWhen: "lower" }), /data-tom="ruim" data-rumo="up"/);
  assert.match(desenha("StatCard", { ...nota, change: -33, changeUnit: "%", betterWhen: "lower" }), /data-tom="bom" data-rumo="down".*caiu 33%/);
  assert.match(desenha("StatCard", { ...nota, change: 0 }), /data-tom="neutro" data-rumo="same".*sem mudança/);
  assert.doesNotMatch(desenha("StatCard", { label: "Nota", value: 1 }), /ob-indicador__(linha|grafico|pe)/); assert.match(desenha("StatCard", { label: "Nota", value: null }), /sem valor/);
  assert.match(desenha("StatCard", { ...nota, loading: true }), /role="status">Carregando</);
});
test("TrendChart: marcas redondas, linha interrompida, um ponto só, iguais e sem valores", () => {
  const eixo = (current, mais) => [...desenha("TrendChart", { label: "x", labels: current.map((_, i) => "p" + i), current, ...mais }).split("ob-grafico__valores")[1].split("</div>")[0].matchAll(/<span[^>]*>([^<]*)</g)].map((m) => m[1]);
  assert.deepEqual(eixo([58, 61, 82]), ["50", "60", "70", "80", "90"]); assert.deepEqual(eixo([-12, 14]), ["-20", "-10", "0", "10", "20"]); assert.deepEqual(eixo([5, 5, 5]), ["4", "5", "6"]);
  assert.deepEqual(eixo([0, 0]), ["0", "1"]); assert.deepEqual(eixo([0, 1]), ["0", "1"]); assert.deepEqual(eixo([0.1, 0.4]), ["0,1", "0,2", "0,3", "0,4"]); assert.deepEqual(eixo([12, 40], { unit: "%" }), ["10%", "20%", "30%", "40%"]);
  for (const v of [[1e9, 1e9 + 4], [1.2e9, 2.4e9], [1e-7, 9e-7], [3, 999999], [-1e15, 1e15]]) { const m = eixo(v); assert.ok(m.length >= 2 && m.length <= 5, String(m)); assert.equal(new Set(m).size, m.length, String(m)); }
  const linha = (current) => /<path data-serie="atual"[^>]* d="([^"]*)"/.exec(desenha("TrendChart", { label: "x", labels: ["a", "b", "c", "d", "e"], current }))[1];
  assert.equal(linha([1, 2, null, 3, 4]).match(/M/g).length, 2); assert.equal(linha([1, NaN, 3, undefined, 4]), "");
  assert.match(desenha("TrendChart", { label: "x", labels: ["a"], current: [5] }), /ob-grafico__ponto/);
  for (const compact of [false, true]) assert.match(desenha("TrendChart", { label: "x", labels: [], current: [], compact }), /Ainda não há valores/);
});
test("Calendar: meses de quatro a seis semanas, começo da semana e mês mais curto", async () => {
  const { grade, paraNumero: n, paraTexto, somaMes } = await import("../dist/interno/calendario.mjs");
  const de = (d, c) => { const g = grade(n(d), c); return [paraTexto(g.inicio), g.semanas, g.linha, g.coluna]; };
  assert.deepEqual(de("2026-12-25", 1), ["2026-11-30", 5, 3, 4]); assert.deepEqual(de("2026-12-25", 0), ["2026-11-29", 5, 3, 5]);
  assert.deepEqual(de("2027-02-28", 1), ["2027-02-01", 4, 3, 6]); assert.deepEqual(de("2026-08-31", 1), ["2026-07-27", 6, 5, 0]);
  for (const [d, mais, espera] of [["2027-01-31", 1, "2027-02-28"], ["2028-01-31", 1, "2028-02-29"], ["2026-12-31", 1, "2027-01-31"], ["2027-01-15", -1, "2026-12-15"]]) assert.equal(paraTexto(somaMes(n(d), mais)), espera);
  for (const ruim of ["2026-02-30", "2026-13-01", "25/12/2026", "", null, undefined, new Date()]) assert.equal(n(ruim), null, String(ruim));
  for (let d = n("2026-01-01"); d < n("2030-01-01"); d++) for (const c of [0, 1]) { const g = grade(d, c); assert.equal(g.inicio + g.linha * 7 + g.coluna, d); assert.ok(g.linha < g.semanas && g.semanas >= 4 && g.semanas <= 6); }
});
test("Calendar: o servidor escreve no idioma do pedido e, sem um dia escolhido, só guarda o lugar", () => {
  const html = (l, p) => renderToString(h(UI.LocaleRoot, { locale: l }, h(UI.Calendar, p))), p = { defaultValue: "2026-12-25", events: [{ date: "2026-12-25", title: "Ceia" }] };
  assert.match(html("pt-BR", p), /Sexta-feira.*Dezembro de 2026.*aria-label="domingo".*1 compromisso.*Ceia/s);
  assert.match(html("de", p), /Freitag.*Dezember 2026.*aria-label="Montag"/s);
  assert.match(html("en", {}), /data-vaga/); assert.doesNotMatch(html("en", p), /data-vaga/);
});
test("Dropzone, FileItem e FileUpload: o que entra, o que sai e o texto em cada idioma", async () => {
  const { aceita, separa, vista } = await import("../dist/interno/arquivos.mjs"), a = (name, type) => ({ name, type });
  for (const [f, accept, espera] of [[a("x.PDF", ""), ".pdf", true], [a("x.pdf", "application/pdf"), "application/pdf", true], [a("x.heic", "image/heic"), "image/*", true], [a("x.pdf", "application/pdf"), ".png, image/*", false], [a("x.heic", ""), "image/*", true], [a("x.pdf", ""), "image/*", false], [a("x.png", "text/plain"), "image/*", false], [a("x"), undefined, true], [a("x.exe"), "*/*", true]]) assert.equal(aceita(f, accept), espera, f.name + " " + accept);
  for (const [n, espera] of [["foto.png", ["foto", ".png"]], ["LEIA-ME", ["LEIA-ME", ""]], [".env", [".env", ""]], ["a.b.tar", ["a.b", ".tar"]], ["ata 12. reunião geral", ["ata 12. reunião geral", ""]]]) assert.deepEqual(separa(n), espera);
  const { familia } = await import("../dist/interno/arquivos.mjs");
  for (const [n, type, espera] of [["a.PNG", "", "image"], ["a.pdf", "", "pdf"], ["a.b.xlsx", "", "sheet"], ["a.key", "", "slides"], ["a.pem", "", "key"], ["a.tar.gz", "", "zip"], ["png", "", "file"], ["foto", "image/webp", "image"], ["a.xyz", "audio/x", "audio"], ["a.constructor", "", "file"], ["LEIA-ME", "", "file"]]) assert.equal(familia(n, type), espera, n);
  const { comoAbre } = await import("../dist/interno/arquivos.mjs"), f = (type = "") => new Blob(["a"], { type });
  for (const [n, arq, src, espera] of [["a.png", f(), , "imagem"], ["a.png", , , null], ["a.png", , "/a.png", "imagem"], ["a.pdf", , "/capa.png", null], ["a.pdf", f(), "/capa.png", "aba"], ["a.mp4", f(), , "aba"], ["a.json", f(), , "texto"], ["a.csv", f(), , "texto"], ["LEIA-ME", f("text/plain"), , "texto"], ["a.docx", f(), , null], ["a.zip", f(), , null], ["a.pem", f("text/plain"), , null]]) assert.equal(comoAbre(n, arq, src), espera, n);
  const l = (s) => [...s].map((id) => ({ id })), ve = (v) => v.map((x) => (x.sai ? x.file.id : x.file.id.toUpperCase())).join("");
  const um = vista([], l("abcd")), dois = vista(um, l("ad")), tres = vista(dois, l("ade"));
  assert.equal(ve(um), "ABCD"); assert.equal(ve(dois), "AbcD"); assert.equal(ve(tres), "AbcDE"); assert.equal(ve(vista(tres, l("abde"))), "ABcDE"); assert.equal(ve(vista(um, [])), "abcd");
  const html = (idioma, p) => renderToString(h(UI.LocaleRoot, { locale: idioma }, p)).replace(/<!-- -->/g, "").replace(/[\u00a0\u202f]/g, " ");
  const envio = h(UI.FileUpload, { onRemove() {}, accept: ".png,.jpg,.pdf", maxSize: 20e6, files: [{ id: "1", name: "a.pdf", size: 3.1e6, loaded: 1e6, secondsLeft: 4 }] });
  assert.match(html("pt-BR", envio), /1 arquivo · adicione.*Solte arquivos aqui.*PNG, JPG ou PDF · até 20 MB.*32%.*1,0 de 3,1 MB · faltam 4 s.*aria-valuenow="32".*Cancelar: a\.pdf/s);
  assert.match(html("en", envio), /1 file · add.*PNG, JPG, or PDF · up to 20 MB.*1\.0 of 3\.1 MB · 4 s left/s);
  assert.match(html("pt-BR", h(UI.FileItem, { name: "a.pdf", size: 5, loaded: 5 })), /data-estado="done".*data-familia="pdf"/s); assert.match(html("pt-BR", h(UI.FileItem, { name: "a.pdf", error: "Caiu" })), /data-estado="error".*Caiu/s);
});
test("PermissionFlow: o servidor escreve no idioma do pedido, na etapa certa, e o resumo diz o que foi permitido", () => {
  const steps = [{ id: "a", icon: "bell", title: "Avisos", label: "Notificações" }, { id: "b", icon: "pin", title: "Lugar", label: "Local" }];
  const html = (l, p) => renderToString(h(UI.LocaleRoot, { locale: l }, h(UI.PermissionFlow, { steps, ...p }))).replaceAll("<!-- -->", "");
  assert.match(html("pt-BR", {}), /role="status">Etapa 1 de 2\. Avisos</); assert.match(html("de", { defaultStep: 2 }), /role="status">Schritt 2 von 2\. Lugar</);
  const fim = html("pt-BR", { defaultStep: 9, defaultGranted: ["b"] });
  assert.match(fim, /role="status">Concluído\. Tudo pronto</); assert.match(fim, />Notificações: Não permitido</); assert.match(fim, />Local: Permitido</);
  assert.doesNotMatch(fim, /Pular/); assert.match(html("pt-BR", { onSkip() {} }), /Pular/);
});
test("Keypad: o servidor desenha as teclas no idioma do pedido, sem escrever o valor", () => {
  const html = (l, p) => renderToString(h(UI.LocaleRoot, { locale: l }, h(UI.Keypad, p))), acao = { icon: "face", label: "Rosto", onClick() {} };
  const pt = html("pt-BR", { defaultValue: "7391", length: 6, action: acao });
  assert.match(pt, /aria-label="Teclado numérico"/); assert.match(pt, /aria-label="Apagar"/); assert.match(pt, /aria-label="Rosto"/); assert.doesNotMatch(pt, /7391/);
  assert.equal(pt.match(/<button/g).length, 12); assert.equal(html("en", { letters: false }).match(/<button/g).length, 11);
  assert.match(html("de", {}), /aria-label="Ziffernblock"/); assert.doesNotMatch(html("en", { letters: false }), /GHI/); assert.match(html("en", {}), /GHI/);
});
test("PricingTable: a conta do mês, do ano e das pessoas", async () => {
  const { conta, casas } = await import("../dist/interno/preco.mjs"), pro = { price: { month: 24, year: 19 } };
  assert.deepEqual(conta(pro, "month", 5), { total: 120, anual: false, desconto: 0, economia: 0 });
  assert.deepEqual(conta(pro, "year", 5), { total: 95, anual: true, desconto: 1 - 19 / 24, economia: 300 });
  assert.equal(conta({ price: { month: 19.9 } }, "year", 3).total, 59.7); assert.equal(conta({ price: 12 }, "year").anual, false);
  assert.equal(conta({ price: { month: 10, year: 12 } }, "year").economia, 0); assert.equal(conta({ priceLabel: "x" }, "month"), null);
  assert.deepEqual(casas(1234.5, "BRL", "pt-BR"), { simbolo: "R$", antes: true, inteiro: ["4", "3", "2", ".", "1"], fracao: [",", "5", "0"] });
  assert.deepEqual(casas(95, "EUR", "de"), { simbolo: "€", antes: false, inteiro: ["5", "9"], fracao: [] });
});
test("PricingTable: o servidor já entrega o preço, no idioma do pedido", () => {
  const html = (l, x) => renderToString(h(UI.LocaleRoot, { locale: l }, h(UI.PricingTable, { currency: "BRL", defaultPeriod: "year", plans: [{ id: "a", name: "Pro", price: { month: 24, year: 19 }, seats: { min: 5, max: 9 } }], ...x })));
  assert.match(html("pt-BR"), /R\$\s95 por mês/); assert.match(html("pt-BR"), /Cobrança anual · economia de R\$\s300/); assert.match(html("en"), /R\$95 per month/);
  assert.doesNotMatch(html("pt-BR", { plans: [{ id: "a", name: "Pro", price: 10 }] }), /role="radiogroup"/); // sem preço por ano, não há período a trocar
});
const semDuro = (s) => s.replace(/[\u00a0\u202f]/g, " "), mil = (n) => "R$ " + n + " mil";
test("GoalGauge: o que falta, a porcentagem que não chega antes da hora e o que passa da meta", () => {
  const html = (value, l, mais) => semDuro(desenha("GoalGauge", { label: "Vendas", value, goal: 120, format: mil, ...mais }, l));
  assert.match(html(84), /role="meter" aria-label="Vendas".*aria-valuemax="150" aria-valuenow="84" aria-valuetext="R\$ 84 mil, 70% da meta, Faltam R\$ 36 mil"/); assert.match(html(119), /Falta R\$ 1 mil/);
  assert.match(html(119.9), /99% da meta/); assert.match(html(120), /100% da meta.*Meta batida/); assert.match(html(138), /115% da meta.*R\$ 18 mil acima da meta/);
  assert.match(html(null), /aria-valuetext="sem valor"/); assert.doesNotMatch(html(null), /da meta|Faltam/); assert.match(html(84, "de"), /70 % des Ziels.*Noch R\$ 36 mil/);
  assert.match(html(5, "pt-BR", { goal: 0 }), /aria-valuetext="R\$ 5 mil"/); assert.match(html(0, "pt-BR", { goal: 0 }), /aria-valuemax="1"/); assert.doesNotMatch(html(5, "pt-BR", { max: 10, goal: NaN }), /NaN/);
});
test("RankBars: do maior para o menor, empate na ordem que veio, sem valor no fim", () => {
  const nomes = (...v) => [...desenha("RankBars", { label: "x", items: v.map((value, i) => ({ id: i, label: "n" + i, value })) }).matchAll(/ob-ranking__nome">(\w+)</g)].map((m) => m[1]).join("");
  assert.equal(nomes(22, 27, 16), "n1n0n2"); assert.equal(nomes(5, null, 5, 9), "n3n0n2n1"); assert.equal(nomes(null, undefined, NaN), "n0n1n2"); assert.equal(nomes(-3, -1), "n1n0");
  assert.equal(desenha("RankBars", { label: "x", items: [{ id: 1, label: "a", value: 2 }, { id: 2, label: "b", value: 1 }] }).match(/data-primeiro/g).length, 1); assert.doesNotMatch(desenha("RankBars", { label: "x", items: [{ id: 1, label: "a", value: 0 }] }), /data-primeiro/);
});
test("StageFunnel: a parte que passa e a maior perda", async () => {
  const { passagens } = await import("../dist/interno/funil.mjs");
  assert.equal(passagens([142, 88, 41, 23]).pior, 1); assert.equal(passagens([5, 5, 8]).pior, -1); assert.equal(passagens([]).pior, -1); assert.deepEqual(passagens([0, 3, null, 4]).taxas, [null, null, null]);
  const html = (n, unit, l) => semDuro(desenha("StageFunnel", { label: "x", unit, stages: n.map((value, i) => ({ label: "E" + i, value })) }, l)), plural = (n) => (n === 1 ? "pessoa" : "pessoas");
  assert.match(html([118, 90, 62, 19], plural), /Maior perda: <b>de E2 para E3<\/b>, 43 pessoas</); assert.match(html([3, 2], plural), /, 1 pessoa</); assert.match(html([10, 4], undefined, "en"), /Biggest drop: <b>from E0 to E1<\/b>, 6</);
  assert.doesNotMatch(html([5, 5]), /Maior perda/); assert.match(html([5, null]), /sem valor/); assert.doesNotMatch(html([0, 0]) + html([]), /NaN|Infinity|Maior perda/);
});
test("PeriodPicker: o mês é um texto, e o botão o escreve no idioma do pedido", async () => {
  const { paraMes, mesEmTexto } = await import("../dist/interno/periodo.mjs");
  for (const m of ["2026-01", "2026-12", "0099-07"]) assert.equal(mesEmTexto(paraMes(m)), m);
  for (const ruim of ["2026-13", "2026-00", "2026-1", "2026-12-01", "", null, undefined, new Date()]) assert.equal(paraMes(ruim), null, String(ruim));
  assert.match(desenha("PeriodPicker", { defaultValue: "2026-12", label: "Resultados" }), /aria-label="Resultados: Dezembro de 2026"/); assert.match(desenha("PeriodPicker", { value: "2026-03" }, "de"), />März 2026</); assert.match(desenha("PeriodPicker", {}, "fr"), />Choisissez un mois</);
});
test("AskBar: o servidor escreve no idioma do pedido", () => {
  const p = { onAsk() {}, suggestions: ["Comparar"] };
  assert.match(desenha("AskBar", p), /aria-label="Faça um pedido" placeholder="O que você quer ver\?".*aria-label="Enviar pedido" aria-disabled="true".*Comparar/s); assert.match(desenha("AskBar", p, "it"), /Fai una richiesta/);
});
test("VoiceDial: cada estado tem o seu nome e o que o toque faz; o volume fica entre 0 e 1", async () => {
  const { gota, volume } = await import("../dist/interno/voz.mjs"), html = (p, l) => desenha("VoiceDial", p, l);
  assert.match(html({}), /aria-label="Falar com o assistente".*data-estado="idle".*Pronto.*Toque e diga o que precisa/s); assert.match(html({ state: "listening", text: "Oi, tudo bem" }), /aria-label="Parar de ouvir".*Ouvindo.*>Oi,</s);
  assert.match(html({ state: "thinking" }), /aria-label="Cancelar".*Pensando/s); assert.match(html({ state: "speaking" }, "de"), /aria-label="Antwort stoppen".*Spricht/s); assert.match(html({ state: "outro" }), /data-estado="idle"/);
  assert.equal(volume(3, 0), 1); assert.equal(volume(() => -1, 0), 0); assert.equal(volume(0.4, 0), 0.4); for (const v of [undefined, null, NaN, () => undefined]) assert.ok(volume(v, 1) > 0.1 && volume(v, 1) < 0.5);
  assert.match(gota(1, 2, 0), /^M[\d.]+ [\d.]+(Q[\d.]+ [\d.]+ [\d.]+ [\d.]+){28}Z$/);
});
test("VoiceBar: os mesmos estados, com microfone parada e o de parar nos outros", () => {
  const icone = (state) => /<button[^>]*>(.*?)<\/button>/s.exec(desenha("VoiceBar", { state }))[1];
  assert.match(desenha("VoiceBar", { state: "speaking" }), /aria-label="Parar a resposta".*Falando/s); assert.equal(desenha("VoiceBar", {}).match(/<i><\/i>/g).length, 30);
  assert.notEqual(icone("idle"), icone("listening")); assert.equal(icone("listening"), icone("thinking"));
});
test("Conversation: quem falou, a espera e o botão do campo", () => {
  const html = (p, l) => desenha("Conversation", { onSend() {}, messages: [{ id: 1, from: "me", text: "Oi" }, { id: 2, from: "them", text: "Olá" }], ...p }, l);
  assert.match(html({}), /role="log" aria-label="Conversa".*data-de="me">.*Você: .*Oi.*data-de="them">.*Resposta: .*Olá/s); assert.match(html({ theirName: "Marina" }), /Marina: /); assert.doesNotMatch(html({}), /data-entra|Escrevendo/);
  assert.match(html({ waiting: true }), /Escrevendo/); assert.match(html({}), /type="submit"[^>]*aria-label="Enviar mensagem" aria-disabled="true"/); assert.match(html({ onDictate() {} }), /type="button"[^>]*aria-label="Ditar"/);
  assert.match(html({ onDictate() {}, defaultValue: "a" }), /type="submit"[^>]*aria-label="Enviar mensagem"/); assert.match(html({ onDictate() {}, dictating: true, defaultValue: "a" }), /aria-label="Parar de ditar"/); assert.match(html({}, "fr"), /Vous : /);
});
test("DayStrip: o que passou, o próximo, a janela de quatro e a hora de cada idioma", async () => {
  const { emMinutos, duracao, monta } = await import("../dist/interno/dia.mjs"), it = (...h) => h.map((time) => ({ time, label: "c" + time }));
  assert.equal(emMinutos("7:05"), 425); assert.equal(emMinutos("00:00"), 0); for (const ruim of ["24:00", "7h", "07:60", "", null, undefined, new Date(NaN)]) assert.equal(emMinutos(ruim), null, String(ruim));
  assert.deepEqual(monta(it("09:30", "07:00", "08:30"), 425).map((x) => [x.time, x.passou, x.proximo]), [["07:00", true, false], ["08:30", false, true], ["09:30", false, false]]);
  const seis = it("06:00", "07:00", "08:00", "09:00", "10:00", "11:00"), vistos = (n) => monta(seis, n).map((x) => +x.time.slice(0, 2)).join();
  assert.equal(vistos(500), "8,9,10,11"); assert.equal(vistos(430), "7,8,9,10"); assert.equal(vistos(0), "6,7,8,9"); assert.equal(vistos(1200), "8,9,10,11"); assert.equal(vistos(null), "6,7,8,9"); assert.equal(monta([], 10).length, 0);
  const html = (p, l) => semDuro(desenha("DayStrip", p, l)), itens = [{ id: 1, time: "7:00", label: "Treino" }, { id: 2, time: "13:30", label: "Aula" }];
  assert.match(html({ now: "06:10", items: itens }), /dateTime="07:00"[^>]*>7:00<.*<b>Treino<\/b> em 50 min/s); assert.match(html({ now: "09:55", items: itens }), /já passou.*<b>Aula<\/b> em 3 h 35 min/s); assert.match(html({ now: "20:00", items: itens }), /Nada mais por hoje/);
  assert.match(html({ now: "06:00", items: itens }, "en"), /<span>1:30<\/span> <small>PM<\/small>.*<b>Treino<\/b> in 1 hr</s); assert.match(html({ now: "06:10", items: [{ ...itens[0], time: "6:30", was: "7:00" }] }), /<b>Treino<\/b> mudou: <s>7:00<\/s>.*<b>6:30<\/b>/s);
  assert.doesNotMatch(html({ now: "08:00", items: [{ ...itens[0], was: "6:00" }] }), /mudou/); assert.doesNotMatch(html({ items: itens }), /data-passou|data-proximo|Nada mais/); assert.match(html({ loading: true }), /aria-busy="true".*Carregando/s); assert.equal(duracao(60).replace(/\s/g, " "), "1 hr"); // fora de uma página, vale o inglês
});
test("ActionButton: antes e depois, com e sem volta", () => {
  const html = (p, l) => desenha("ActionButton", { onAction() {}, children: "Adicionar", ...p }, l);
  assert.match(html({}), /<button type="button" class="ob-acao__peca">.*Adicionar/s); assert.doesNotMatch(html({}), /Desfazer/); assert.match(html({ defaultDone: true, onUndo() {} }), /ob-acao__peca" data-feito="".*Pronto.*Desfazer/s); assert.match(html({ defaultDone: true, doneLabel: "No calendário" }), /No calendário/);
});
test("FeatureGrid: os principais em cima, e nenhuma linha com buraco", async () => {
  const { vao } = await import("../dist/interno/incluido.mjs");
  for (const porLinha of [2, 3]) for (let n = 1; n <= 12; n++) { let linha = 0; for (let i = 0; i < n; i++) { linha += vao(i, n, porLinha); assert.ok(linha <= 6, `${n} de ${porLinha}`); if (linha === 6) linha = 0; } assert.equal(linha, 0, `${n} de ${porLinha}`); }
  assert.match(desenha("FeatureGrid", { label: "Incluído", items: [{ label: "Dados" }, { label: "Site", main: true }] }), /aria-label="Incluído">.*data-grande.*Site.*Dados/s);
});
test("DockBar: abas com nome, e o + só com ações", () => {
  const items = [{ id: "a", label: "Início", icon: "all" }, { id: "b", label: "Extrato", icon: "history" }];
  assert.doesNotMatch(desenha("DockBar", { items }), /ob-doca__mais/);
  const html = desenha("DockBar", { items, defaultValue: "b", label: "Seções", actions: [{ id: "n", label: "Novo gasto", icon: "plus" }] }, "en");
  assert.match(html, /aria-label="Create" aria-expanded="false"/); assert.match(html, /aria-current="page"[^]*Extrato/); assert.doesNotMatch(html, /aria-current="page"[^]*Início/);
});
test("RowActions: cada ação diz de que linha é, e segurar abre um menu", () => {
  const p = { items: [{ id: 1, title: "Corrida" }], actions: [{ id: "a", label: "Apagar", icon: "trash", danger: true }] };
  assert.match(desenha("RowActions", p), /aria-label="Apagar: Corrida"/); assert.match(desenha("RowActions", p, "de"), /Aktionen: Corrida/);
  assert.match(desenha("RowActions", { ...p, variant: "hold" }), /aria-haspopup="menu" aria-expanded="false"/);
});
test("DayList: a hora de cada idioma, e o dia sem nada não aparece", () => {
  const days = [{ label: "Hoje", items: [{ time: "9:05", title: "Entrega", tone: "good" }] }, { label: "Ontem", items: [] }], html = desenha("DayList", { days });
  assert.match(html, /dateTime="09:05"/i); assert.doesNotMatch(html, /Ontem/); assert.match(desenha("DayList", { days }, "en"), /9:05.*AM/); assert.match(desenha("DayList", { days: [] }), /<p>[^<]+<\/p>/);
});
test("CallPanel: os botões de cada momento, e o tempo", async () => {
  const { relogio } = await import("../dist/interno/chamada.mjs");
  assert.deepEqual([0, 75, 3599, 3675].map(relogio), ["00:00", "01:15", "59:59", "1:01:15"]);
  const nada = () => {};
  assert.match(desenha("CallPanel", { state: "ringing", name: "Portaria" }), /aria-label="Recusar"[^]*aria-label="Atender"/);
  const fala = desenha("CallPanel", { state: "talking", name: "Portaria", muted: true, onMutedChange: nada }); assert.match(fala, /<button[^>]*aria-pressed="true"[^>]*aria-label="Desligar o microfone"/); assert.doesNotMatch(fala, /Alto-falante/);
  assert.doesNotMatch(desenha("CallPanel", { state: "declined", name: "Portaria" }), /<button/);
});
test("TimedRequest: o prazo, a resposta e o fim", () => {
  const p = { title: "Visita", seconds: 90, actions: [{ id: "s", label: "Liberar", main: true }] };
  assert.match(desenha("TimedRequest", p), />1:30</); assert.match(desenha("TimedRequest", { ...p, left: 1 }), /aria-label="Falta 1 segundo"/);
  const fim = desenha("TimedRequest", { ...p, left: 0 }); assert.match(fim, /O prazo acabou/); assert.doesNotMatch(fim, /<button/);
});
test("TimeRange: a conta das horas, a régua que cabe e o mostrador", async () => {
  const { emFaixa, emHora, comeco } = await import("../dist/interno/horario.mjs");
  assert.deepEqual(emFaixa({ start: "22:00", end: "07:00" }), { a: 1320, n: 540 }); assert.deepEqual(emFaixa({ start: "08:00", end: "08:00" }), { a: 480, n: 1440 }); assert.equal(emHora(1500), "01:00"); assert.equal(emHora(-30), "23:30");
  for (let a = 0; a < 1440; a += 30) for (let n = 30; n < 1440; n += 30) assert.ok(((a - comeco(a, n) + 1440) % 1440) + n <= 1440, a + " " + n);
  assert.equal(comeco(480, 600), 0); assert.equal(comeco(1320, 540), 720);
  for (const variant of ["ruler", "clock"]) { const html = desenha("TimeRange", { variant, label: "Silêncio" }); assert.equal(html.match(/role="slider"/g).length, 2); assert.match(html, /aria-valuetext="22:00"/); }
  assert.match(desenha("TimeRange", {}, "en"), /10:00.*PM/);
});
test("ReorderList: mudar de lugar e onde a linha cairia", async () => {
  const { muda, lugar } = await import("../dist/interno/ordem.mjs"), caixas = [[0, 56], [68, 56], [136, 90], [238, 56]];
  assert.deepEqual(muda(["a", "b", "c"], 0, 2), ["b", "c", "a"]); assert.deepEqual([0, 60, 70, 400].map((d) => lugar(caixas, 0, d)), [0, 0, 1, 3]); assert.equal(lugar(caixas, 3, -400), 0);
  const items = [{ id: 1, label: "Fixo" }]; assert.match(desenha("ReorderList", { items }), />1º</); assert.match(desenha("ReorderList", { items }, "de"), />1\.</);
});
test("PostCard: conversas de um nível, com a apagada no lugar", async () => {
  const { conversas } = await import("../dist/interno/mural.mjs"), l = [{ id: 1 }, { id: 2, replyTo: 1 }, { id: 3, replyTo: 2 }, { id: 4 }, { id: 5, replyTo: 99 }, { id: 6, deleted: true }], f = conversas(l);
  assert.deepEqual(f.map((x) => [x.id, x.respostas.map((r) => r.id)]), [[1, [2, 3]], [4, []], [99, [5]]]); assert.equal(f[2].dono, undefined);
  assert.equal(conversas([{ id: 1, replyTo: 2 }, { id: 2, replyTo: 1 }]).flatMap((x) => [x.id, ...x.respostas]).length > 0, true); // um círculo não trava
  const html = desenha("PostCard", { author: "Ana", title: "Aviso", comments: [{ id: 1, author: "Rui", text: "Oi" }, { id: 2, author: "Bia", text: "Olá", replyTo: 1 }], onComment: () => {}, defaultOpen: true });
  assert.match(html, /aria-label="Ver 1 resposta: Rui"/); assert.doesNotMatch(html, /Curtir/);
});
test("CodeScanner: sempre há uma saída, e sem câmera ele diz o que fazer", () => {
  assert.match(desenha("CodeScanner", { onType: () => {} }), /Digitar o código/); assert.match(desenha("CodeScanner", { state: "blocked" }), /Ligue a câmera nos ajustes do aparelho\.</); assert.match(desenha("CodeScanner", { state: "found" }), /Código lido/);
});
test("WalletCard: só os quatro últimos números, e sem limite não há barra", () => {
  const cards = [{ id: "a", name: "Casa", last4: "7730", bill: { amount: 250, limit: 1000 } }, { id: "b", name: "Dia", last4: "0916", bill: { amount: 30 } }], html = semDuro(desenha("WalletCard", { cards, currency: "BRL" }));
  assert.match(html, /R\$ 250,00/); assert.match(html, /25% do limite/); assert.equal(html.match(/do limite/g).length, 1); assert.doesNotMatch(desenha("WalletCard", { cards: [], currency: "BRL" }), /ob-carteira/);
  assert.equal(desenha("WalletCard", { cards, currency: "BRL", variant: "stack" }).match(/aria-pressed="true"/g).length, 1);
});
test("ShareChart: a quinta parte em diante vira Outros; blocos e bolhas não se cobrem", async () => {
  const { reparte, blocos, bolhas } = await import("../dist/interno/partes.mjs"), parts = [5, 4, 3, 2, 1, 1].map((value, i) => ({ id: "p" + i, label: "P" + i, value }));
  assert.deepEqual(reparte(parts, "Outros").map((x) => [x.label, x.value]), [["P0", 5], ["P1", 4], ["P2", 3], ["P3", 2], ["Outros", 2]]);
  for (const l of [[1], [3, 1], [5, 3, 2], [48, 29, 14, 9], [30, 20, 20, 20, 10], [97, 1, 1, 1]]) {
    const area = blocos(l).reduce((a, [, , w, h]) => a + w * h, 0), b = bolhas(l); assert.ok(Math.abs(area - 1) < 1e-9, l + ": " + area);
    b.forEach((p, i) => { assert.ok(p.x - p.r > -2 && p.x + p.r < 302 && p.y - p.r > -2 && p.y + p.r < 258, l + " sai da caixa"); b.slice(i + 1).forEach((q) => assert.ok(Math.hypot(p.x - q.x, p.y - q.y) >= p.r + q.r, l + " se cobrem")); });
  }
  for (const variant of ["ring", "blocks", "bubbles"]) assert.match(desenha("ShareChart", { variant, label: "x", parts: [] }), /ob-parte__diz">[^<]+</);
});
test("FlowChart: o que sobra passa ao período seguinte, e a falta é dita", async () => {
  const { tinha } = await import("../dist/interno/fluxo.mjs"), periods = [{ label: "Nov", name: "novembro", in: 100, out: 60 }, { label: "Dez", name: "dezembro", in: 50, out: 80 }];
  assert.deepEqual(tinha(periods, 10), [10, 50]); assert.deepEqual(tinha([periods[0], { ...periods[1], opening: 7 }], 10), [10, 7]);
  assert.match(desenha("FlowChart", { label: "x", periods }), /Faltou em dezembro/); assert.match(desenha("FlowChart", { label: "x", periods, value: "Nov" }), /Sobrou em novembro/);
  assert.match(semDuro(desenha("FlowChart", { label: "x", periods, variant: "bridge", opening: 10 })), /Terminou com <b>30<\/b> a menos/);
});
test("ColorPicker: escrever e ler a cor, e o ícone que se lê por cima", async () => {
  const { escreveCor, leCor, pedeBranco } = await import("../dist/interno/cor.mjs");
  assert.equal(leCor("azul"), null); assert.deepEqual(leCor("#4BC87A"), { h: 143, l: 54 });
  for (let h = 0; h < 360; h += 7) for (const l of [35, 50, 80]) { const v = leCor(escreveCor(h, l)); assert.ok(Math.min(Math.abs(v.h - h), 360 - Math.abs(v.h - h)) <= 1 && Math.abs(v.l - l) <= 1, h + " " + l); }
  assert.equal(pedeBranco("#3654D9"), true); assert.equal(pedeBranco("#4BC87A"), false);
  assert.match(desenha("ColorPicker", { defaultValue: "#4BC87A" }), /aria-valuetext="verde-água, #4BC87A"/);
});
test("os seis idiomas têm as mesmas chaves", () => {
  const chaves = le("src/i18n.jsx").split("\nconst KEYS")[0].split(/\n  (?:"pt-BR"|\w\w): \{/).slice(1).map((b) => [...b.matchAll(/^    "(aui\.[^"]+)":/gm)].map((m) => m[1]).sort());
  assert.equal(chaves.length, 6); for (const c of chaves) assert.deepEqual(c, chaves[0]);
});
test("Notice: o tom dá o ícone e o jeito de anunciar, e só a frase é lida como aviso", () => {
  const de = (props) => desenha("Notice", { children: "Pronto.", ...props });
  assert.match(de({}), /data-tone="neutral"/); assert.doesNotMatch(de({}), /<svg|role=/);
  assert.match(de({ tone: "success" }), /<svg.*<p role="status">Pronto\.<\/p>/s); assert.match(de({ tone: "danger" }), /<p role="alert">Pronto\.<\/p>/);
  assert.doesNotMatch(de({ tone: "warning" }), /role=/); assert.match(de({ tone: "warning", live: "polite" }), /<p role="status">/);
  assert.doesNotMatch(de({ tone: "danger", icon: null, live: "off" }), /<svg|role=/); assert.match(de({ icon: "history" }), /<svg/);
  assert.match(de({ tone: "danger", action: h("button", null, "Tentar"), note: "Nada mudou" }), /<\/p><div class="ob-notice__acao"><button>Tentar<\/button><\/div><small>Nada mudou<\/small>/);
});
test("LoadMore: a conta só aparece quando combina, e os textos vêm no idioma ou do produto", () => {
  const de = (props, locale) => desenha("LoadMore", { onMore: async () => {}, hasMore: true, count: 50, ...props }, locale);
  const CONTA = { "pt-BR": ["50 de 1.256", "Ver mais"], en: ["50 of 1,256", "Show more"], es: ["50 de 1256", "Ver más"], fr: ["50 sur 1\u202f256", "Voir plus"], de: ["50 von 1.256", "Mehr anzeigen"], it: ["50 di 1256", "Mostra altro"] };
  for (const [l, [conta, botao]] of Object.entries(CONTA)) { const html = de({ total: 1256 }, l); assert.ok(html.includes(`<p class="ob-mais__conta">${conta}</p>`), l); assert.ok(html.includes(`>${botao}</span>`), l); }
  for (const p of [{}, { total: null }, { total: 50 }, { total: 49 }]) { assert.doesNotMatch(de(p), /<p/); assert.match(de(p), /data-so="true"/); }
  assert.match(de({ hasMore: false, total: 50 }), /<p tabindex="-1" class="ob-mais__conta">50 de 50<\/p><\/div>/i); assert.doesNotMatch(de({ hasMore: false, total: 50 }), /<button/);
  for (const p of [{}, { total: 56 }]) assert.match(de({ hasMore: false, ...p }), /<p tabindex="-1" class="ob-sr">Fim da lista<\/p><\/div>/i);
  assert.match(de({ total: 56, label: "Ver mais antigas", countText: (n, t) => `${n}/${t}` }), />50\/56<.*>Ver mais antigas</s); assert.match(de({ hasMore: false, endText: "É só isso" }), />É só isso</);
});
test("AmountField: a conta é na menor parte da moeda, e o símbolo fica do lado de cada idioma", () => {
  const de = (props, locale) => desenha("AmountField", { currency: "BRL", balance: 428000, value: "26000", ...props }, locale).replace(/[\u00a0\u202f]/g, " ");
  const html = de({ steps: [5000] });
  assert.match(html, /value="260,00"/); assert.match(html, /Sobram <b>R\$ 4\.020,00<\/b>/); assert.match(html, /Saldo R\$ 4\.280,00/); assert.match(html, /aria-label="Somar R\$ 50"[^>]*>\+ R\$ 50</); assert.match(html, /<small>R\$<\/small><span>/);
  assert.match(de({ currency: "EUR" }, "de"), /<\/span><small>€<\/small>/); assert.match(de({ currency: "JPY", value: "260", balance: 5000 }, "en"), /value="260".*<b>¥4,740<\/b> left/s);
  assert.match(de({ value: "428001" }), /aria-invalid="true".*Faltam <b>R\$ 0,01<\/b>/s); assert.match(de({ value: "428001" }), /role="status">Seu saldo é R\$ 4\.280,00\. Diminua o valor\.</);
  assert.doesNotMatch(de({ value: "428000" }), /aria-invalid/); assert.match(de({ error: "Limite do dia" }), /role="status">Limite do dia</);
  for (const v of ["", "0", "000"]) assert.match(de({ value: v }), /data-vazio="true".*value="0,00"/s);
});
test("SendFlight: o fio vai de borda a borda, para onde quer que esteja quem recebe", async () => {
  const { caminho } = await import("../dist/interno/viagem.mjs"), r = (left, top) => ({ left, top, right: left + 40, bottom: top + 20, width: 40, height: 20 });
  assert.equal(caminho(r(0, 100), r(60, 0)), "M20 94C20 60 80 60 80 26"); assert.equal(caminho(r(0, 0), r(0, 100)), "M20 26C20 60 20 60 20 94");
  assert.equal(caminho(r(0, 0), r(100, 10)), "M46 10C70 10 70 20 94 20"); assert.equal(caminho(r(100, 0), r(0, 0)), "M94 10C70 10 70 10 46 10");
});
test("peças de envio: os textos nos seis idiomas, e só o que a pessoa pode usar", () => {
  const T = { "pt-BR": ["Outra", "Enviado"], en: ["Other", "Sent"], es: ["Otra", "Enviado"], fr: ["Autre", "Envoyé"], de: ["Andere", "Gesendet"], it: ["Altra", "Inviato"] }, people = [{ id: "a", name: "Nina Prado" }, { id: "b", name: "Caio Lemos" }];
  for (const [l, [outra, feito]] of Object.entries(T)) { assert.ok(desenha("PersonPicker", { people, onOther() {} }, l).includes(`>${outra}<`), l); assert.ok(desenha("Receipt", { title: "x" }, l).includes(`<span>${feito}</span>`), l); }
  const fila = desenha("PersonPicker", { people }); assert.equal(fila.match(/tabindex="0"/gi).length, 1); assert.doesNotMatch(fila, /aria-checked="true"|Outra/); assert.match(fila, /aria-label="Nina Prado".*>Nina</s);
  assert.doesNotMatch(desenha("Receipt", { title: "x", status: "failed" }), /<button/); assert.match(desenha("Receipt", { title: "x", status: "failed", onRetry() {} }), /Tentar de novo/); assert.doesNotMatch(desenha("Receipt", { title: "x", copyable: false }), /<button/);
  assert.match(desenha("HoldButton", { children: "Segurar", onConfirm() {} }), /<button type="button" class="ob-prende__botao" data-fase="livre"/);
});
// Conferidos com outro gerador, módulo por módulo, nas 40 versões. O resumo guarda o desenho inteiro.
const { desenhaQr } = await import("../src/qr.js"), resumo = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
test("código QR: o desenho é o do padrão, da menor à maior versão", () => {
  for (const [texto, lado, soma] of [["https://exemplo.com", 25, "c33050dc1725455d"], ["ação 🔑 日本", 25, "b403732a5abb6558"], ["x".repeat(150), 49, "56b7d8cbecf6c299"], ["x".repeat(2331), 177, "9a4a333ba7fdd92a"]]) {
    const r = desenhaQr(texto); assert.equal(r.lado, lado); assert.equal(resumo(r.d), soma);
  }
  for (const [n, lado] of [[14, 21], [15, 25], [26, 25], [27, 29], [180, 53], [181, 57]]) assert.equal(desenhaQr("x".repeat(n)).lado, lado, String(n)); // o limite de cada versão no padrão
});
test("QrCode: quatro módulos de margem, e o conteúdo não aparece no HTML nem no erro", () => {
  const html = desenha("QrCode", { value: "exemplo-que-nao-se-mostra", label: "Código do convite" });
  assert.match(html, /viewBox="-4 -4 33 33" width="217"/); assert.match(html, /role="img" aria-label="Código do convite"/); assert.doesNotMatch(html, /exemplo-que/);
  assert.throws(() => desenhaQr("segredo".repeat(400)), (e) => e instanceof RangeError && !/segredo/.test(e.message));
});
test("BlipenUiMark: diz o nome, usa a cor do texto e troca de desenho até 24px", () => {
  const grande = desenha("BlipenUiMark", { size: 25 }), pequeno = desenha("BlipenUiMark", { size: 24 });
  for (const s of [grande, pequeno]) { assert.match(s, /aria-label="Blipen UI"/); assert.match(s, /fill="currentColor"/); assert.match(s, /fill:var\(--color-primary\)/); }
  assert.match(grande, /viewBox="12 10 31.5 36"/); assert.match(pequeno, /viewBox="13 11 31.5 36"/);
  assert.match(desenha("BlipenUiMark", { "aria-hidden": true, style: { opacity: 1 } }), /aria-hidden="true".*opacity:1/);
});
test("WaterSurface e ReliefText: enfeite que o leitor de tela pula, e o conteúdo continua lá", () => {
  const agua = desenha("WaterSurface", { id: "topo", className: "a", children: h("h1", null, "Oi") });
  assert.match(agua, /<div id="topo" class="ob-agua a"><canvas class="ob-agua__tela" aria-hidden="true"><\/canvas><h1>Oi<\/h1><\/div>/);
  const letras = desenha("ReliefText", { children: "blipen ui", maxSize: 120 });
  assert.match(letras, /aria-hidden="true"/); assert.match(letras, /--maior:120px;--larga:4\.14/); assert.match(letras, /<span>blipen ui<\/span>/);
});
test("LitText: o servidor manda a frase inteira, e a última palavra sempre pode acender", async () => {
  const puro = (html) => html.replace(/<[^>]+>/g, ""), acesas = (html) => html.split("data-on").length - 1;
  const de = (props) => desenha("LitText", { children: "Um  dois três quatro", ...props });
  assert.ok(puro(de({})).includes("Um dois três quatro")); assert.equal(acesas(de({})), 0); assert.match(de({ as: "h2" }), /<h2 class="ob-acende">/);
  for (const [p, n] of [[-1, 0], [0.5, 2], [1, 4], [7, 4]]) assert.equal(acesas(de({ progress: p })), n, String(p));
  const { quanto } = await import("../dist/interno/acende.mjs");
  assert.equal(quanto(1000, 1000, 5000), 0); assert.equal(quanto(860, 1000, 5000), 0); assert.equal(quanto(360, 1000, 5000), 1); assert.ok(Math.abs(quanto(610, 1000, 5000) - 0.5) < 1e-9);
  // no fim da página: com 100px para rolar, o alto da frase só chega a 600, e é ali que tudo está aceso
  assert.ok(quanto(700, 1000, 100) < 1); assert.equal(quanto(600, 1000, 0), 1); assert.equal(quanto(950, 1000, 0), 1);
});
