import { pecas } from '../base/pecas';

const P = pecas.ScrollSelect;
const ULTIMO = P.riscos - 1;

export const prende = (n: number, a: number, b: number): number => {
  'worklet';
  return Math.min(b, Math.max(a, n));
};

/** Quantas casas depois da vírgula um número tem. */
export function casas(n: number): number {
  const [m = '', e = '0'] = String(n).split('e');
  return prende((m.split('.')[1] ?? '').length - Number(e), 0, 12);
}

export type Escala = ReturnType<typeof escalaDe>;
/** O caminho de `min` a `max`, em passos. O valor é sempre `min` mais um número inteiro de passos. */
export function escalaDe(min: number, max: number, step: number) {
  const vao = max - min > 0 ? max - min : 0;
  const passo = step > 0 ? step : 1;
  const digitos = Math.max(casas(passo), casas(min));
  const passos = Math.floor(vao / passo + 1e-9);
  const noPasso = (k: number) => +(min + prende(k, 0, passos) * passo).toFixed(digitos);
  return {
    passos,
    /** Quantos passos cabem no arco inteiro. Passa de `passos` quando `max` não cai em um deles. */
    noArco: vao / passo,
    casas: { minimumFractionDigits: casas(passo), maximumFractionDigits: digitos },
    noPasso,
    ajusta: (v: number) => noPasso(Math.round((v - min) / passo) || 0),
    /** O lugar do valor no arco, de 0 a 1. */
    parte: (v: number) => (vao ? (v - min) / vao : 0),
    /** O valor mais perto de um lugar no arco. */
    em: (parte: number) => noPasso(Math.round((prende(parte, 0, 1) * vao) / passo) || 0),
  };
}

/** Onde o dedo está em uma peça de `tamanho`: o ângulo a partir do alto, em graus, e a distância do meio, de 0 a 1. */
export function onde(x: number, y: number, tamanho: number) {
  const dx = x - tamanho / 2;
  const dy = y - tamanho / 2;
  return { angulo: (Math.atan2(dx, -dy) * 180) / Math.PI, longe: (Math.hypot(dx, dy) * 2) / tamanho };
}

/** Quanto do arco há entre dois ângulos, pelo lado mais curto. */
export const andou = (de: number, ate: number): number => (((ate - de + 540) % 360) - 180) / P.arco;

/** O que muda a cada quadro: o lugar da marca, o risco em que ela está, o rastro que esfria e os riscos que se enchem. */
export type Roda = { pos: number; indice: number; calor: readonly number[]; cheio: readonly number[] };

export function rodaParada(pos: number): Roda {
  'worklet';
  const indice = Math.round(pos * ULTIMO);
  const calor: number[] = [];
  const cheio: number[] = [];
  for (let i = 0; i < P.riscos; i += 1) {
    calor.push(i === indice ? 1 : 0);
    cheio.push(i < indice ? 1 : 0);
  }
  return { pos, indice, calor, cheio };
}

/** Um quadro de `ms` a caminho de `alvo`. Quanto maior o `ritmo`, mais devagar. */
export function avancaRoda(antes: Roda, alvo: number, ms: number, ritmo: number): Roda {
  'worklet';
  const falta = alvo - antes.pos;
  const pos = Math.abs(falta) < 0.0008 ? alvo : antes.pos + falta * (1 - Math.exp(-ms / ritmo));
  const indice = Math.round(pos * ULTIMO);
  const de = Math.min(antes.indice, indice);
  const ate = Math.max(antes.indice, indice);
  const calor: number[] = [];
  const cheio: number[] = [];
  for (let i = 0; i < P.riscos; i += 1) {
    const passou = de !== ate && i >= de && i <= ate;
    const resto = (antes.calor[i] ?? 0) * Math.exp(-ms / P.esfria);
    calor.push(i === indice || passou ? 1 : resto < 0.02 ? 0 : resto);
    const passo = (i < indice ? ms : -ms) / P.enche.duracao;
    cheio.push(prende((antes.cheio[i] ?? 0) + passo, 0, 1));
  }
  return { pos, indice, calor, cheio };
}

/** Chegou, e nenhum risco ainda muda. */
export function rodaChegou({ pos, indice, calor, cheio }: Roda, alvo: number): boolean {
  'worklet';
  if (pos !== alvo) return false;
  for (let i = 0; i < P.riscos; i += 1) {
    if (calor[i] !== (i === indice ? 1 : 0) || cheio[i] !== (i < indice ? 1 : 0)) return false;
  }
  return true;
}
