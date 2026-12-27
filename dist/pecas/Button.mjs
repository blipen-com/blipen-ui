"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Button as AuiButton } from "../itens/button.mjs";
import { Spinner } from "../pecas/Spinner.mjs";
import { asIcon } from "../interno/asIcon.mjs";
import { jsx } from "react/jsx-runtime";
import { segura } from "../interno/segura.mjs";
function Button({ icon, iconRight, loading, onClick, ...rest }) {
  const ocupado = loading ? { "data-loading": true, "aria-busy": true, "aria-disabled": true } : null;
  return /* @__PURE__ */ jsx(AuiButton, { icon: loading && icon ? /* @__PURE__ */ jsx(Spinner, { size: 18 }) : asIcon(icon), iconRight: asIcon(iconRight), onClick: loading ? segura : onClick, ...rest, ...ocupado });
}
export { Button };
