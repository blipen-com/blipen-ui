// As contas do DayStrip, as mesmas da versão React (src/dia.jsx).
import { pecas } from '../base/pecas';
import { escreveUnidade } from '../idiomas/i18n';

const { cabem } = pecas.DayStrip;

/** "7:30" em minutos desde a meia-noite; `null` se não for uma hora. */
export function emMinutos(hora: string | Date | null | undefined): number | null {
  if (hora instanceof Date) return Number.isNaN(hora.getTime()) ? null : hora.getHours() * 60 + hora.getMinutes();
  const [, h, m] = /^(\d{1,2}):(\d{2})$/.exec(hora ?? '') ?? [];
  return h && m && Number(h) < 24 && Number(m) < 60 ? Number(h) * 60 + Number(m) : null;
}

/** Em ordem, com o que passou, o que vem agora e, se forem muitos, só os quatro que importam. */
export function emOrdem<T extends { time: string }>(itens: readonly T[], agora: number | null) {
  const lista = itens.map((x) => ({ ...x, min: emMinutos(x.time) })).sort((a, b) => (a.min ?? Infinity) - (b.min ?? Infinity) || 0);
  const prox = agora === null ? -1 : lista.findIndex((x) => x.min !== null && x.min > agora);
  const alvo = prox >= 0 ? prox : agora === null ? 0 : lista.length;
  const de = Math.max(0, Math.min(alvo - 1, lista.length - cabem));
  return lista.map((x, i) => ({ ...x, passou: agora !== null && x.min !== null && x.min <= agora, proximo: i === prox })).slice(de, de + cabem);
}

/** 50 é "50 min"; 95, "1 h 35 min". */
export const duracao = (n: number, idioma: string): string =>
  [n >= 60 && escreveUnidade(idioma, Math.floor(n / 60), 'hour'), (n % 60 > 0 || n < 60) && escreveUnidade(idioma, n % 60, 'minute')].filter(Boolean).join(' ');

type Partes = { relogio: string; turno?: string };
/** A hora no formato do idioma. "AM" e "PM" vêm à parte: na coluna, eles ficam pequenos. */
export function escreveHora(min: number, idioma: string): Partes {
  const formato = new Intl.DateTimeFormat(idioma, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });
  const partes = formato.formatToParts(new Date(Date.UTC(2000, 0, 1, 0, min)));
  const turno = partes.find((p) => p.type === 'dayPeriod')?.value;
  // O iPhone escreve "07:30" onde os navegadores escrevem "7:30".
  return { relogio: partes.filter((p) => p.type !== 'dayPeriod').map((p) => p.value).join('').trim().replace(/^0(?=\d)/, ''), turno };
}
