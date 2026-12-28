// Leitor mínimo de CSS: o bastante para achar o valor de uma propriedade em css/blipen-ui.css.
import { falha } from './comum.mjs';

/** Lista de { seletor, em, props }. `em` é a regra de fora (@media, @keyframes…), ou "". */
export function lerCss(texto) {
  const css = texto.replace(/\/\*[\s\S]*?\*\//g, '');
  const regras = [];
  const bloco = (inicio, em) => {
    let i = inicio;
    let cabeca = '';
    let aspas = '';
    while (i < css.length) {
      const c = css[i];
      if (aspas) {
        if (c === aspas) aspas = '';
        cabeca += c;
      } else if (c === '"' || c === "'") {
        aspas = c;
        cabeca += c;
      } else if (c === ';') {
        cabeca = '';
      } else if (c === '}') {
        return i;
      } else if (c === '{') {
        const seletor = cabeca.trim().replace(/\s+/g, ' ');
        cabeca = '';
        if (/^@(media|container|keyframes|supports|layer|starting-style)/.test(seletor)) {
          i = bloco(i + 1, seletor);
        } else {
          const fim = fechamento(i);
          regras.push({ seletor, em, props: lerProps(css.slice(i + 1, fim)) });
          i = fim;
        }
      } else {
        cabeca += c;
      }
      i += 1;
    }
    return i;
  };
  const fechamento = (abre) => {
    let aspas = '';
    for (let i = abre + 1; i < css.length; i += 1) {
      const c = css[i];
      if (aspas) aspas = c === aspas ? '' : aspas;
      else if (c === '"' || c === "'") aspas = c;
      else if (c === '}') return i;
    }
    return falha('css/blipen-ui.css: chave aberta sem fechar.');
  };
  bloco(0, '');
  return regras;
}

function lerProps(corpo) {
  const partes = [];
  let atual = '';
  let fundo = 0;
  let aspas = '';
  for (const c of corpo) {
    if (aspas) aspas = c === aspas ? '' : aspas;
    else if (c === '"' || c === "'") aspas = c;
    else if (c === '(') fundo += 1;
    else if (c === ')') fundo -= 1;
    if (c === ';' && !fundo && !aspas) {
      partes.push(atual);
      atual = '';
    } else atual += c;
  }
  partes.push(atual);
  return Object.fromEntries(
    partes
      .map((p) => [p.slice(0, p.indexOf(':')).trim(), p.slice(p.indexOf(':') + 1).trim()])
      .filter(([nome]) => nome),
  );
}

/** O valor da propriedade na última regra com esse seletor exato. Sumiu, o script para. */
export function valorDe(regras, seletor, prop, em = '') {
  const achadas = regras.filter((r) => r.seletor === seletor && r.em === em && prop in r.props);
  if (!achadas.length) {
    falha(`css/blipen-ui.css não tem mais "${prop}" em "${seletor}". Confira a peça e ajuste scripts/tokens.mjs.`);
  }
  return achadas[achadas.length - 1].props[prop];
}

export const px = (v) => {
  const n = Number(String(v).replace(/px$/, ''));
  return Number.isFinite(n) ? n : falha(`Esperava uma medida em px e achei "${v}".`);
};
/** "60px 20px 28px" vira [60, 20, 28, 20], na ordem cima, direita, baixo, esquerda. */
export const lados = (v) => {
  const p = v.split(/\s+/).map(px);
  return [p[0], p[1] ?? p[0], p[2] ?? p[0], p[3] ?? p[1] ?? p[0]];
};
export const ms = (v) => {
  const [, n, u] = /^([\d.]+)(ms|s)$/.exec(v) ?? falha(`Esperava um tempo e achei "${v}".`);
  return u === 's' ? Number(n) * 1000 : Number(n);
};
const NOMEADAS = { ease: [0.25, 0.1, 0.25, 1], 'ease-out': [0, 0, 0.58, 1], linear: [0, 0, 1, 1] };
export const curva = (v) =>
  NOMEADAS[v] ??
  (/^cubic-bezier\((.*)\)$/.exec(v)?.[1].split(',').map(Number) ?? falha(`Curva desconhecida: "${v}".`));
/** Do atalho de `transition` ou `animation`: a duração e a curva da parte que começa com `nome`. */
export function movimento(valor, nome, resolve) {
  const partes = valor.split(/,(?![^(]*\))/).map((p) => p.trim());
  const parte = partes.find((p) => p.split(' ')[0] === nome) ?? falha(`Sem "${nome}" em "${valor}".`);
  const t = parte.replace(/var\(--([\w-]+)(?:,[^)]*)?\)/g, (_, v) => resolve(v));
  const duracao = /(?:^|\s)([\d.]+m?s)(?:\s|$)/.exec(t) ?? falha(`Sem duração em "${t}".`);
  const c = /cubic-bezier\([^)]*\)|\bease-out\b|\bease\b(?!-)|\blinear\b/.exec(t) ?? falha(`Sem curva em "${t}".`);
  return { duracao: ms(duracao[1]), curva: curva(c[0]) };
}
