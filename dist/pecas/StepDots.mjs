"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { jsx } from "react/jsx-runtime";
import { t, useLocale } from "../interno/idiomas.mjs";
function StepDots({ step = 1, total, className, ...rest }) {
  useLocale();
  return /* @__PURE__ */ jsx("span", { role: "img", "aria-label": t("aui.step", { step, total }), ...rest, className: ["ob-pontos", className].filter(Boolean).join(" "), children: Array.from({ length: total }, (_, i) => /* @__PURE__ */ jsx("i", { "data-atual": i + 1 === step || void 0 }, i)) });
}
export { StepDots };
