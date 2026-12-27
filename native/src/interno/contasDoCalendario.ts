// As contas do Calendar, as mesmas da versão React (src/calendario.jsx).
// Um dia é um número: quantos dias desde 1970, em UTC. Assim nem o fuso nem o horário de verão mudam a conta.
const DIA = 864e5;

export const data = (n: number): Date => new Date(n * DIA);
export const paraTexto = (n: number): string => data(n).toISOString().slice(0, 10);

/** "2026-12-25" vira número; texto que não é um dia de verdade vira `null`. */
export function paraNumero(texto: string | null | undefined): number | null {
  if (typeof texto !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(texto)) return null;
  const n = Date.parse(`${texto}T00:00:00Z`) / DIA;
  return Number.isInteger(n) && paraTexto(n) === texto ? n : null;
}

/** O dia de hoje no fuso do aparelho. */
export const agora = (): number => {
  const d = new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA);
};

const noMes = (n: number, mais: number, dia: number): number => {
  const d = data(n);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + mais, dia) / DIA;
};

/** O mesmo dia em outro mês; se ele não existe lá (31 de fevereiro), o último do mês. */
export const somaMes = (n: number, mais: number): number => Math.min(noMes(n, mais, data(n).getUTCDate()), noMes(n, mais + 1, 0));

/** O mês de um dia, em semanas inteiras: onde começa, quantas são e em que linha e coluna o dia cai. */
export function grade(n: number, comeco: 0 | 1) {
  const primeiro = noMes(n, 0, 1);
  const ultimo = noMes(n, 1, 0);
  const inicio = primeiro - ((data(primeiro).getUTCDay() - comeco + 7) % 7);
  return { primeiro, ultimo, inicio, semanas: Math.floor((ultimo - inicio) / 7) + 1, linha: Math.floor((n - inicio) / 7), coluna: (n - inicio) % 7 };
}
