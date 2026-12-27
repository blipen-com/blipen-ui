// Gera src/previas/: a prévia de cada peça (components/<Peça>/preview.html) como componente do cliente.
// Assim o exemplo mostra as mesmas peças e estados da documentação, e o teste pode comparar as duas telas.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path"; import { fileURLToPath } from "node:url";
const raiz = resolve(dirname(fileURLToPath(import.meta.url)), ".."), UI = resolve(raiz, "../.."), destino = join(raiz, "src/previas");
const nomes = readdirSync(join(UI, "components")).filter((n) => existsSync(join(UI, "components", n, "preview.html"))).sort();
rmSync(destino, { recursive: true, force: true }); mkdirSync(destino, { recursive: true });
const publicos = new Set([...readFileSync(join(UI, "dist/blipen-ui.mjs"), "utf8").matchAll(/export \{ (\w+)/g)].map((m) => m[1]));
const medidas = {}, COMUM = /^(html, body|#root|\.row|\.col|\.cap) /;
for (const n of nomes) {
  const html = readFileSync(join(UI, "components", n, "preview.html"), "utf8"), js = html.slice(html.lastIndexOf("<script>") + 8, html.lastIndexOf("</script>"));
  medidas[n] = Number(/height=(\d+)/.exec(html)[1]);
  const corpo = js.slice(js.indexOf("\n", js.search(/function mount\(el\)/)) ).replace(/^[\s\S]*?\n}\n/, "").replace(/\bO\.(?=\w)/g, "").replace(/\bmount\(/, "raiz = (");
  // o CSS que só esta prévia tem, além do comum a todas (que está em src/exemplo/exemplo.css)
  const estilo = html.slice(html.indexOf("<style>") + 7, html.indexOf("</style>")).split("\n").filter((l) => l && !COMUM.test(l)).join("\n");
  const usa = [...publicos].filter((p) => new RegExp(`\\b${p}\\b`).test(corpo)).filter((p) => p !== "t");
  const extra = "";
  writeFileSync(join(destino, n + ".jsx"), `"use client";\n// Gerado por scripts/previas.mjs a partir de components/${n}/preview.html. Não edite aqui.\nimport * as React from "react";\nimport { ${usa.join(", ")} } from "@blipen-com/ui";\nconst h = React.createElement, Fragment = React.Fragment;\nlet raiz;\n${extra}${corpo.trim()}\nexport default function Previa() { return ${estilo ? `h(Fragment, null, h("style", null, ${JSON.stringify(estilo)}), raiz)` : "raiz"}; }\n`);
}
writeFileSync(join(destino, "index.js"), `// Gerado por scripts/previas.mjs. Não edite aqui.\n${nomes.map((n) => `import ${n} from "./${n}.jsx";\n`).join("")}export const PREVIAS = { ${nomes.join(", ")} };\n`);
writeFileSync(join(destino, "alturas.js"), `// Gerado por scripts/previas.mjs. Não edite aqui.\nexport const ALTURAS = ${JSON.stringify(medidas)};\n`);
console.log(`${nomes.length} prévias.`);
