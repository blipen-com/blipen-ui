"use client";
/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { SOMBRAS } from "../interno/SOMBRAS.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
function BlipenUiMark({ size = 16, ...rest }) {
  const [caixa, tinta, arco] = SOMBRAS[size > 24 ? 0 : 1];
  return /* @__PURE__ */ jsxs("svg", { viewBox: caixa, width: size * 31.5 / 36, height: size, fill: "currentColor", role: "img", "aria-label": "Blipen UI", ...rest, style: { display: "block", flex: "none", ...rest.style }, children: [
    /* @__PURE__ */ jsx("path", { d: tinta }),
    /* @__PURE__ */ jsx("path", { d: arco, style: { fill: "var(--color-primary)" } })
  ] });
}
export { BlipenUiMark };
