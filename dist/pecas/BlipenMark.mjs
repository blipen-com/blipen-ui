"use client";
/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
function BlipenMark({ size = 16, ...rest }) {
  return /* @__PURE__ */ jsxs("svg", { viewBox: "8 6 31.5 36", width: size * 31.5 / 36, height: size, fill: "currentColor", role: "img", "aria-label": "Blipen", style: { display: "block", flex: "none" }, ...rest, children: [
    /* @__PURE__ */ jsx("rect", { x: "8", y: "6", width: "12", height: "36", rx: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z", opacity: ".42" }),
    /* @__PURE__ */ jsx("path", { d: "M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z" })
  ] });
}
export { BlipenMark };
