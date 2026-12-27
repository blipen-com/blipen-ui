// O que os scripts têm em comum.
// Sem opção, cada script grava os arquivos. Com `--check`, só confere: se um arquivo gerado estiver
// diferente do que a biblioteca diz hoje, sai com erro. É o que `yarn verify` roda.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** A pasta `native/`. */
export const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
/** A pasta da Blipen UI, de onde saem as cores, as medidas e os textos. */
const biblioteca = resolve(raiz, '..');
export const conferindo = process.argv.includes('--check');

export const le = (caminho) => readFileSync(resolve(biblioteca, caminho), 'utf8');
export const leBytes = (caminho) => readFileSync(resolve(biblioteca, caminho));

/** Para o script quando algo que ele procura sumiu ou mudou de nome na biblioteca. */
export function falha(texto) {
  console.error(texto);
  process.exit(1);
}

let diferentes = 0;
/** Grava o arquivo ou, com `--check`, confere se ele está igual. `conteudo` é texto ou bytes. */
export function entrega(caminho, conteudo) {
  const destino = resolve(raiz, caminho);
  const novo = Buffer.isBuffer(conteudo) ? conteudo : Buffer.from(conteudo);
  const igual = existsSync(destino) && readFileSync(destino).equals(novo);
  if (igual) return;
  if (conferindo) {
    diferentes += 1;
    console.error(`Desatualizado: ${relative(raiz, destino)}`);
    return;
  }
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, novo);
  console.log(`Gerado: ${relative(raiz, destino)}`);
}

export function termina(comando) {
  if (diferentes) falha(`A biblioteca mudou. Rode \`yarn ${comando}\` e confira o que ela afeta.`);
  console.log(`${comando}: em dia.`);
}

/** Escreve um valor como literal de TypeScript, em aspas simples. */
export function literal(valor, recuo = 0) {
  const s = ' '.repeat(recuo);
  if (typeof valor === 'string') return `'${valor.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  if (valor === null || typeof valor !== 'object') return String(valor);
  if (Array.isArray(valor)) return `[${valor.map((v) => literal(v, recuo)).join(', ')}]`;
  const linhas = Object.entries(valor).map(
    ([k, v]) => `${s}  ${/^[A-Za-z_$][\w$]*$/.test(k) ? k : literal(k)}: ${literal(v, recuo + 2)},\n`,
  );
  return `{\n${linhas.join('')}${s}}`;
}
