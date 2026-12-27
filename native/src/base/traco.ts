// O motor do traço laranja, refeito de src/traco.js para rodar na linha de
// interface do Reanimated. As contas são as mesmas; as medidas vêm de `pecas.traco`.
import { pecas } from './pecas';

/** repouso: anda devagar · espera: gira · cheio: fecha o círculo · nada: se recolhe. */
export type Destino = 'repouso' | 'espera' | 'cheio' | 'nada' | Parte;
/** Na barra reta: quanto do comprimento o traço cobre, de 0 a 1. */
type Parte = number;
export type Opcoes = {
  /** O arco cresce e encolhe onde está, sem voltar ao alto. */
  prende: boolean;
  chapado: boolean;
  /** Quanto cada movimento (nasce, fecha, recolhe) dura em relação ao normal. */
  ritmo: readonly number[];
};

type Ponto = { ini: number; comp: number; giro: number };
type Plano = { de: Ponto; para: Ponto; curva: readonly number[]; dura: number; s: number };
export type Traco = Ponto & {
  pedido: Destino | '';
  plano: Plano | null;
  /** Quanto o degradê aparece, de 0 a 1. */
  brilho: number;
  mexe: number;
};

const M = pecas.traco;
const TRES_DECIMOS = 0.3;

export const tracoParado = (): Traco => ({ ini: 0, comp: 0, giro: 0, pedido: '', plano: null, brilho: 0, mexe: 0 });

/** cubic-bezier como a do CSS, de 0 a 1. */
export function bezier(c: readonly number[], x: number): number {
  'worklet';
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = c;
  let a = 0;
  let b = 1;
  let m = x;
  for (let i = 0; i < 22; i += 1) {
    m = (a + b) / 2;
    if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m;
    else b = m;
  }
  return 3 * (1 - m) ** 2 * m * y1 + 3 * (1 - m) * m * m * y2 + m ** 3;
}

function anda(destino: Destino | ''): { comp: number; giro: number } | null {
  'worklet';
  if (destino === 'repouso') return { comp: M.repouso.comp, giro: M.repouso.giro };
  if (destino === 'espera') return { comp: M.espera.comp, giro: 1 / M.espera.volta };
  return null;
}

function chega(e: Traco) {
  'worklet';
  if (e.plano) {
    const p = e.plano.para;
    e.comp = p.comp;
    e.ini = p.giro ? 0 : p.ini;
    e.giro = 0;
  }
  e.ini %= 1;
  e.plano = null;
}

export function vai(e: Traco, destino: Destino, { prende, chapado, ritmo }: Opcoes, quieto: boolean) {
  'worklet';
  if (destino === e.pedido) return;
  e.pedido = destino;
  const andando = anda(destino);
  const novo = destino === 'cheio' ? 1 : typeof destino === 'number' ? destino : (andando?.comp ?? 0);
  const qual = novo < e.comp ? 2 : andando ? 0 : 1;
  const passo = qual === 2 ? M.recolhe : qual === 0 ? M.nasce : M.fecha;
  const dura = passo.dura * (ritmo[qual] ?? 1);
  // O embalo que se gasta anda um terço do que andaria sem parar.
  const passa = e.ini + (e.giro * dura) / 3;
  const fica = destino === 'nada' || prende;
  e.plano = {
    de: { ini: e.ini, comp: e.comp, giro: e.giro },
    para: { comp: novo, giro: andando?.giro ?? 0, ini: fica ? passa : Math.ceil(passa - 1e-6) },
    curva: passo.curva,
    dura,
    s: 0,
  };
  if (quieto) {
    e.mexe = 0;
    e.brilho = 0;
    chega(e);
    return;
  }
  e.mexe = chapado ? 0 : dura;
}

/** Avança `dt` segundos. */
export function avanca(e: Traco, dt: number, { chapado }: Opcoes, quieto: boolean) {
  'worklet';
  const p = e.plano;
  if (p) {
    p.s += dt;
    const u = p.s / p.dura;
    const f = bezier(p.curva, u);
    e.comp = p.de.comp + (p.para.comp - p.de.comp) * f;
    if (p.para.giro) {
      // segue andando: chega à velocidade nova junto com o tamanho novo
      const g = p.de.comp ? Math.min(1, p.s / TRES_DECIMOS) : 1;
      e.giro = p.de.giro + (p.para.giro - p.de.giro) * g;
    } else {
      const embalo = p.de.giro * p.dura;
      const solta = (1 - (1 - Math.min(1, u)) ** 3) / 3;
      e.ini = p.de.ini + embalo * solta + (p.para.ini - p.de.ini - embalo / 3) * f;
      e.giro = u >= 1 ? 0 : p.de.giro * (1 - Math.min(1, u)) ** 2;
    }
    if (p.s >= Math.max(p.dura, TRES_DECIMOS)) {
      if (p.para.giro) {
        e.plano = null;
        e.giro = p.para.giro;
      } else {
        chega(e);
      }
    }
  }
  if (e.giro && (!e.plano || e.plano.para.giro)) e.ini += e.giro * dt;
  if (chapado) return;
  e.mexe = Math.max(0, e.mexe - dt);
  const aceso = (anda(e.pedido) !== null && !quieto) || e.mexe > 0;
  e.brilho = aceso ? Math.min(1, e.brilho + dt / M.acende) : Math.max(0, e.brilho - dt / M.apaga);
}

/** O arco como caminho de SVG: começa no alto e cresce no sentido do relógio. Sem comprimento, só marca um ponto e não desenha nada. */
export function caminho(ini: number, comp: number, centro: number, raio: number): string {
  'worklet';
  if (comp < 0.004) return 'M0 0';
  const cheio = comp > 0.9995;
  const a = (ini % 1) * 2 * Math.PI - Math.PI / 2;
  const abre = (cheio ? 1 : comp) * 2 * Math.PI;
  const x = (t: number) => (centro + raio * Math.cos(t)).toFixed(2);
  const y = (t: number) => (centro + raio * Math.sin(t)).toFixed(2);
  const arco = (t: number) => `A${raio} ${raio} 0 0 1 ${x(t)} ${y(t)}`;
  // Em duas metades, cada uma com meia volta no máximo, para nunca haver dúvida de qual lado é.
  return `M${x(a)} ${y(a)}${arco(a + abre / 2)}${arco(a + abre)}${cheio ? 'Z' : ''}`;
}
