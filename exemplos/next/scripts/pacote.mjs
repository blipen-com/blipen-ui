// Instala no exemplo o mesmo arquivo que iria para o npm: `npm pack` na raiz e `npm install` do .tgz. Não muda package.json.
import { execFileSync } from "node:child_process"; import { mkdirSync, rmSync } from "node:fs"; import { join, resolve } from "node:path";
const aqui = resolve(import.meta.dirname, ".."), raiz = resolve(aqui, "../.."), destino = join(aqui, "pacote");
rmSync(destino, { recursive: true, force: true }); mkdirSync(destino);
const [{ filename, files, size }] = JSON.parse(execFileSync("npm", ["pack", "--json", "--pack-destination", destino], { cwd: raiz, encoding: "utf8" }));
execFileSync("npm", ["install", "--no-save", "--no-audit", "--no-fund", "--prefer-offline", join(destino, filename)], { cwd: aqui, stdio: ["ignore", "ignore", "inherit"] });
console.log(`${filename}: ${files.length} arquivos, ${Math.round(size / 1024)} KB.`);
