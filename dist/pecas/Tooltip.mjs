"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Tooltip as AuiTooltip } from "../itens/tooltip.mjs";
import { Children, isValidElement } from "react";
import { jsx } from "react/jsx-runtime";
function Tooltip({ children, ...rest }) {
  const filho = isValidElement(children) ? children : Children.toArray(children)[0] ?? children;
  const solto = isValidElement(filho) && typeof filho.type !== "string";
  return /* @__PURE__ */ jsx(AuiTooltip, { ...rest, children: solto ? /* @__PURE__ */ jsx("span", { className: "ob-dica", children: filho }) : filho });
}
export { Tooltip };
