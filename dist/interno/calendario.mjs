"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { IconButton } from "../itens/icon-button.mjs";
import { SegmentedControl } from "../interno/filtros.mjs";
import { ICONS } from "../interno/icones.mjs";
import { isRtl, t, useLocale } from "../interno/idiomas.mjs";
const semAviso = () => () => {
};
const useNoServidor = () => useSyncExternalStore(semAviso, () => false, () => true);
const DIA = 864e5, LINHAS = 3;
const data = (n) => new Date(n * DIA);
export const paraTexto = (n) => data(n).toISOString().slice(0, 10);
export function paraNumero(texto) {
  if (typeof texto !== "string" || !/^\d{4}-\d\d-\d\d$/.test(texto)) return null;
  const n = Date.parse(texto + "T00:00:00Z") / DIA;
  return Number.isInteger(n) && paraTexto(n) === texto ? n : null;
}
const agora = () => {
  const d = /* @__PURE__ */ new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA);
};
const noMes = (n, mais, dia) => {
  const d = data(n);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + mais, dia) / DIA;
};
export const somaMes = (n, mais) => Math.min(noMes(n, mais, data(n).getUTCDate()), noMes(n, mais + 1, 0));
export function grade(n, comeco) {
  const primeiro = noMes(n, 0, 1), ultimo = noMes(n, 1, 0), inicio = primeiro - (data(primeiro).getUTCDay() - comeco + 7) % 7;
  return { primeiro, ultimo, inicio, semanas: Math.floor((ultimo - inicio) / 7) + 1, linha: Math.floor((n - inicio) / 7), coluna: (n - inicio) % 7 };
}
const maiuscula = (s, loc) => s.charAt(0).toLocaleUpperCase(loc) + s.slice(1);
const Desenho = ({ nome }) => /* @__PURE__ */ jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: ICONS[nome]() });
export function Calendar({
  value,
  defaultValue,
  onChange,
  view,
  defaultView = "week",
  onViewChange,
  events = [],
  onAdd,
  addLabel,
  action,
  today,
  weekStart,
  className,
  style,
  "aria-label": nome
}) {
  const loc = useLocale(), servidor = useNoServidor(), raiz = useRef(null), foca = useRef(false);
  const [diaDentro, setDiaDentro] = useState(defaultValue), [vistaDentro, setVistaDentro] = useState(defaultView);
  const hoje = paraNumero(today) ?? (servidor ? null : agora());
  const escolhido = paraNumero(value) ?? paraNumero(diaDentro) ?? hoje, dia = escolhido ?? 0;
  const vista = (view ?? vistaDentro) === "month" ? "month" : "week", mes = vista === "month";
  const comeco = weekStart ?? (/^(pt|en)\b/.test(loc) ? 0 : 1);
  const { primeiro, ultimo, inicio, semanas, linha, coluna } = grade(dia, comeco);
  const [antes, setAntes] = useState(escolhido), [mudou, setMudou] = useState(false), [rumo, setRumo] = useState();
  if (antes !== escolhido) {
    setAntes(escolhido);
    if (antes !== null) {
      setMudou(true);
      if (noMes(antes, 0, 1) !== primeiro) setRumo(dia > antes ? "frente" : "tras");
    }
  }
  const vai = (n) => {
    if (n === escolhido) return;
    if (value === void 0) setDiaDentro(paraTexto(n));
    onChange?.(paraTexto(n));
  };
  const daGrade = (n) => {
    foca.current = true;
    vai(n);
  };
  const passa = (lado) => vai(mes ? somaMes(dia, lado) : dia + 7 * lado);
  useLayoutEffect(() => {
    if (foca.current) raiz.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({ preventScroll: true });
    foca.current = false;
  }, [escolhido]);
  const aoTeclar = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const lado = isRtl(loc) ? -1 : 1;
    const para = { ArrowLeft: dia - lado, ArrowRight: dia + lado, ArrowUp: dia - 7, ArrowDown: dia + 7, Home: dia - coluna, End: dia - coluna + 6, PageUp: somaMes(dia, -1), PageDown: somaMes(dia, 1) }[e.key];
    if (para === void 0) return;
    e.preventDefault();
    daGrade(para);
  };
  const escreve = (n, opcoes) => new Intl.DateTimeFormat(loc, { timeZone: "UTC", ...opcoes }).format(data(n));
  const porDia = /* @__PURE__ */ new Map();
  for (const x of events) porDia.set(x.date, [...porDia.get(x.date) ?? [], x]);
  const doDia = [...porDia.get(paraTexto(dia)) ?? []].sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""));
  const cabem = doDia.length > LINHAS ? LINHAS - 1 : LINHAS, aMostra = doDia.slice(0, cabem), sobra = doDia.length - aMostra.length;
  const mesPorExtenso = maiuscula(escreve(dia, { month: "long", year: "numeric" }), loc);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      ref: raiz,
      className: ["ob-cal", className].filter(Boolean).join(" "),
      "aria-label": nome ?? t("aui.cal.label"),
      "data-vaga": escolhido === null || void 0,
      style: { "--semanas": mes ? semanas : 1, "--linha": linha, "--disco": mes ? linha : 0, "--coluna": coluna, "--itens": Math.max(1, aMostra.length + (sobra ? 1 : 0)), ...style },
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ob-cal__topo", children: [
          /* @__PURE__ */ jsx(
            SegmentedControl,
            {
              variant: "tray",
              size: "sm",
              "aria-label": t("aui.cal.view"),
              value: vista,
              onChange: (v) => {
                if (view === void 0) setVistaDentro(v);
                onViewChange?.(v);
              },
              options: [{ value: "week", label: t("aui.cal.week") }, { value: "month", label: t("aui.cal.month") }]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "ob-cal__acoes", children: [
            /* @__PURE__ */ jsx(IconButton, { variant: "secondary", className: "ob-cal__volta", icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t(mes ? "aui.cal.prevMonth" : "aui.cal.prevWeek"), onClick: () => passa(-1) }),
            /* @__PURE__ */ jsx(IconButton, { variant: "secondary", className: "ob-cal__segue", icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t(mes ? "aui.cal.nextMonth" : "aui.cal.nextWeek"), onClick: () => passa(1) }),
            action
          ] })
        ] }),
        /* @__PURE__ */ jsxs("time", { className: "ob-cal__data", dateTime: escolhido === null ? void 0 : paraTexto(dia), children: [
          /* @__PURE__ */ jsx("span", { className: "ob-cal__numero", "data-entra": mudou || void 0, children: data(dia).getUTCDate() }, "n" + dia),
          " ",
          /* @__PURE__ */ jsxs("span", { className: "ob-cal__nome", "data-entra": mudou || void 0, children: [
            /* @__PURE__ */ jsx("strong", { children: maiuscula(escreve(dia, { weekday: "long" }), loc) }),
            " ",
            /* @__PURE__ */ jsx("small", { children: mesPorExtenso })
          ] }, "d" + dia)
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ob-cal__sulco", role: "grid", "aria-label": mesPorExtenso, onKeyDown: aoTeclar, children: [
          /* @__PURE__ */ jsx("div", { className: "ob-cal__semana ob-cal__letras", role: "row", children: Array.from({ length: 7 }, (_, i) => /* @__PURE__ */ jsx("span", { role: "columnheader", "aria-label": escreve(inicio + i, { weekday: "long" }), children: escreve(inicio + i, { weekday: "narrow" }) }, i)) }),
          /* @__PURE__ */ jsxs("div", { className: "ob-cal__janela", role: "rowgroup", children: [
            /* @__PURE__ */ jsx("span", { className: "ob-cal__disco", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("div", { className: "ob-cal__dias", role: "presentation", "data-entra": rumo, children: Array.from({ length: semanas }, (_, s) => /* @__PURE__ */ jsx("div", { className: "ob-cal__semana", role: "row", "data-fora": !mes && s !== linha || void 0, children: Array.from({ length: 7 }, (_2, i) => {
              const n = inicio + s * 7 + i, quantos = porDia.get(paraTexto(n))?.length ?? 0, este = n === escolhido;
              return /* @__PURE__ */ jsx("div", { role: "gridcell", "aria-selected": este, children: /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  className: "ob-cal__botao",
                  tabIndex: este ? 0 : -1,
                  onClick: () => daGrade(n),
                  "data-escolhido": este || void 0,
                  "data-outro": n < primeiro || n > ultimo || void 0,
                  "aria-current": n === hoje ? "date" : void 0,
                  "aria-label": [escreve(n, { dateStyle: "full" }), quantos ? t("aui.cal.events", { count: quantos }) : ""].filter(Boolean).join(", "),
                  children: [
                    data(n).getUTCDate(),
                    quantos > 0 && /* @__PURE__ */ jsx("span", { className: "ob-cal__pontos", "aria-hidden": "true", children: Array.from({ length: Math.min(3, quantos) }, (_3, p) => /* @__PURE__ */ jsx("i", {}, p)) })
                  ]
                }
              ) }, i);
            }) }, s)) }, primeiro)
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ob-cal__pe", children: [
          /* @__PURE__ */ jsx("div", { className: "ob-cal__agenda", "aria-live": "polite", children: /* @__PURE__ */ jsxs("ul", { "data-entra": mudou || void 0, children: [
            aMostra.map((x, i) => /* @__PURE__ */ jsxs("li", { children: [
              x.time && /* @__PURE__ */ jsx("time", { children: x.time }),
              /* @__PURE__ */ jsx("b", { children: x.title }),
              x.place && /* @__PURE__ */ jsx("span", { children: x.place })
            ] }, x.id ?? i)),
            !doDia.length && /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("span", { children: t("aui.cal.empty") }) }),
            sobra > 0 && /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("span", { children: t("aui.cal.more", { count: sobra }) }) })
          ] }, dia) }),
          onAdd && /* @__PURE__ */ jsx(IconButton, { variant: "primary", className: "ob-cal__mais", icon: /* @__PURE__ */ jsx(Desenho, { nome: "plus" }), label: addLabel ?? t("aui.cal.add"), onClick: () => onAdd(paraTexto(dia)) })
        ] })
      ]
    }
  );
}
