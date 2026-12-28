// As contas da voz, as mesmas da versão React (src/voz.jsx): a gota, os riscos, as barras e a passagem de um estado ao outro.
// scripts/tokens.mjs confere os números: se um mudar lá, ele para e pede para ajustar aqui.
import { pecas } from '../base/pecas';

const D = pecas.VoiceDial;
const B = pecas.VoiceBar;
const RISCOS = D.riscos;
const BARRAS = B.barras;
const AMOSTRAS = B.amostras;
/** Quantas amostras do som por segundo, e quanto do som a fita guarda. */
const POR_SEGUNDO = 60;
/** Quantos tons de laranja os riscos têm. Cada tom é um desenho só, em vez de um para cada risco. */
export const TONS = 12;

export type EstadoDaVoz = 'idle' | 'listening' | 'thinking' | 'speaking';
/** O quadro de agora: quanto de cada estado aparece, o volume, o toque e o som que passou. */
export type Voz = { t: number; voz: number; toque: number; sobra: number; listening: number; thinking: number; speaking: number; som: number[] };

export const vozParada = (): Voz => {
  'worklet';
  return { t: 1.2, voz: 0, toque: 0, sobra: 0, listening: 0, thinking: 0, speaking: 0, som: new Array<number>(AMOSTRAS).fill(0) };
};

/** Com "reduzir movimento", cada estado é uma figura parada. */
export function vozQuieta(estado: EstadoDaVoz): Voz {
  const e = vozParada();
  if (estado === 'idle') return e;
  e[estado] = 1;
  e.voz = 0.5;
  e.som = e.som.map((_, i) => 0.25 + 0.35 * Math.abs(Math.sin(i * 0.21)));
  return e;
}

/** O volume, de 0 a 1. Sem ele (-1), um balanço calmo, que não finge ouvir. */
const volume = (nivel: number, t: number) => {
  'worklet';
  return nivel >= 0 ? Math.min(1, nivel) : 0.28 + 0.14 * Math.sin(t * 2.6);
};
/** O que o app deu em `level`, pronto para `avancaVoz`. */
export const nivelDe = (v: number | undefined): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : -1);

const vai = (v: number, fim: number, dt: number) => {
  'worklet';
  const novo = v + (fim - v) * Math.min(1, dt * 7);
  return Math.abs(fim - novo) < 0.004 ? fim : novo;
};

/** Um quadro. Muda `e`, e diz se ainda há o que mover. `tocou`: houve um toque desde o quadro de antes. */
export function avancaVoz(e: Voz, estado: EstadoDaVoz, nivel: number, segundos: number, tocou = false): boolean {
  'worklet';
  if (tocou) e.toque = 1;
  const dt = Math.min(0.05, segundos);
  const v = volume(nivel, e.t);
  e.t += dt;
  // Sobe com a sílaba e desce mais devagar.
  e.voz += (v - e.voz) * Math.min(1, dt * (v > e.voz ? 20 : 9));
  for (e.sobra += dt * POR_SEGUNDO; e.sobra >= 1; e.sobra -= 1) {
    e.som.pop();
    e.som.unshift(e.voz);
  }
  e.toque = Math.max(0, e.toque - dt / 0.5);
  e.listening = vai(e.listening, estado === 'listening' ? 1 : 0, dt);
  e.thinking = vai(e.thinking, estado === 'thinking' ? 1 : 0, dt);
  e.speaking = vai(e.speaking, estado === 'speaking' ? 1 : 0, dt);
  if (estado !== 'idle' || e.toque > 0 || e.listening + e.thinking + e.speaking > 0) return true;
  e.voz = 0;
  e.som.fill(0);
  return false;
}

const casa = (n: number) => {
  'worklet';
  return n.toFixed(2);
};
const ponto = (parte: number, r: number) => {
  'worklet';
  const a = parte * 2 * Math.PI;
  return `${casa(D.meio + Math.sin(a) * r)} ${casa(D.meio - Math.cos(a) * r)}`;
};

