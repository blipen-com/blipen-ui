// Gera src/idiomas/textos.ts: os textos das peças nos seis idiomas, da mesma fonte da versão React (src/i18n.jsx).
// Roda com `yarn textos`. Os textos de cada app não entram aqui: ele os acrescenta com `addMessages`.
import { runInNewContext } from 'node:vm';
import { entrega, falha, le, literal, termina } from './comum.mjs';

const fonte = le('src/i18n.jsx');
/** O valor de uma constante do arquivo, sem rodar o resto dele. */
const constante = (nome, fim) => {
  const i = fonte.indexOf(`const ${nome} = `);
  const f = fonte.indexOf(fim, i);
  if (i < 0 || f < 0) falha(`src/i18n.jsx não tem mais ${nome}. Ajuste scripts/textos.mjs.`);
  return runInNewContext(`(${fonte.slice(i + `const ${nome} = `.length, f + fim.length - 1)})`);
};
const MESSAGES = constante('MESSAGES', '\n};');
const KEYS = constante('KEYS', '\n};');
const reserva = /const FALLBACK = "([\w-]+)";/.exec(fonte)?.[1] ?? falha('src/i18n.jsx não diz mais o idioma de reserva.');
const rtl = [...(/const RTL = new Set\(\[([^\]]+)\]\)/.exec(fonte)?.[1] ?? falha('src/i18n.jsx não diz mais os idiomas da direita para a esquerda.')).matchAll(/"(\w+)"/g)].map((m) => m[1]);

const idiomas = Object.keys(MESSAGES);
const chaves = Object.keys(MESSAGES[reserva]);
for (const idioma of idiomas) {
  const faltam = chaves.filter((k) => !(k in MESSAGES[idioma]));
  if (faltam.length) falha(`Faltam textos em ${idioma}: ${faltam.join(', ')}.`);
}
// O motor do React Native não tem `Intl.PluralRules`. Nos seis idiomas a única diferença é o zero.
const zeroNoSingular = idiomas.filter((idioma) => new Intl.PluralRules(idioma).select(0) === 'one').map((idioma) => idioma.split('-')[0]);
// O iPhone escreve "3.000s" quando se pede "50 min" ao `Intl`: as unidades curtas saem daqui, com o texto do padrão.
const curta = (idioma, unit) => {
  const de = (n) => new Intl.NumberFormat(idioma, { style: 'unit', unit, unitDisplay: 'short' }).format(n).replace(String(n), '{count}');
  return { one: de(1), other: de(2) };
};
const unidades = Object.fromEntries(idiomas.map((idioma) => [idioma, { hour: curta(idioma, 'hour'), minute: curta(idioma, 'minute') }]));

entrega(
  'src/idiomas/textos.ts',
  '// Arquivo gerado por scripts/textos.mjs a partir de src/i18n.jsx.\n// Não edite: mude a biblioteca e rode `yarn textos` em native/.\n\n' +
    'export type Mensagem = string | { one?: string; other: string };\n\n' +
    `/** O idioma de quem fala uma língua que as peças não têm. */\nexport const reserva = ${literal(reserva)};\n\n` +
    `/** Línguas que se escrevem da direita para a esquerda. */\nexport const daDireita: readonly string[] = ${literal(rtl)};\n\n` +
    `/** Línguas em que zero usa a forma do singular. */\nexport const zeroNoSingular: readonly string[] = ${literal(zeroNoSingular)};\n\n` +
    `/** Horas e minutos, na forma curta. */\nexport const unidades: Record<string, Record<'hour' | 'minute', { one: string; other: string }>> = ${literal(unidades)};\n\n` +
    `/** Os textos das peças. */\nexport const mensagens: Record<string, Record<string, Mensagem>> = ${literal(MESSAGES)};\n\n` +
    `/** Os nomes das teclas, pelo nome em inglês. */\nexport const teclas: Record<string, Record<string, string>> = ${literal(KEYS)};\n`,
);
termina('textos');
