// As contas da fileira de filtros: onde ela pode parar, e onde fica cada opção em cada parada. São as de `paradas`, em
// src/filtros.jsx.
import { pecas } from '../base/pecas';

const { folga: FOLGA, bolinha: BOLINHA, pad: PAD, lados: LADOS, altura: ALTURA } = pecas.SegmentedControl;

/** Uma posição em que a fileira para. Só há botões inteiros, que dividem a largura; os vizinhos são bolinhas nas pontas. */
export type Parada = {
  /** A primeira opção inteira, e quantas são. */
  i: number;
  n: number;
  /** Onde a primeira começa, e quanto cada uma ganha para a fileira fechar a largura. */
  inicio: number;
  sobra: number;
};
/** `s`: 0 some, 1 aparece. */
export type Lugar = { x: number; w: number; h: number; s: number };

/** A largura de uma opção na fileira que rola, pela largura do texto dela. */
export const naFileira = (texto: number): number => texto + 2 * PAD;

/** Cabem todas no tamanho comum: a fileira não rola nem estica ninguém. */
export const cabem = (textos: readonly number[], W: number): boolean => textos.reduce((soma, w) => soma + w + 2 * LADOS, 0) + (textos.length - 1) * FOLGA <= W;

export function paradas(textos: readonly number[], W: number): Parada[] {
  if (cabem(textos, W)) return [{ i: 0, n: textos.length, inicio: 0, sobra: 2 * (LADOS - PAD) }];
  const nat = textos.map(naFileira);
  const N = nat.length;
  const todas: Parada[] = [];
  for (let i = 0; i < N; i += 1) {
    const inicio = i ? BOLINHA + FOLGA : 0;
    let n = 0;
    let soma = 0;
    while (i + n < N && (!n || soma + nat[i + n]! + n * FOLGA <= W - inicio - (i + n + 1 < N ? BOLINHA + FOLGA : 0))) {
      soma += nat[i + n]!;
      n += 1;
    }
    const fim = i + n >= N;
    todas.push({ i, n, inicio, sobra: (W - inicio - (fim ? 0 : BOLINHA + FOLGA) - soma - (n - 1) * FOLGA) / n });
    if (fim) break;
  }
  return todas;
}

/** Onde a opção `j` fica em uma parada. */
export function lugar({ i, n, inicio, sobra }: Parada, j: number, textos: readonly number[], W: number): Lugar {
  if (j < i) return { x: 0, w: BOLINHA, h: BOLINHA, s: j === i - 1 ? 1 : 0 };
  if (j >= i + n) return { x: W - BOLINHA, w: BOLINHA, h: BOLINHA, s: j === i + n ? 1 : 0 };
  let x = inicio;
  for (let k = i; k < j; k += 1) x += naFileira(textos[k]!) + sobra + FOLGA;
  return { x, w: naFileira(textos[j]!) + sobra, h: ALTURA, s: 1 };
}

const limita = (v: number, max: number) => Math.min(max, Math.max(0, v));

/**
 * A parada que deixa a opção `j` à vista. Na ponta, traz junto a vizinha: dá para ver que há mais. Ela só vem se a escolhida
 * também couber inteira: um nome longo pode ocupar a fileira sozinho.
 */
export function paraMostrar(j: number, atual: number, todas: readonly Parada[]): number {
  const i = limita(Math.round(atual), todas.length - 1);
  if (j < 0 || (j > i && j < i + (todas[i]?.n ?? 1) - 1)) return i;
  const k = limita(j - 1, todas.length - 1);
  return j < k + (todas[k]?.n ?? 1) ? k : limita(j, todas.length - 1);
}

/** Quanto a fileira precisa passar do meio do caminho para contar a opção: parado bem na divisa, o dedo treme e bateria sem parar. */
const TREME = 0.1;

/** A última parada que a mão sentiu, com a fileira em `valor`. Além das pontas não há mais nenhuma. */
export function sentida(valor: number, antes: number, ultima: number): number {
  'worklet';
  const q = Math.min(ultima, Math.max(0, valor));
  return Math.abs(q - antes) > 0.5 + TREME ? Math.round(q) : antes;
}

/** Tocar em uma bolinha traz as próximas opções. */
export function proximas(j: number, atual: number, todas: readonly Parada[]): number {
  const i = limita(Math.round(atual), todas.length - 1);
  const n = todas[i]?.n ?? 1;
  return limita(j < i ? i - n : i + Math.max(1, n - 1), todas.length - 1);
}
