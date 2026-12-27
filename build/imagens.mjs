// Refaz as figuras de rules/img/ com as peças de verdade, nos dois temas e nos dois idiomas. Uso: node build/imagens.mjs
// Precisa de dist/ montada e do Playwright de exemplos/next (npm install e npx playwright install chromium, lá) ou da pasta em BLIPEN_PLAYWRIGHT.
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const raiz = path.join(import.meta.dirname, ".."), fora = path.join(raiz, "rules/img"), url = (f) => pathToFileURL(path.join(raiz, f)).href;
let chromium;
try { ({ chromium } = createRequire(path.join(raiz, "exemplos/next/package.json"))(process.env.BLIPEN_PLAYWRIGHT ?? "@playwright/test")); }
catch { console.error("Falta o Playwright: rode `npm install` em exemplos/next ou informe a pasta dele em BLIPEN_PLAYWRIGHT."); process.exit(1); }

const TEXTOS = {
  "": { lang: "en", sobe: ["Rises", "what you touch"], afunda: ["Sinks", "what holds a value"], flutua: ["Floats", "what covers the screen"], laranja: ["Orange", "only in details"], salvar: "Save", copiar: "Copy", nome: "Name", valor: "New project", renomear: "Rename", excluir: "Delete", avisos: "Notifications", progresso: "Progress",
    sombras: ["button, list row", "main button, card", "loose panel", "menu, tooltip", "on, read-only", "field", "field in use", "dialog, sheet"] },
  ".pt-BR": { lang: "pt-BR", sobe: ["Sobe", "o que se toca"], afunda: ["Afunda", "o que guarda um valor"], flutua: ["Flutua", "o que cobre a tela"], laranja: ["Laranja", "só em detalhes"], salvar: "Salvar", copiar: "Copiar", nome: "Nome", valor: "Projeto novo", renomear: "Renomear", excluir: "Excluir", avisos: "Avisos", progresso: "Progresso",
    sombras: ["botão, linha de lista", "botão principal, cartão", "painel solto", "menu, dica", "ligado, só leitura", "campo", "campo em uso", "diálogo, folha"] },
};
const SOMBRAS = ["raised-sm", "card", "raised-lg", "popover", "inset-sm", "inset", "inset-focus", "dialog"];
// Roda na página: monta a figura pedida
const monta = ({ figura, x, SOMBRAS }) => {
  const { createElement: h } = window.React, O = window.BlipenUI, C = ([nome, frase], ...f) => h("div", { className: "c", key: nome }, h("div", { className: "p" }, ...f), h("div", { className: "n" }, nome, h("small", null, frase)));
  const partes = figura === "shadows"
    ? SOMBRAS.map((s, i) => C(["shadow-" + s, x.sombras[i]], h("div", { className: "t", style: { boxShadow: `var(--shadow-${s})`, background: `var(--color-${/popover|dialog/.test(s) ? "overlay" : "page"})` } })))
    : [C(x.sobe, h("div", { style: { display: "flex", alignItems: "center", gap: 12 } }, h(O.Button, { size: "lg", icon: "check" }, x.salvar), h(O.IconButton, { size: "lg", icon: "copy", "aria-label": x.copiar }))),
      C(x.afunda, h("div", { style: { width: 190 } }, h(O.TextField, { "aria-label": x.nome, defaultValue: x.valor, size: "lg" }))),
      C(x.flutua, h("div", { className: "m" }, h("div", null, x.renomear), h("div", { style: { color: "var(--color-danger)" } }, x.excluir))),
      C(x.laranja, h(O.Switch, { defaultChecked: true, "aria-label": x.avisos }), h("div", { style: { width: 170 } }, h(O.ProgressBar, { value: 64, label: x.progresso })))];
  window.ReactDOM.createRoot(document.getElementById("root")).render(h("div", { className: "g" }, partes));
};
const pagina = (tema, lang) => `<!doctype html><html lang="${lang}" data-theme="${tema}"><meta charset="utf-8"><link rel="stylesheet" href="${url("dist/tokens.css")}"><link rel="stylesheet" href="${url("dist/blipen-ui.css")}"><style>
body { margin: 0; width: 960px; background: var(--color-page); color: var(--color-ink); } #root { box-sizing: border-box; padding: 36px 40px 32px; }
.g { display: grid; grid-template-columns: repeat(4, 1fr); gap: 36px 32px; } .c { display: grid; grid-template-rows: 96px auto; gap: 14px; } .p { display: grid; place-items: center; align-content: center; gap: 14px; }
.n { font: 700 15px/1.45 var(--font-sans); letter-spacing: -.02em; text-align: center; } .n small { display: block; font: 400 12px/1.4 var(--font-sans); letter-spacing: 0; color: var(--color-muted); }
.t { width: 150px; height: 72px; border-radius: var(--radius-lg); } .m { width: 130px; padding: 14px 18px; border-radius: var(--radius-lg); background: var(--color-overlay); box-shadow: var(--shadow-popover); font: 500 13px/1.9 var(--font-sans); }
</style><body class="ob"><div id="root"></div><script src="${url("build/react/react.production.min.js")}"></script><script src="${url("build/react/react-dom.production.min.js")}"></script><script src="${url("dist/blipen-ui.js")}"></script></body></html>`;

fs.mkdirSync(fora, { recursive: true });
const navegador = await chromium.launch(), rascunho = path.join(fora, ".rascunho");
try {
  await Promise.all(Object.entries(TEXTOS).flatMap(([sufixo, x]) => ["relief", "shadows"].flatMap((figura) => ["dark", "light"].map(async (tema) => {
    const nome = `${figura}-${tema}${sufixo}`, arquivo = `${rascunho}-${nome}.html`, aba = await navegador.newPage({ viewport: { width: 960, height: 420 }, deviceScaleFactor: 2 });
    aba.on("pageerror", (e) => { throw e; });
    fs.writeFileSync(arquivo, pagina(tema, x.lang));
    try {
      await aba.goto(pathToFileURL(arquivo).href); await aba.evaluate(monta, { figura, x, SOMBRAS }); await aba.evaluate(() => document.fonts.ready);
      await aba.waitForTimeout(1200); // a barra de progresso corre até o valor
      await aba.locator("#root").screenshot({ path: path.join(fora, nome + ".png") });
    } finally { fs.rmSync(arquivo); }
  }))));
} finally { await navegador.close(); }
console.log("rules/img: 8 figuras.");
