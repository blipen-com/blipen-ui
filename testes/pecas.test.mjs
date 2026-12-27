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
test("as 47 peças: cada uma tem o seu arquivo, com tipos e no teste de tipos", () => {
  assert.equal(PECAS.length, 47);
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
