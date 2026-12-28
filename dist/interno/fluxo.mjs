"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useRef } from "react";
import { IconButton } from "../itens/icon-button.mjs";
import { Rola, Sulco, classes, limita, useValor } from "../interno/gesto.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { numero } from "../interno/medida.mjs";
import { Desenho, frase } from "../interno/miudos.mjs";
export const tinha = (periods, opening) => {
  let s = opening;
  return periods.map((x) => {
    const de = x.opening ?? s;
    s = de + x.in - x.out;
    return de;
  });
};
function Saldo({ x, format }) {
  const s = x.in - x.out, nome = x.name ?? x.label, parte = x.in > 0 && formatNumber(Math.abs(s) / x.in, { style: "percent", maximumFractionDigits: 0 });
  return /* @__PURE__ */ jsxs("div", { className: "ob-saldo", children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-saldo__alto", "data-falta": s < 0 || void 0, children: [
      /* @__PURE__ */ jsx("small", { children: t(s < 0 ? "aui.flow.short" : s > 0 ? "aui.flow.left" : "aui.flow.even", { name: nome }) }),
      /* @__PURE__ */ jsx("strong", { children: /* @__PURE__ */ jsx(Rola, { v: s, chave: format(Math.abs(s)) }) }),
      /* @__PURE__ */ jsx("small", { className: "ob-num", children: parte && s !== 0 ? t(s < 0 ? "aui.flow.shortPart" : "aui.flow.leftPart", { percent: parte }) : " " })
    ] }),
    /* @__PURE__ */ jsx("dl", { children: [["in", x.in], ["out", x.out]].map(([k, v]) => /* @__PURE__ */ jsxs("div", { "data-lado": k, children: [
      /* @__PURE__ */ jsxs("dt", { children: [
        /* @__PURE__ */ jsx("i", { "aria-hidden": "true" }),
        t("aui.flow." + k)
      ] }),
      /* @__PURE__ */ jsx("dd", { children: /* @__PURE__ */ jsx(Rola, { v, chave: format(v) }) })
    ] }, k)) })
  ] });
}
function Colunas({ periods, i, escolhe, format, espelho }) {
  const eu = useRef(null), fim = periods.length - 1, topo = Math.max(1e-9, ...periods.flatMap((x) => [x.in, x.out]));
  const passa = (e) => {
    if (!e.buttons) return;
    const r = eu.current.getBoundingClientRect();
    escolhe(limita(Math.floor((e.clientX - r.left) / r.width * periods.length), 0, fim));
  };
  const tecla = (e) => {
    const k = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: fim }[e.key];
    if (k === void 0) return;
    e.preventDefault();
    const n = limita(k, 0, fim);
    escolhe(n);
    eu.current.querySelectorAll("button")[n].focus({ preventScroll: true });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Saldo, { x: periods[i], format }),
    /* @__PURE__ */ jsxs("div", { className: "ob-balanco__colunas", "data-espelho": espelho || void 0, ref: eu, role: "group", "aria-label": t("aui.flow.periods"), style: { "--quantos": periods.length }, onPointerMove: passa, onKeyDown: tecla, children: [
      /* @__PURE__ */ jsx(Sulco, {}),
      periods.map((x, k) => {
        const s = x.in - x.out, nome = x.name ?? x.label;
        return /* @__PURE__ */ jsxs("button", { type: "button", "data-uso": k === i || void 0, "aria-pressed": k === i, tabIndex: k === i ? 0 : -1, "aria-label": `${nome}: ${t("aui.flow.in")} ${format(x.in)}, ${t("aui.flow.out")} ${format(x.out)}. ${t(s < 0 ? "aui.flow.short" : s > 0 ? "aui.flow.left" : "aui.flow.even", { name: nome })}${s ? ": " + format(Math.abs(s)) : ""}`, onClick: () => escolhe(k), children: [
          /* @__PURE__ */ jsxs("span", { className: "ob-balanco__par", children: [
            /* @__PURE__ */ jsx("i", { "data-lado": "in", style: { "--v": x.in / topo } }),
            /* @__PURE__ */ jsx("i", { "data-lado": "out", style: { "--v": x.out / topo } }),
            espelho && /* @__PURE__ */ jsx("em", { style: { "--s": s / topo } })
          ] }),
          /* @__PURE__ */ jsx("small", { children: x.label })
        ] }, x.id ?? x.label);
      })
    ] }),
    espelho && /* @__PURE__ */ jsxs("p", { className: "ob-balanco__chave", children: [
      /* @__PURE__ */ jsx("em", { "aria-hidden": "true" }),
      t("aui.flow.balance")
    ] })
  ] });
}
function Ponte({ periods, i, escolhe, format, curto, opening }) {
  const x = periods[i], fim = periods.length - 1, de = tinha(periods, opening)[i], alto = de + x.in, ficou = alto - x.out, nome = x.name ?? x.label;
  const chao = Math.min(0, de, ficou), teto = Math.max(alto, de, 0), p = (n) => (n - chao) / (teto - chao || 1) * 100;
  const barras = [["had", 0, de, de], ["in", de, alto, alto], ["out", alto, ficou, ficou], ["has", 0, ficou, null]], valor = { had: de, in: x.in, out: x.out, has: ficou }, sinal = { in: "+", out: "−" };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-balanco__mes", children: [
      /* @__PURE__ */ jsx(IconButton, { icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t("aui.flow.prev"), disabled: !i, onClick: () => escolhe(i - 1) }),
      /* @__PURE__ */ jsx("b", { "aria-live": "polite", children: nome }),
      /* @__PURE__ */ jsx(IconButton, { className: "ob-fotos__adiante", icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t("aui.flow.next"), disabled: i === fim, onClick: () => escolhe(i + 1) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "ob-ponte", role: "img", "aria-label": `${nome}: ${barras.map(([k]) => `${t("aui.flow." + k)} ${format(valor[k])}`).join(", ")}`, children: barras.map(([k, a, b, liga]) => {
      const y = p(Math.min(a, b)), h = p(Math.max(a, b)) - y;
      return /* @__PURE__ */ jsxs("div", { "data-lado": k, children: [
        /* @__PURE__ */ jsxs("span", { className: "ob-ponte__area", children: [
          /* @__PURE__ */ jsxs("b", { className: "ob-num", style: { bottom: `calc(${y + h}% + 7px)` }, children: [
            sinal[k],
            curto(valor[k])
          ] }),
          /* @__PURE__ */ jsx("i", { style: { bottom: y + "%", height: h + "%" } }),
          liga !== null && /* @__PURE__ */ jsx("u", { style: { bottom: p(liga) + "%" } })
        ] }),
        /* @__PURE__ */ jsx("small", { children: t("aui.flow." + k) })
      ] }, k);
    }) }),
    /* @__PURE__ */ jsx("p", { className: "ob-parte__diz", role: "status", children: ficou === de ? t("aui.flow.same") : frase(ficou > de ? "aui.flow.more" : "aui.flow.less", { amount: /* @__PURE__ */ jsx("b", { children: format(Math.abs(ficou - de)) }) }) })
  ] });
}
export function FlowChart({ periods, variant = "pairs", value, defaultValue, onChange, opening = 0, label, format = numero, formatShort, className, ...rest }) {
  useLocale();
  const id = (x) => x.id ?? x.label, [v, setV] = useValor(value, defaultValue, onChange), qual = periods.findIndex((x) => id(x) === v), i = qual < 0 ? periods.length - 1 : qual, comum = { periods, i, format, escolhe: (k) => setV(id(periods[k])) };
  return /* @__PURE__ */ jsx("div", { ...rest, role: "group", "aria-label": label, className: classes("ob-balanco", className), children: !periods.length ? /* @__PURE__ */ jsx("p", { className: "ob-parte__diz", children: t("aui.trend.empty") }) : variant === "bridge" ? /* @__PURE__ */ jsx(Ponte, { ...comum, curto: formatShort ?? format, opening }) : /* @__PURE__ */ jsx(Colunas, { ...comum, espelho: variant === "mirror" }) });
}