/** Os riscos apagados, sempre do mesmo tamanho. */
export const RISCOS_PARADOS = Array.from({ length: RISCOS }, (_, i) => `M${ponto(i / RISCOS, D.dentro)}L${ponto(i / RISCOS, D.fora)}`).join('');

/** A gota: uma curva fechada e lisa por 28 pontos, que se afasta do círculo conforme a voz (de 0 a 1). */
export function gota(voz: number, t: number, pensa: number, aperto: number): string {
  'worklet';
  const n = 28;
  const f = 0.05 + 0.15 * voz + 0.05 * pensa;
  const x: number[] = [];
  const y: number[] = [];
  for (let i = 0; i < n; i += 1) {
    const a = i / n;
    const r = (27 + 5 * voz) * (1 - aperto) * (1 + f * Math.sin(6 * Math.PI * a + t * 1.7) + f * 0.8 * Math.sin(4 * Math.PI * a - t * 1.2));
    x.push(D.meio + Math.sin(a * 2 * Math.PI) * r);
    y.push(D.meio - Math.cos(a * 2 * Math.PI) * r);
  }
  const meio = (i: number, j: number) => `${casa((x[i]! + x[j]!) / 2)} ${casa((y[i]! + y[j]!) / 2)}`;
  let d = `M${meio(n - 1, 0)}`;
  for (let i = 0; i < n; i += 1) d += `Q${casa(x[i]!)} ${casa(y[i]!)} ${meio(i, (i + 1) % n)}`;
  return `${d}Z`;
}

/** O toque aperta a gota, que volta passando um pouco do tamanho. */
const apertoDe = (toque: number) => {
  'worklet';
  return toque ? 0.34 * Math.sin(2 * Math.PI * (1 - toque)) * toque : 0;
};

export type Mostrador = { gota: string; tons: string[] };
/** Ouvindo ou falando, cada risco segue a voz; pensando, uma cauda de um terço de volta corre pelo anel. */
export function mostrador(e: Voz): Mostrador {
  'worklet';
  const ativa = e.listening + e.speaking;
  const voz = ativa * e.voz;
  const tons: string[] = [];
  for (let k = 0; k < TONS; k += 1) tons.push('');
  for (let i = 0; i < RISCOS; i += 1) {
    const eco = 0.5 + 0.5 * Math.sin(i * 0.9 + e.t * 7) * Math.sin(i * 0.37 - e.t * 4);
    const atras = (((e.t * 0.8 - i / RISCOS) % 1) + 1) % 1;
    const forca = Math.min(1, ativa * (0.35 + 0.65 * eco) + e.thinking * Math.max(0, 1 - atras / 0.32));
    const tom = Math.round(forca * TONS);
    if (tom > 0) tons[tom - 1] += `M${ponto(i / RISCOS, D.dentro)}L${ponto(i / RISCOS, D.fora + D.salto * voz * eco)}`;
  }
  return { gota: gota(voz, e.t, e.thinking, apertoDe(e.toque)), tons };
}

/** Ouvindo, o som entra pelo fim da fita e anda para o começo; falando, sai do meio para as pontas; pensando, uma onda vai e volta. */
export function barras(e: Voz): number[] {
  'worklet';
  const ha = (segundos: number) => {
    const x = Math.min(segundos * POR_SEGUNDO, e.som.length - 1.001);
    const i = Math.floor(x);
    return e.som[i]! + (e.som[i + 1]! - e.som[i]!) * (x - i);
  };
  const onda = 0.5 + 0.5 * Math.sin(e.t * 2.6);
  const altas: number[] = [];
  for (let i = 0; i < BARRAS; i += 1) {
    const a = i / (BARRAS - 1);
    const longe = Math.abs(a - 0.5);
    const alto = e.listening * ha((BARRAS - 1 - i) * 0.055) + e.speaking * ha(longe * 1.6) * (1 - 0.6 * longe) + e.thinking * 0.42 * Math.exp(-(((a - onda) / 0.12) ** 2));
    altas.push(0.1 + 0.9 * Math.min(1, alto));
  }
  return altas;
}
