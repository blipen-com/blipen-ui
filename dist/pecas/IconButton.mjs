"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { IconButton as AuiIconButton } from "../itens/icon-button.mjs";
import { asIcon } from "../interno/asIcon.mjs";
import { jsx } from "react/jsx-runtime";
function IconButton({ icon, ...rest }) {
  return /* @__PURE__ */ jsx(AuiIconButton, { icon: asIcon(icon), ...rest });
}
export { IconButton };
