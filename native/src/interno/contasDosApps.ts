// As contas das peças de app, as mesmas da versão React (src/gesto.jsx, chamada.jsx, prazo.jsx, horario.jsx, ordem.jsx,
// mural.jsx, carteira.jsx, partes.jsx, fluxo.jsx e cor.jsx).
import { pecas } from '../base/pecas';
import type { NomeDaCor } from '../base/tokens';
import { emMinutos } from './contasDoDia';

export const limita = (n: number, de: number, ate: number): number => {
  'worklet';
  return Math.min(ate, Math.max(de, n));
};
/** `n` dentro da volta: -30 em 1440 é 1410. */
export const gira = (n: number, volta: number): number => {
  'worklet';
  return ((n % volta) + volta) % volta;
};
const dois = (n: number) => String(n).padStart(2, '0');

/** 75 segundos são "01:15"; passada uma hora, "1:00:15". */
export const relogio = (s: number): string => {
  const [h, m, resto] = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60];
  return h ? `${h}:${dois(m)}:${dois(resto)}` : `${dois(m)}:${dois(resto)}`;
};
/** 75 segundos são "1:15". */
export const curto = (s: number): string => `${Math.floor(s / 60)}:${dois(s % 60)}`;

/* ---------- TimeRange ---------- */
export const DIA = 1440;
const { fraco, forte, halo } = pecas.TimeRange;
export const volta = (n: number) => gira(n, DIA);
/** A diferença pelo lado mais perto. */
export const curta = (n: number) => volta(n + DIA / 2) - DIA / 2;
export const emHora = (n: number) => `${dois(Math.floor(volta(n) / 60))}:${dois(volta(n) % 60)}`;
/** Começo e duração em minutos. Pontas iguais são o dia inteiro. */
export function emFaixa(v: { start: string; end: string } | undefined) {
  const a = emMinutos(v?.start) ?? 1320;
  const b = emMinutos(v?.end) ?? 420;
  return { a, n: volta(b - a) || DIA };
}
/** Onde a régua começa para a faixa caber inteira: à meia-noite, ao meio-dia ou, se for longa demais, na hora do começo. */
export function comeco(a: number, n: number): number {
  for (const r of [0, 720, 1080, 360]) if (volta(a - r) + n <= DIA) return r;
  return Math.floor(a / 60) * 60;
}
/** Quanto brilha um risco a `x` minutos do começo: aceso entre as duas pontas, mais forte perto delas. Fora, `null`. */
export const brilho = (x: number, n: number): number | null => (x < 0 || x > n ? null : fraco + forte * Math.max(0, 1 - Math.min(x, n - x) / halo));
/** A hora cheia da régua, bem curta: `turno` é "a" ou "p", nos idiomas de 12 horas. */
export function horaCheia(min: number, idioma: string): { hora: number; turno?: string } {
  const partes = new Intl.DateTimeFormat(idioma, { hour: 'numeric', timeZone: 'UTC' }).formatToParts(new Date(Date.UTC(2000, 0, 1, 0, volta(min))));
  return { hora: Number(partes.find((x) => x.type === 'hour')?.value), turno: partes.find((x) => x.type === 'dayPeriod')?.value[0]?.toLowerCase() };
}

/* ---------- ReorderList ---------- */
export const muda = <T,>(l: readonly T[], de: number, para: number): T[] => {
  const nova = [...l];
  nova.splice(para, 0, ...nova.splice(de, 1));
  return nova;
};
type Caixa = readonly [alto: number, altura: number];
/** O lugar em que a linha `de`, deslocada `dy`, cairia. */
export function lugar(caixas: readonly Caixa[], de: number, dy: number): number {
  const meio = ([y, h]: Caixa) => y + h / 2;
  const c = meio(caixas[de]!) + dy;
  return caixas.filter((x, i) => i !== de && (i < de ? meio(x) <= c : meio(x) < c)).length;
}

