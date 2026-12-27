// Monta dist/: blipen-ui.js (página solta, em window.BlipenUI), blipen-ui.mjs com um arquivo por peça (projetos com
// empacotador, ver divide.mjs), servidor.mjs, blipen-ui.css, tokens, fontes e tipos. Uso: node build/build.mjs [--check]
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
import { i18nPatchPlugin } from "./i18n-patch.mjs"; import { divide } from "./divide.mjs"; import { comAviso } from "./aviso.mjs";
const aqui = path.dirname(new URL(import.meta.url).pathname), raiz = path.join(aqui, ".."), conferindo = process.argv.includes("--check");
// O esbuild é o desta pasta (npm install) ou o indicado em BLIPEN_ESBUILD.
let esbuild;
try { esbuild = createRequire(import.meta.url)(process.env.BLIPEN_ESBUILD ?? "esbuild"); }
catch { console.error("Falta o esbuild: rode `npm install` aqui ou informe a pasta dele em BLIPEN_ESBUILD."); process.exit(1); }
let ts;
try { ts = createRequire(import.meta.url)("typescript"); } catch { console.error("Falta o typescript: rode `npm install` aqui."); process.exit(1); }
const comum = { absWorkingDir: raiz, entryPoints: [path.join(raiz, "src/index.ts")], bundle: true, target: "es2020", jsx: "automatic", write: false, legalComments: "none", define: { "process.env.NODE_ENV": '"production"' }, logLevel: "warning" };
const itens = { "@ui": path.join(raiz, "src/itens") }, textos = () => [i18nPatchPlugin(path.join(raiz, "src/i18n.jsx"))];
const solta = await esbuild.build({ ...comum, format: "iife", globalName: "__BlipenUI", minify: true, plugins: textos(), alias: { ...itens, react: path.join(aqui, "shim/react.cjs"), "react-dom": path.join(aqui, "shim/react-dom.cjs"), "react/jsx-runtime": path.join(aqui, "shim/jsx-runtime.cjs"), "react/jsx-dev-runtime": path.join(aqui, "shim/jsx-runtime.cjs") } });
const { saida: modulos } = divide({ esbuild, ts, raiz });
const le = (f) => fs.readFileSync(path.join(raiz, f)), js = solta.outputFiles[0].text + "\nwindow.BlipenUI = Object.assign({}, __BlipenUI);\n";
const saida = new Map([["blipen-ui.js", js.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "\\x3C!--")], ...modulos, ["blipen-ui.css", le("css/blipen-ui.css")], ["tokens.css", le("tokens/tokens.css")], ["tokens.json", le("tokens/tokens.json")], ["index.d.ts", le("types/index.d.ts")], ["blipen-ui.d.mts", le("types/index.d.ts")]]);
for (const f of fs.readdirSync(path.join(raiz, "fonts"))) saida.set("fonts/" + f, le("fonts/" + f));
const sobram = fs.readdirSync(path.join(raiz, "dist"), { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name !== ".DS_Store").map((e) => path.relative(path.join(raiz, "dist"), path.join(e.parentPath, e.name))).filter((f) => !saida.has(f));
for (const [f, v] of saida) saida.set(f, comAviso(f, v));
let difere = sobram.length;
for (const f of sobram) { if (conferindo) console.error("Sobra: dist/" + f); else fs.rmSync(path.join(raiz, "dist", f)); }
for (const [f, v] of saida) { const p = path.join(raiz, "dist", f), novo = Buffer.from(v); if (fs.existsSync(p) && fs.readFileSync(p).equals(novo)) continue; difere++; if (conferindo) console.error("Desatualizado: dist/" + f); else { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, novo); } }
if (conferindo && difere) process.exit(1);
console.log(`dist: ${saida.size} arquivos, ${difere} ${conferindo ? "diferentes" : "gravados"}.`);
// As páginas de rules/ e as amostras de cor vêm dos mesmos tokens
await import("./regras.mjs");
