"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Badge as AuiBadge } from "../itens/badge.mjs";
import { asIcon } from "../interno/asIcon.mjs";
import { jsx } from "react/jsx-runtime";
function Badge({ icon, ...rest }) {
  return /* @__PURE__ */ jsx(AuiBadge, { icon: asIcon(icon, 12), ...rest });
}
export { Badge };
