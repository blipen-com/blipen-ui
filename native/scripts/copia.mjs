// Leva a Blipen UI para dentro de um app Expo: `node scripts/copia.mjs <pasta do app>`. Com `--check`, só confere.
//
// O app recebe `src/blipen-ui` (as peças), `modules/blipen-*` (os módulos nativos) e `assets/fonts/Inter-*.ttf`.
// `src/blipen-ui/copia.json` guarda o que veio daqui, com a impressão de cada arquivo. É por ele que a próxima cópia
// sabe o que tirar e percebe um arquivo mexido no app: nesse caso ela para, em vez de apagar o trabalho de alguém.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

import { conferindo, falha, raiz } from './comum.mjs';

const LISTA = 'src/blipen-ui/copia.json';
const LUGARES = [
  { de: 'src', para: 'src/blipen-ui' },
  { de: 'modulos', para: 'modules' },
  { de: 'fonts', para: 'assets/fonts' },
];

const pasta = process.argv.slice(2).find((a) => !a.startsWith('--'));
const porCima = process.argv.includes('--por-cima');
if (!pasta) falha('Diga a pasta do app: node scripts/copia.mjs ../../meu-app');
const app = resolve(process.cwd(), pasta);
const pacote = join(app, 'package.json');
if (!existsSync(pacote)) falha(`Não achei o package.json em ${app}.`);
const { dependencies = {}, devDependencies = {} } = JSON.parse(readFileSync(pacote, 'utf8'));
if (!dependencies.expo) falha(`${app} não é um app Expo.`);

const impressao = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 16);
const arquivos = (dir) =>
  readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((a) => a.isFile() && !a.name.startsWith('.'))
    .map((a) => join(a.parentPath, a.name))
    .filter((a) => !a.split(sep).some((p) => p === '__tests__' || p === 'build' || p === 'node_modules'));

const novos = new Map();
for (const { de, para } of LUGARES) {
  const origem = join(raiz, de);
  for (const a of arquivos(origem)) novos.set([para, ...relative(origem, a).split(sep)].join('/'), readFileSync(a));
}

const noApp = (caminho) => join(app, caminho);
const daqui = (caminho) => /^(src\/blipen-ui|modules\/blipen-[\w-]+|assets\/fonts)\//.test(caminho) && !caminho.split('/').includes('..');
const antes = existsSync(noApp(LISTA)) ? JSON.parse(readFileSync(noApp(LISTA), 'utf8')).arquivos : {};
const atual = (caminho) => (existsSync(noApp(caminho)) ? readFileSync(noApp(caminho)) : null);

const mudam = [...novos].filter(([caminho, bytes]) => !atual(caminho)?.equals(bytes)).map(([caminho]) => caminho);
const saem = Object.keys(antes).filter((caminho) => daqui(caminho) && !novos.has(caminho) && atual(caminho));
// Está no app, é diferente do daqui e também do que a última cópia deixou: foi mexido lá.
const mexidos = [...mudam, ...saem].filter((caminho) => {
  const bytes = atual(caminho);
  return bytes && antes[caminho] !== impressao(bytes);
});

if (conferindo) {
  for (const caminho of mexidos) console.error(`Mexido no app: ${caminho}`);
  for (const caminho of mudam.filter((c) => !mexidos.includes(c))) console.error(`${atual(caminho) ? 'Antigo' : 'Falta'}: ${caminho}`);
  for (const caminho of saem.filter((c) => !mexidos.includes(c))) console.error(`Sobra: ${caminho}`);
  if (mudam.length + saem.length) falha('A cópia está diferente da Blipen UI.');
  console.log('cópia: em dia.');
} else {
  if (mexidos.length && !porCima) {
    falha(`Estes arquivos foram mexidos no app, e a cópia os perderia:\n${mexidos.map((c) => `  ${c}`).join('\n')}\nLeve a mudança para a Blipen UI, ou repita com --por-cima.`);
  }
  for (const caminho of saem) rmSync(noApp(caminho));
  for (const caminho of mudam) {
    mkdirSync(dirname(noApp(caminho)), { recursive: true });
    writeFileSync(noApp(caminho), novos.get(caminho));
  }
  const lista = Object.fromEntries([...novos].sort(([a], [b]) => (a < b ? -1 : 1)).map(([caminho, bytes]) => [caminho, impressao(bytes)]));
  writeFileSync(noApp(LISTA), `${JSON.stringify({ aviso: 'Cópia da Blipen UI. Não mexa aqui: mude na biblioteca e copie de novo.', arquivos: lista }, null, 2)}\n`);
  console.log(`cópia: ${mudam.length} arquivos gravados, ${saem.length} tirados, em ${app}`);
}

const { peerDependencies } = JSON.parse(readFileSync(join(raiz, 'package.json'), 'utf8'));
// `expo-build-properties` só serve para compilar: as peças não o importam.
const faltam = [...Object.keys(peerDependencies), 'expo-build-properties'].filter((nome) => !dependencies[nome] && !devDependencies[nome]);
if (faltam.length) console.log(`Falta instalar no app:\n  npx expo install ${faltam.join(' ')}`);
