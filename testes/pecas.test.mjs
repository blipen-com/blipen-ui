// Testes que não precisam de navegador: node --test. A hidratação, o visual e o peso estão em exemplos/next/testes.
import assert from "node:assert/strict"; import { execFileSync } from "node:child_process"; import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path"; import test from "node:test"; import { createElement as h, Suspense, use } from "react"; import { renderToString, renderToReadableStream } from "react-dom/server";
import * as UI from "../dist/blipen-ui.mjs"; import * as servidor from "../dist/servidor.mjs";
const raiz = join(import.meta.dirname, ".."), le = (f) => readFileSync(join(raiz, f), "utf8"), tipos = le("types/index.d.ts");
const PECAS = readdirSync(join(raiz, "components")).filter((n) => /^[A-Z]/.test(n));

test("tipos: TypeScript estrito aceita os usos certos e recusa os errados", () => { execFileSync(process.execPath, [join(raiz, "node_modules/typescript/bin/tsc"), "-p", join(raiz, "testes/tsconfig.json")], { stdio: "pipe", encoding: "utf8" }); });
test("tipos: cada nome exportado tem tipo, e cada tipo tem um nome exportado", () => {
  assert.deepEqual([...tipos.matchAll(/declare (?:function|const) (\w+)/g)].map((m) => m[1]).sort(), Object.keys(UI).sort());
  assert.deepEqual([...le("types/servidor.d.ts").matchAll(/declare function (\w+)/g)].map((m) => m[1]).sort(), Object.keys(servidor).sort());
});
test("tipos: IconName é igual ao conjunto de ícones", () => { assert.deepEqual([.../type IconName = ([^;]*);/.exec(tipos)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]).sort(), [...UI.iconNames].sort()); });
test("as 49 peças: cada uma tem o seu arquivo, com tipos e no teste de tipos", () => {
  assert.equal(PECAS.length, 49);
  const usos = le("testes/tipos.tsx");
  for (const n of PECAS.filter((x) => x !== "StepDialog")) {
    assert.ok(UI[n], n); assert.match(usos, new RegExp(`^  ${n}: `, "m"));
    for (const f of [`pecas/${n}.mjs`, `pecas/${n}.d.mts`]) assert.ok(existsSync(join(raiz, "dist", f)), f);
    assert.match(le(`dist/pecas/${n}.mjs`), /^"use client";/);
  }
  assert.doesNotMatch(le("dist/blipen-ui.mjs"), /use client/); // com ele, uma página carregaria as peças de todas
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
