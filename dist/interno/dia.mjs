"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { formatNumber, getLocale, t, useLocale } from "../interno/idiomas.mjs";
import { Desenho, frase } from "../interno/miudos.mjs";
const CABEM = 4;
export function emMinutos(hora) {
  if (hora instanceof Date) return Number.isNaN(hora.getTime()) ? null : hora.getHours() * 60 + hora.getMinutes();
  const m = /^(\d{1,2}):(\d{2})$/.exec(hora ?? "");
  return m && m[1] < 24 && m[2] < 60 ? m[1] * 60 + +m[2] : null;
}
const unidade = (n, unit) => formatNumber(n, { style: "unit", unit, unitDisplay: "short" });
export const duracao = (n) => [n >= 60 && unidade(Math.floor(n / 60), "hour"), (n % 60 > 0 || n < 60) && unidade(n % 60, "minute")].filter(Boolean).join(" ");
export function monta(itens, agora) {
  const l = itens.map((x) => ({ ...x, min: emMinutos(x.time) })).sort((a, b) => (a.min ?? Infinity) - (b.min ?? Infinity) || 0);
  const passou = (x) => agora !== null && x.min !== null && x.min <= agora, prox = agora === null ? -1 : l.findIndex((x) => x.min !== null && x.min > agora);
  const de = Math.max(0, Math.min((prox < 0 ? agora === null ? 0 : l.length : prox) - 1, l.length - CABEM));
  return l.map((x, i) => ({ ...x, passou: passou(x), proximo: i === prox })).slice(de, de + CABEM);
}
const partes = (min) => new Intl.DateTimeFormat(getLocale(), { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).formatToParts(new Date(Date.UTC(2e3, 0, 1, 0, min)));
export function escreve(hora, format, miuda) {
  const min = emMinutos(hora);
  if (min === null || format) return format && min !== null ? format(hora) : hora;
  const p = partes(min);
  if (!miuda) return p.map((x) => x.value).join("");
  const relogio = p.filter((x) => x.type !== "dayPeriod").map((x) => x.value).join("").trim(), turno = p.find((x) => x.type === "dayPeriod")?.value;
  return turno ? /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { children: relogio }),
    " ",
    /* @__PURE__ */ jsx("small", { children: turno })
  ] }) : relogio;
}
function Hora({ time, format }) {
  const [v, setV] = useState({ time, n: 0 });
  if (v.time !== time) setV({ time, n: v.n + 1 });
  const min = emMinutos(time);
  return /* @__PURE__ */ jsx("time", { className: "ob-dia__hora", "data-muda": v.n > 0 || void 0, dateTime: min === null ? void 0 : String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(min % 60).padStart(2, "0"), children: escreve(time, format, true) }, v.n);
}
export function DayStrip({ items = [], now, label, doneText, loading = false, format, className, ...rest }) {
  useLocale();
  const [relogio, setRelogio] = useState(null), dado = now !== void 0;
  useEffect(() => {
    if (dado) return;
    const olha = () => setRelogio(emMinutos(/* @__PURE__ */ new Date())), id = setInterval(olha, 1e4);
    olha();
    return () => clearInterval(id);
  }, [dado]);
  const agora = dado ? emMinutos(now) : relogio, l = loading ? [] : monta(items, agora);
  const muda = l.find((x) => x.was != null && !x.passou), prox = l.find((x) => x.proximo), nada = agora !== null && !prox;
  const troca = muda && { name: /* @__PURE__ */ jsx("b", { children: muda.label }), was: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("s", { children: escreve(muda.was, format) }),
    /* @__PURE__ */ jsxs("span", { className: "ob-sr", children: [
      " ",
      t("aui.ask.becomes")
    ] })
  ] }), time: /* @__PURE__ */ jsx("b", { children: escreve(muda.time, format) }) };
  const vazias = Array.from({ length: Math.min(CABEM, items.length || 3) }, (_, i) => i);
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ob-dia", className].filter(Boolean).join(" "), "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: loading ? t("aui.loading") : muda ? frase("aui.day.changed", { ...troca, was: /* @__PURE__ */ jsxs(Fragment, { children: [
      escreve(muda.was, format),
      " ",
      t("aui.ask.becomes")
    ] }) }) : "" }),
    loading ? /* @__PURE__ */ jsx("div", { className: "ob-dia__colunas", "data-vazia": "", "aria-hidden": "true", style: { "--colunas": vazias.length }, children: vazias.map((i) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("i", {}),
      /* @__PURE__ */ jsx("i", {}),
      /* @__PURE__ */ jsx("i", {})
    ] }, i)) }) : l.length > 0 && /* @__PURE__ */ jsx("ol", { className: "ob-dia__colunas", role: "list", "aria-label": label, style: { "--colunas": l.length }, children: l.map((x, i) => /* @__PURE__ */ jsxs("li", { "data-passou": x.passou || void 0, "data-proximo": x.proximo || void 0, children: [
      /* @__PURE__ */ jsx(Desenho, { nome: x.icon, size: 22 }),
      /* @__PURE__ */ jsx(Hora, { time: x.time, format }),
      /* @__PURE__ */ jsx("span", { className: "ob-dia__nome", children: x.label }),
      x.passou && /* @__PURE__ */ jsx("span", { className: "ob-sr", children: t("aui.day.past") })
    ] }, x.id ?? i)) }),
    /* @__PURE__ */ jsx("p", { children: loading ? null : troca ? frase("aui.day.changed", troca) : prox ? frase("aui.day.in", { name: /* @__PURE__ */ jsx("b", { children: prox.label }), time: duracao(prox.min - agora) }) : nada || !items.length ? doneText ?? t("aui.day.done") : null })
  ] });
}
