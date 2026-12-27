"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Anel } from "../interno/Anel.mjs";
import { jsx } from "react/jsx-runtime";
function Spinner({ size = 18, label, className, ...rest }) {
  return /* @__PURE__ */ jsx("span", { ...rest, className: ["ob-giro", className].filter(Boolean).join(" "), ...label ? { role: "status", "aria-label": label } : { "aria-hidden": true }, children: /* @__PURE__ */ jsx(Anel, { destino: "espera", size, raio: size * 0.36, grosso: Math.max(2, size * 0.11) }, size) });
}
export { Spinner };