/* ---------- PostCard ---------- */
type Id = string | number;
type Comentario = { id: Id; replyTo?: Id | null; deleted?: boolean };
export type Fio<C> = { id: Id; dono?: C; respostas: C[] };
/** Os comentários em ordem, cada um com as suas respostas. A resposta a uma resposta fica na mesma conversa. */
export function conversas<C extends Comentario>(comentarios: readonly C[]): Fio<C>[] {
  const por = new Map(comentarios.map((c) => [c.id, c]));
  const raiz = (de: C): Id => {
    const vistos = new Set<Id>();
    let c = de;
    while (c.replyTo != null && por.has(c.replyTo) && !vistos.has(c.id)) {
      vistos.add(c.id);
      c = por.get(c.replyTo)!;
    }
    return c.replyTo != null && !por.has(c.replyTo) ? c.replyTo : c.id;
  };
  const fios = new Map<Id, Fio<C>>();
  for (const c of comentarios) {
    const k = raiz(c);
    if (!fios.has(k)) fios.set(k, { id: k, dono: por.get(k), respostas: [] });
    if (k !== c.id) fios.get(k)!.respostas.push(c);
  }
  return [...fios.values()].filter((f) => f.respostas.length > 0 || (f.dono && !f.dono.deleted));
}

const TERMINACOES = new Map(Object.entries(pecas.Arquivo.terminacoes).flatMap(([familia, fins]) => fins.split(' ').map((fim) => [fim, familia as Familia])));
export type Familia = keyof typeof pecas.Arquivo.terminacoes | 'file';
/** A família do arquivo, pela terminação do nome. */
export const familia = (nome: string): Familia => (nome.includes('.') && TERMINACOES.get(nome.slice(nome.lastIndexOf('.') + 1).toLowerCase())) || 'file';

/* ---------- ShareChart ---------- */
export type Parte<I> = { id: string; label: string; value: number; icon?: I | 'more'; cor: NomeDaCor };
type ParteDada<I> = { id: string; label: string; value: number; icon?: I; color?: NomeDaCor };
const { pinta } = pecas.ShareChart;
/** Até quatro partes, cada uma com a sua cor. O que passar disso vira "Outros", em cinza. */
export function reparte<I>(parts: readonly ParteDada<I>[], outros: string): Parte<I>[] {
  const l = parts.map((x) => ({ ...x, value: Number.isFinite(x.value) && x.value > 0 ? x.value : 0 }));
  const cor = ({ id, label, value, icon, color }: ParteDada<I>, k: number) => ({ id, label, value, icon, cor: color ?? pinta[k]! });
  if (l.length <= pinta.length) return l.map(cor);
  const resto = l.slice(pinta.length);
  return [...l.slice(0, pinta.length).map(cor), { id: 'outros', label: outros, icon: 'more', value: resto.reduce((a, x) => a + x.value, 0), cor: 'muted' }];
}
type Bloco = readonly [x: number, y: number, largura: number, altura: number];
/** Os blocos de um retângulo de lado 1: o primeiro à esquerda, o segundo em cima, os outros embaixo, lado a lado. */
export function blocos(l: readonly number[]): Bloco[] {
  const soma = (x: readonly number[]) => x.reduce((a, y) => a + y, 0);
  const total = soma(l);
  if (!total) return l.map(() => [0, 0, 0, 0]);
  const a = l[0]! / total;
  const resto = total - l[0]!;
  const b = resto ? l[1]! / resto : 0;
  const baixo = l.slice(2);
  const deBaixo = soma(baixo);
  const q: Bloco[] = [[0, 0, a, 1]];
  if (l.length > 1) q.push([a, 0, 1 - a, deBaixo ? b : 1]);
  let x = a;
  for (const v of baixo) {
    const w = deBaixo ? ((1 - a) * v) / deBaixo : 0;
    q.push([x, b, w, 1 - b]);
    x += w;
  }
  return q;
}
export type Bolha = { r: number; x: number; y: number };
const [LARGA, ALTA] = pecas.ShareChart.bolhas.caixa;
/** Bolhas de área proporcional, juntas sem se tocar, em uma caixa de 300 por 256. */
export function bolhas(l: readonly number[]): Bolha[] {
  const total = l.reduce((a, x) => a + x, 0) || 1;
  const b = l.map((v, k) => ({ r: 104 * Math.sqrt(v / total), x: [112, 226, 196, 84, 150][k]!, y: [112, 92, 196, 212, 40][k]! }));
  for (let n = 0; n < 260; n += 1) {
    for (const p of b) {
      p.x += (LARGA / 2 - p.x) * 0.02;
      p.y += (ALTA / 2 - p.y) * 0.02;
    }
    b.forEach((p, i) =>
      b.slice(i + 1).forEach((q) => {
        const [dx, dy] = [q.x - p.x, q.y - p.y];
        const d = Math.hypot(dx, dy) || 1;
        const f = (p.r + q.r + 9 - d) / 2;
        if (f <= 0) return;
        p.x -= (dx / d) * f;
        p.y -= (dy / d) * f;
        q.x += (dx / d) * f;
        q.y += (dy / d) * f;
      }),
    );
  }
  // O conjunto fica no meio da caixa e, se não couber, encolhe por igual.
  const lado = (k: 'x' | 'y') => [Math.min(...b.map((p) => p[k] - p.r)), Math.max(...b.map((p) => p[k] + p.r))] as const;
  const [x0, x1] = lado('x');
  const [y0, y1] = lado('y');
  const z = Math.min(1, LARGA / (x1 - x0), ALTA / (y1 - y0));
  return b.map((p) => ({ r: p.r * z, x: LARGA / 2 + (p.x - (x0 + x1) / 2) * z, y: ALTA / 2 + (p.y - (y0 + y1) / 2) * z }));
}

