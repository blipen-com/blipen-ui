"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { DESVIO, ICONS } from "../interno/icones.mjs";
import { jsx } from "react/jsx-runtime";
function Icon({ name, size = 16, ...rest }) {
  const glyph = ICONS[name];
  if (!glyph) return null;
  const [x, y] = DESVIO[name] ?? [0, 0];
  return /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: `${x} ${y} 24 24`, fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", ...rest, children: glyph() }, name);
}
export { Icon };
