// Escolhe o número da próxima versão e o grava em package.json, package-lock.json e CHANGELOG.md. Imprime só o número.
// Número novo no package.json: vale ele. Número que já saiu no npm, ou que já tem etiqueta: sobe o último dígito.
import { execFileSync } from "node:child_process"; import { readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { pathToFileURL } from "node:url";

const partes = (v) => v.split(".").map(Number);
const compara = (a, b) => { const x = partes(a), y = partes(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
const comum = (v) => /^\d+\.\d+\.\d+$/.test(v);

export function proxima(atual, publicadas) {
  if (!comum(atual)) throw new Error(`número fora do formato 1.2.3: ${atual}`);
  const maior = publicadas.filter(comum).sort(compara).at(-1);
  if (!maior || compara(atual, maior) > 0) return atual;
  const [a, b, c] = partes(maior);
  return `${a}.${b}.${c + 1}`;
}

export function comEntrada(mudancas, versao, titulos) {
  if (mudancas.includes(`\n## ${versao}\n`)) return mudancas;
  const entrada = `## ${versao}\n\n${(titulos.length ? titulos : ["Ajustes internos."]).map((t) => "- " + t).join("\n")}\n\n`, onde = mudancas.indexOf("\n## ") + 1;
  return onde ? mudancas.slice(0, onde) + entrada + mudancas.slice(onde) : `${mudancas.trimEnd()}\n\n${entrada.trimEnd()}\n`;
}

async function publicadas(nome) {
  const r = await fetch(`https://registry.npmjs.org/${nome.replace("/", "%2f")}`, { signal: AbortSignal.timeout(30_000) });
  if (!r.ok) throw new Error(`o npm respondeu ${r.status}`);
  const d = await r.json();
  return Object.keys({ ...d.versions, ...d.time }); // `time` guarda também as retiradas, que não podem voltar
}

function titulosDesde(etiqueta, git) {
  const tem = git("tag", "--list", etiqueta) !== "";
  return git("log", "--no-merges", "--reverse", "--format=%s", ...(tem ? [`${etiqueta}..HEAD`] : ["-1"])).split("\n").filter((t) => t && !/^Versão \d/.test(t));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const raiz = join(import.meta.dirname, ".."), le = (f) => readFileSync(join(raiz, f), "utf8"), grava = (f, t) => writeFileSync(join(raiz, f), t);
  const pkg = JSON.parse(le("package.json")), trava = JSON.parse(le("package-lock.json")), git = (...a) => execFileSync("git", a, { cwd: raiz, encoding: "utf8" }).trim();
  // Conta também o número que já tem etiqueta: se uma publicação falhou no meio, o próximo envio usa o seguinte.
  const saidas = [...await publicadas(pkg.name), ...git("tag", "--list", "v*").split("\n").map((t) => t.slice(1))], versao = proxima(pkg.version, saidas);
  const anterior = saidas.filter(comum).sort(compara).at(-1);
  grava("CHANGELOG.md", comEntrada(le("CHANGELOG.md"), versao, titulosDesde("v" + anterior, git)));
  pkg.version = trava.version = trava.packages[""].version = versao;
  grava("package.json", JSON.stringify(pkg, null, 2) + "\n"); grava("package-lock.json", JSON.stringify(trava, null, 2) + "\n");
  console.log(versao);
}
