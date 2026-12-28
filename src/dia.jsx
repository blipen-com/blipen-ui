// DayStrip: os próximos compromissos em um relance. Peça da Blipen UI, escrita aqui. O que vem agora ganha o laranja, o que
// passou se cala, e um horário que muda rola para o novo.
import { useEffect, useState } from "react";
import { formatNumber, getLocale, t, useLocale } from "./i18n.jsx";
import { Desenho, frase } from "./miudos.jsx";

const CABEM = 4;
/** "7:30" em minutos desde a meia-noite; null se não for uma hora. */
export function emMinutos(hora) {
  if (hora instanceof Date) return Number.isNaN(hora.getTime()) ? null : hora.getHours() * 60 + hora.getMinutes();
  const m = /^(\d{1,2}):(\d{2})$/.exec(hora ?? "");
  return m && m[1] < 24 && m[2] < 60 ? m[1] * 60 + +m[2] : null;
}
const unidade = (n, unit) => formatNumber(n, { style: "unit", unit, unitDisplay: "short" });
/** 50 é "50 min"; 95, "1 h 35 min". */
export const duracao = (n) => [n >= 60 && unidade(Math.floor(n / 60), "hour"), (n % 60 > 0 || n < 60) && unidade(n % 60, "minute")].filter(Boolean).join(" ");

/** Em ordem, com o que passou, o que vem agora e, se forem muitos, só os quatro que importam. */
export function monta(itens, agora) {
  const l = itens.map((x) => ({ ...x, min: emMinutos(x.time) })).sort((a, b) => (a.min ?? Infinity) - (b.min ?? Infinity) || 0);
  const passou = (x) => agora !== null && x.min !== null && x.min <= agora, prox = agora === null ? -1 : l.findIndex((x) => x.min !== null && x.min > agora);
  const de = Math.max(0, Math.min((prox < 0 ? (agora === null ? 0 : l.length) : prox) - 1, l.length - CABEM));
  return l.map((x, i) => ({ ...x, passou: passou(x), proximo: i === prox })).slice(de, de + CABEM);
}
const partes = (min) => new Intl.DateTimeFormat(getLocale(), { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).formatToParts(new Date(Date.UTC(2000, 0, 1, 0, min)));
/** A hora no idioma em uso; `miuda` põe AM e PM à parte, pequenos. */
export function escreve(hora, format, miuda) {
  const min = emMinutos(hora);
  if (min === null || format) return format && min !== null ? format(hora) : hora;
  const p = partes(min);
  if (!miuda) return p.map((x) => x.value).join("");
  // "AM" e "PM" ficam pequenos, ao lado do número ou embaixo dele
  const relogio = p.filter((x) => x.type !== "dayPeriod").map((x) => x.value).join("").trim(), turno = p.find((x) => x.type === "dayPeriod")?.value;
  return turno ? <><span>{relogio}</span> <small>{turno}</small></> : relogio;
}
function Hora({ time, format }) {
  const [v, setV] = useState({ time, n: 0 });
  if (v.time !== time) setV({ time, n: v.n + 1 });
  const min = emMinutos(time);
  return <time key={v.n} className="ob-dia__hora" data-muda={v.n > 0 || undefined} dateTime={min === null ? undefined : String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(min % 60).padStart(2, "0")}>{escreve(time, format, true)}</time>;
}

/** De um a quatro compromissos do dia, lado a lado, com uma linha que diz quanto falta para o próximo. */
export function DayStrip({ items = [], now, label, doneText, loading = false, format, className, ...rest }) {
  useLocale();
  // sem `now`, o relógio do aparelho. Ele só entra depois da hidratação: o servidor pode estar em outro fuso
  const [relogio, setRelogio] = useState(null), dado = now !== undefined;
  useEffect(() => {
    if (dado) return;
    const olha = () => setRelogio(emMinutos(new Date())), id = setInterval(olha, 10_000);
    olha();
    return () => clearInterval(id);
  }, [dado]);
  const agora = dado ? emMinutos(now) : relogio, l = loading ? [] : monta(items, agora);
  const muda = l.find((x) => x.was != null && !x.passou), prox = l.find((x) => x.proximo), nada = agora !== null && !prox;
  const troca = muda && { name: <b>{muda.label}</b>, was: <><s>{escreve(muda.was, format)}</s><span className="ob-sr"> {t("aui.ask.becomes")}</span></>, time: <b>{escreve(muda.time, format)}</b> };
  const vazias = Array.from({ length: Math.min(CABEM, items.length || 3) }, (_, i) => i);
  return (
    <div {...rest} className={["ob-dia", className].filter(Boolean).join(" ")} aria-busy={loading || undefined}>
      <span className="ob-sr" role="status">{loading ? t("aui.loading") : muda ? frase("aui.day.changed", { ...troca, was: <>{escreve(muda.was, format)} {t("aui.ask.becomes")}</> }) : ""}</span>
      {loading ? <div className="ob-dia__colunas" data-vazia="" aria-hidden="true" style={{ "--colunas": vazias.length }}>{vazias.map((i) => <div key={i}><i /><i /><i /></div>)}</div>
        : l.length > 0 && (
          <ol className="ob-dia__colunas" role="list" aria-label={label} style={{ "--colunas": l.length }}>
            {l.map((x, i) => (
              <li key={x.id ?? i} data-passou={x.passou || undefined} data-proximo={x.proximo || undefined}>
                <Desenho nome={x.icon} size={22} /><Hora time={x.time} format={format} /><span className="ob-dia__nome">{x.label}</span>{x.passou && <span className="ob-sr">{t("aui.day.past")}</span>}
              </li>
            ))}
          </ol>
        )}
      <p>{loading ? null : troca ? frase("aui.day.changed", troca) : prox ? frase("aui.day.in", { name: <b>{prox.label}</b>, time: duracao(prox.min - agora) }) : nada || !items.length ? doneText ?? t("aui.day.done") : null}</p>
    </div>
  );
}
