"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { EmptyState as AuiEmptyState } from "../itens/empty-state.mjs";
import { asIcon } from "../interno/asIcon.mjs";
import { jsx } from "react/jsx-runtime";
function EmptyState({ icon, ...rest }) {
  return /* @__PURE__ */ jsx(AuiEmptyState, { icon: icon === void 0 ? void 0 : asIcon(icon, 20), ...rest });
}
export { EmptyState };
