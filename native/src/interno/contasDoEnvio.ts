// As contas do AmountField e do SendFlight, as mesmas de src/valor.jsx e src/viagem.jsx da versão React.
import { pecas } from '../base/pecas';
import { limpaCodigo } from '../pecas/OtpInput';

/** Só os algarismos, sem os zeros da frente. Os árabes valem também. */
export const limpaValor = (texto: string): string => limpaCodigo(texto, true).replace(/^0+/, '');

/**
 * Os algarismos depois de uma tecla. O que se digita entra pelo fim e o que se apaga sai por ele, mesmo que o aparelho tenha
 * posto o cursor em outro lugar. `antes` é o que o campo mostrava e `depois` é o que o teclado deixou nele.
 */
export function digitaNoFim(antes: string, depois: string): string {
  const menor = Math.min(antes.length, depois.length);
  let p = 0;
  while (p < menor && antes[p] === depois[p]) p += 1;
  let s = 0;
  while (s < menor - p && antes[antes.length - 1 - s] === depois[depois.length - 1 - s]) s += 1;
  // Mudou no fim, ou mudou tudo: o que está escrito já é o valor.
  if (s === 0) return limpaValor(depois);
  const algarismos = (texto: string) => limpaCodigo(texto, true);
  const tirado = antes.slice(p, antes.length - s);
  const tinha = algarismos(antes);
  // Apagar só o ponto ou a vírgula apaga um algarismo.
  const saem = tirado ? Math.max(1, algarismos(tirado).length) : 0;
  return limpaValor(tinha.slice(0, tinha.length - saem) + algarismos(depois.slice(p, depois.length - s)));
}

type Formata = (n: number, opcoes?: Intl.NumberFormatOptions) => string;
/**
 * Como a moeda se escreve no idioma: as casas, o símbolo e o lado dele. Tudo sai de um zero já escrito ("R$ 0,00"), porque o
 * JavaScript do iPhone não separa as partes de um número.
 */
export function moedaNo(moeda: string, formata: Formata) {
  const opcoes = { style: 'currency', currency: moeda } as const;
  const zero = formata(0, opcoes);
  const [, frente = '', numero = '', atras = ''] = /^(\P{Nd}*)(\p{Nd}(?:.*\p{Nd})?)(\P{Nd}*)$/u.exec(zero) ?? [];
  const casas = Math.max(0, (numero.match(/\p{Nd}/gu) ?? []).length - 1);
  // Os espaços e as marcas de direção não são do símbolo.
  const limpo = (x: string) => x.replace(/[\s\u200e\u200f\u061c]/g, '');
  const parte = (v: number) => v / 10 ** casas;
  return {
    casas,
    simbolo: limpo(frente) || limpo(atras),
    antes: limpo(frente) !== '',
    numero: (v: number) => formata(parte(v), { minimumFractionDigits: casas, maximumFractionDigits: casas }),
    inteiro: (v: number) => formata(parte(v), opcoes),
    /** Sem os centavos, quando são zero. */
    curto: (v: number) => formata(parte(v), { ...opcoes, minimumFractionDigits: v % 10 ** casas ? casas : 0, maximumFractionDigits: casas }),
  };
}

export type Retangulo = { left: number; top: number; width: number; height: number };
const FOLGA = pecas.SendFlight.folga;
const TRECHOS = 48;

/** O caminho entre duas caixas, em curva: sai da borda de uma e chega à borda da outra, sem riscar nenhuma. */
export function caminhoDoFio(de: Retangulo, para: Retangulo): { d: string; comprimento: number } {
  const fim = (r: Retangulo) => ({ right: r.left + r.width, bottom: r.top + r.height });
  const meio = (r: Retangulo) => [r.left + r.width / 2, r.top + r.height / 2] as const;
  const [dx, dy] = meio(de);
  const [px, py] = meio(para);
  const sobe = fim(para).bottom <= de.top;
  const desce = para.top >= fim(de).bottom;
  let pontos: readonly (readonly [number, number])[];
  if (sobe || desce) {
    const y1 = sobe ? de.top - FOLGA : fim(de).bottom + FOLGA;
    const y2 = sobe ? fim(para).bottom + FOLGA : para.top - FOLGA;
    const m = (y1 + y2) / 2;
    pontos = [[dx, y1], [dx, m], [px, m], [px, y2]];
  } else {
    const direita = px > dx;
    const x1 = direita ? fim(de).right + FOLGA : de.left - FOLGA;
    const x2 = direita ? para.left - FOLGA : fim(para).right + FOLGA;
    const m = (x1 + x2) / 2;
    pontos = [[x1, dy], [m, dy], [m, py], [x2, py]];
  }
  const [a, b, c, e] = pontos as [readonly [number, number], readonly [number, number], readonly [number, number], readonly [number, number]];
  const em = (u: number, i: 0 | 1) => (1 - u) ** 3 * a[i] + 3 * (1 - u) ** 2 * u * b[i] + 3 * (1 - u) * u * u * c[i] + u ** 3 * e[i];
  let comprimento = 0;
  for (let k = 1; k <= TRECHOS; k += 1) comprimento += Math.hypot(em(k / TRECHOS, 0) - em((k - 1) / TRECHOS, 0), em(k / TRECHOS, 1) - em((k - 1) / TRECHOS, 1));
  const escreve = ([x, y]: readonly [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return { d: `M${escreve(a)}C${escreve(b)} ${escreve(c)} ${escreve(e)}`, comprimento };
}
