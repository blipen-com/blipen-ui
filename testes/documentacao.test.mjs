// README, docs/ e rules/: cada página existe em inglês e em português, com as mesmas partes, e nenhum link aponta para o vazio.
import assert from "node:assert/strict"; import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"; import { dirname, join, relative } from "node:path"; import test from "node:test";
const raiz = join(import.meta.dirname, ".."), le = (f) => readFileSync(join(raiz, f), "utf8");
const paginas = ["README.md", ...["docs", "rules"].flatMap((d) => readdirSync(join(raiz, d)).filter((f) => f.endsWith(".md")).map((f) => `${d}/${f}`))];
const ingles = paginas.filter((f) => !f.endsWith(".pt-BR.md")), par = (f) => (f === "README.md" ? "docs/README.pt-BR.md" : f.replace(/\.md$/, ".pt-BR.md"));
const semCodigo = (t) => t.replace(/^```[\s\S]*?^```/gm, "");
// O que as duas versões têm de igual: títulos, itens, linhas de tabela, blocos de código e os nomes de token citados
const forma = (f) => {
  const t = le(f), s = semCodigo(t), conta = (re) => (s.match(re) ?? []).length;
  return { titulos: [...s.matchAll(/^(#+) /gm)].map((m) => m[1].length), itens: conta(/^- /gm), numeros: conta(/^\d+\. /gm), tabelas: conta(/^\|/gm), codigo: (t.match(/^```/gm) ?? []).length };
};
const tokens = (f) => new Set(le(f).match(/`(?:color|text|shadow|radius|duration|ease|control|row|site)-[a-z0-9-]+`/g));
test("cada página existe nos dois idiomas", () => { assert.deepEqual(paginas.filter((f) => f.endsWith(".pt-BR.md")).sort(), ingles.map(par).sort()); });
// O npm mostra o primeiro README* que acha na raiz, sem ordem certa: um segundo ali tomaria o lugar do inglês
test("a raiz tem um README só, o que o npm mostra", () => { assert.deepEqual(readdirSync(raiz).filter((f) => /^readme/i.test(f)), ["README.md"]); });
for (const f of ingles) test(`${f}: as mesmas partes em inglês e em português`, () => { assert.deepEqual(forma(par(f)), forma(f)); assert.deepEqual([...tokens(par(f))].sort(), [...tokens(f)].sort()); });

const ancora = (t) => t.replace(/<[^>]+>|[`*]/g, "").toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").trim().replace(/ /g, "-");
const titulos = (p) => [...semCodigo(readFileSync(p, "utf8")).matchAll(/^#+ (.+)$/gm)].map((m) => ancora(m[1]));
test("nenhum link nem imagem aponta para o vazio", () => {
  const quebrados = [];
  for (const f of [...paginas, "TRADEMARKS.md", "REGRAS.md"]) for (const [, a, b] of semCodigo(le(f)).replace(/`[^`\n]*`/g, "").matchAll(/\]\(([^)\s]+)\)|(?:src|srcset)="([^"]+)"/g)) {
    let alvo = (a ?? b).replace("https://raw.githubusercontent.com/blipen-com/blipen-ui/main/", relative(dirname(join(raiz, f)), raiz) ? "../" : "./");
    if (/^https?:/.test(alvo)) continue;
    const [arquivo, parte] = alvo.split("#"), p = arquivo ? join(raiz, dirname(f), arquivo) : join(raiz, f);
    if (!existsSync(p)) quebrados.push(`${f}: ${alvo}`);
    else if (parte && (!statSync(p).isFile() || !titulos(p).includes(decodeURIComponent(parte)))) quebrados.push(`${f}: ${alvo}`);
  }
  assert.deepEqual(quebrados, []);
});
