"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useId, useRef } from "react";
import { useCorre, useLinha } from "../interno/corre.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { ehNumero, numero } from "../interno/medida.mjs";
const ARCO = 240, RAIO = 96, FOLGA = 1.25;
const ponto = (graus, r) => {
  const a = graus * Math.PI / 180;
  return [120 + r * Math.sin(a), 120 - r * Math.cos(a)].map((n) => n.toFixed(2));
};
const SULCO = `M${ponto(-ARCO / 2, RAIO).join(" ")}A${RAIO} ${RAIO} 0 1 1 ${ponto(ARCO / 2, RAIO).join(" ")}`;
const LUZ = [["s", 3, "shade"], ["l", -3, "light"]];
const Afunda = ({ id }) => /* @__PURE__ */ jsxs("filter", { id, x: "-10%", y: "-10%", width: "120%", height: "120%", colorInterpolationFilters: "sRGB", children: [
  LUZ.map(([r, d, cor]) => [
    /* @__PURE__ */ jsx("feFlood", { style: { floodColor: `var(--color-relief-${cor})` }, result: r }, r),
    /* @__PURE__ */ jsx("feComposite", { in: r, in2: "SourceAlpha", operator: "out", result: r + 1 }, r + 1),
    /* @__PURE__ */ jsx("feGaussianBlur", { in: r + 1, stdDeviation: "3", result: r + 2 }, r + 2),
    /* @__PURE__ */ jsx("feOffset", { in: r + 2, dx: d, dy: d, result: r + 3 }, r + 3),
    /* @__PURE__ */ jsx("feComposite", { in: r + 3, in2: "SourceAlpha", operator: "in", result: r + 4 }, r + 4)
  ]),
  /* @__PURE__ */ jsxs("feMerge", { children: [
    /* @__PURE__ */ jsx("feMergeNode", { in: "SourceGraphic" }),
    /* @__PURE__ */ jsx("feMergeNode", { in: "s4" }),
    /* @__PURE__ */ jsx("feMergeNode", { in: "l4" })
  ] })
] });
export const porcento = (v, meta) => {
  const p = Number((v / meta * 100).toPrecision(12));
  return v < meta ? Math.min(99, Math.round(p)) : Math.floor(p);
};
export function GoalGauge({ value, goal, max, label, goalLabel, format = numero, className, ...rest }) {
  useLocale();
  const arco = useRef(null), id = "ob-meta" + useId().replace(/\W/g, "");
  const tem = ehNumero(value), meta = ehNumero(goal) && goal > 0 ? goal : null;
  const teto = Math.max(meta ?? 0, ehNumero(max) ? max : (meta ?? (tem ? Math.abs(value) : 0)) * FOLGA) || 1;
  const parte = tem ? Math.max(0, Math.min(1, value / teto)) : 0, mostra = useCorre(tem ? value : null);
  useLinha(arco, parte * ARCO / 360, (el) => ({ raio: el.clientWidth * 0.4, grosso: el.clientWidth * 0.021, centro: el.clientWidth / 2 }), { comeco: -ARCO / 2 });
  const daMeta = (v) => t("aui.goal.of", { percent: formatNumber(porcento(v, meta) / 100, { style: "percent", maximumFractionDigits: 0 }) });
  const falta = !tem || !meta ? null : value === meta ? t("aui.goal.met") : value < meta ? t("aui.goal.left", { count: meta - value, amount: format(meta - value) }) : t("aui.goal.over", { amount: format(value - meta) });
  const texto = tem ? String(format(value)) : "—", graus = -ARCO / 2 + ARCO * (meta ?? 0) / teto, [x, y] = ponto(graus, 115), lado = Math.sin(graus * Math.PI / 180);
  const [a, b] = ponto(graus, 85), [c, d] = ponto(graus, 107);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ...rest,
      className: ["ob-meta", className].filter(Boolean).join(" "),
      role: "meter",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": teto,
      "aria-valuenow": tem ? Math.max(0, Math.min(teto, value)) : 0,
      "aria-valuetext": tem ? [texto, meta && daMeta(value), falta].filter(Boolean).join(", ") : t("aui.noValue"),
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ob-meta__arco", style: { "--letras": texto.length }, children: [
          /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 240 196", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ jsx(Afunda, { id }),
            /* @__PURE__ */ jsx("path", { d: SULCO, filter: `url(#${id})` })
          ] }),
          /* @__PURE__ */ jsx("span", { ref: arco, className: "ob-meta__traco" }),
          meta && /* @__PURE__ */ jsx("svg", { viewBox: "0 0 240 196", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx("line", { x1: a, y1: b, x2: c, y2: d }) }),
          meta && /* @__PURE__ */ jsx("small", { className: "ob-meta__nome", "data-lado": lado > 0.35 ? "fim" : lado < -0.35 ? "comeco" : void 0, style: { left: x / 240 * 100 + "%", top: y / 196 * 100 + "%" }, children: goalLabel ?? t("aui.goal.name") }),
          /* @__PURE__ */ jsxs("span", { className: "ob-meta__meio", children: [
            /* @__PURE__ */ jsx("strong", { children: mostra === null || !tem ? texto : format(mostra) }),
            tem && meta && /* @__PURE__ */ jsx("span", { children: daMeta(mostra ?? value) })
          ] })
        ] }),
        falta && /* @__PURE__ */ jsx("p", { className: "ob-meta__falta", children: falta })
      ]
    }
  );
}
