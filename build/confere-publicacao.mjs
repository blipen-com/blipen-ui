// Roda antes de `npm pack` e `npm publish`. Só confere: dist/ em dia, licença e avisos presentes e, ao publicar, versão e lista de mudanças.
import { execFileSync } from "node:child_process"; import { existsSync, readFileSync, readdirSync } from "node:fs"; import { join } from "node:path";
import { avisoDe } from "./aviso.mjs";
const raiz = join(import.meta.dirname, ".."), pkg = JSON.parse(readFileSync(join(raiz, "package.json"), "utf8")), faltas = [];
execFileSync(process.execPath, [join(import.meta.dirname, "build.mjs"), "--check"], { stdio: ["ignore", "ignore", "inherit"] });
for (const f of ["LICENSE", "THIRD_PARTY_NOTICES.md", "TRADEMARKS.md", "README.md"]) if (!existsSync(join(raiz, f))) faltas.push("falta " + f);
if (pkg.license !== "SEE LICENSE IN LICENSE") faltas.push("o campo license não aponta para a LICENSE");
const licenca = existsSync(join(raiz, "LICENSE")) ? readFileSync(join(raiz, "LICENSE"), "utf8") : "";
for (const parte of ["“Commons Clause” License Condition v1.0", "MIT License", "Copyright (c) 2026 Blipen"]) if (!licenca.includes(parte)) faltas.push("a LICENSE não tem: " + parte);
for (const f of readdirSync(join(raiz, "dist"), { recursive: true }).map((f) => f.replaceAll("\\", "/"))) {
  const aviso = avisoDe(f);
  if (aviso && !readFileSync(join(raiz, "dist", f), "utf8").slice(0, 600).includes(aviso)) faltas.push("falta o aviso de licença no alto de dist/" + f);
}
if (process.env.npm_command === "publish") {
  if (pkg.private) faltas.push("o pacote ainda está com private: true (npm pkg delete private)");
  if (!readFileSync(join(raiz, "CHANGELOG.md"), "utf8").includes(`\n## ${pkg.version}\n`)) faltas.push(`falta a versão ${pkg.version} no CHANGELOG.md`);
  const etiqueta = process.env.GITHUB_REF_TYPE === "tag" ? process.env.GITHUB_REF_NAME : null;
  if (etiqueta && etiqueta !== "v" + pkg.version) faltas.push(`a etiqueta ${etiqueta} não é v${pkg.version}`);
}
if (faltas.length) { console.error("Não dá para publicar:\n- " + faltas.join("\n- ")); process.exit(1); }