/* ---------- FlowChart ---------- */
/** O que se tinha no começo de cada período. */
export const tinha = (periodos: readonly { in: number; out: number; opening?: number }[], opening: number): number[] => {
  let s = opening;
  return periodos.map((x) => {
    const de = x.opening ?? s;
    s = de + x.in - x.out;
    return de;
  });
};

/* ---------- Cor ---------- */
const { forca: FORCA, escura: ESCURA, clara: CLARA } = pecas.ColorPicker;
const LIDA = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i;
const canais = (hex: string | undefined) => {
  const m = LIDA.exec(hex ?? '');
  return m ? (m.slice(1).map((x) => parseInt(x, 16) / 255) as [number, number, number]) : null;
};
const emHex = (canal: number) => Math.round(255 * canal).toString(16).padStart(2, '0');
/** A cor escrita: matiz de 0 a 359 e claridade em porcentagem. */
export function escreveCor(h: number, l: number): string {
  const a = (FORCA / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return emHex(l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}
/** O matiz e a claridade mais próximos de uma cor escrita em hexadecimal; `null` se não for uma. */
export function leCor(hex: string | undefined): { h: number; l: number } | null {
  const c = canais(hex);
  if (!c) return null;
  const [r, g, b] = c;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const h = !d ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: gira(Math.round(h * 60), 360), l: limita(Math.round(((max + min) / 2) * 100), ESCURA, CLARA) };
}
/** Sobre esta cor, o que se lê melhor é o branco? */
export function pedeBranco(hex: string | undefined): boolean {
  const c = canais(hex);
  if (!c) return false;
  const [r, g, b] = c.map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  const luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // 0,0617: a tinta escura (`onPrimary`), mais 0,05.
  return 1.05 / (luz + 0.05) > (luz + 0.05) / 0.0617;
}
/** Uma cor misturada em outra: `parte` de `a`, o resto de `b`. */
export function mistura(a: string, b: string, parte: number): string {
  const [x, y] = [canais(a), canais(b)];
  return x && y ? `#${x.map((v, i) => emHex(v * parte + y[i]! * (1 - parte))).join('')}` : a;
}

/** O número no idioma em uso. O muito pequeno sai com três algarismos: com as casas de costume, viraria 0. */
export const escreveNumero = (formatNumber: (n: number, options?: Intl.NumberFormatOptions) => string) => (n: number) => formatNumber(n, n !== 0 && Math.abs(n) < 0.01 ? { maximumSignificantDigits: 3 } : undefined);
