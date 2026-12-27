"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { CampoTexto } from "../interno/CampoTexto.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx } from "react/jsx-runtime";
function TextField({ prefixIcon, suffixIcon, prefix, suffix, ...rest }) {
  return /* @__PURE__ */ jsx(CampoTexto, { prefix: prefixIcon ? /* @__PURE__ */ jsx(Icon, { name: prefixIcon }) : prefix, suffix: suffixIcon ? /* @__PURE__ */ jsx(Icon, { name: suffixIcon }) : suffix, ...rest });
}
export { TextField };
