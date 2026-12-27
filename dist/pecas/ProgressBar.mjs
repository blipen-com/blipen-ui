"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { formatNumber, useLocale } from "../interno/idiomas.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { reta } from "../interno/reta.mjs";
import { traco } from "../interno/traco.mjs";
import { useId, useRef } from "react";
import { useTraco } from "../interno/useTraco.mjs";
function ProgressBar({ value, max = 100, label, valueText, showValue = true, hint, className, "aria-label": nome, ...rest }) {
  useLocale();
  const ref = useRef(null), id = useId();
  const teto = Number(max) > 0 ? Number(max) : 100;
  const espera = value == null || value === "" || Number.isNaN(Number(value));
  const parte = espera ? 0 : Math.max(0, Math.min(1, Number(value) / teto));
  const diz = valueText ?? formatNumber(parte, { style: "percent", maximumFractionDigits: 0 });
  useTraco(ref, espera ? "nada" : parte, (el) => traco([el], () => reta(el)));
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ob-barra", className].filter(Boolean).join(" "), "data-espera": espera || void 0, children: [
    label != null && /* @__PURE__ */ jsxs("div", { className: "ob-barra__topo", children: [
      /* @__PURE__ */ jsx("span", { id, children: label }),
      showValue && !espera && /* @__PURE__ */ jsx("span", { className: "ob-barra__valor", "aria-hidden": "true", children: diz })
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref,
        className: "ob-barra__trilho",
        role: "progressbar",
        "aria-label": label == null ? nome : void 0,
        "aria-labelledby": label != null ? id : void 0,
        "aria-valuemin": 0,
        "aria-valuemax": teto,
        "aria-valuenow": espera ? void 0 : Math.max(0, Math.min(teto, Number(value))),
        "aria-valuetext": espera ? void 0 : String(diz),
        "aria-describedby": hint != null ? id + "-dica" : void 0
      }
    ),
    hint != null && /* @__PURE__ */ jsx("p", { id: id + "-dica", className: "ob-barra__dica", children: hint })
  ] });
}
export { ProgressBar };
