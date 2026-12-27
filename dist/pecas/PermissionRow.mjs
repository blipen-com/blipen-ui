"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { Switch } from "../itens/switch.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { t, useLocale } from "../interno/idiomas.mjs";
import { useMudou } from "../interno/useMudou.mjs";
function PermissionRow({ icon, label, allowed = false, busy = false, disabled, allowedText, notAllowedText, onChange, className, ...rest }) {
  useLocale();
  const texto = busy ? t("aui.perm.waiting") : allowed ? allowedText ?? t("aui.perm.allowed") : notAllowedText ?? t("aui.perm.notAllowed");
  const mudou = useMudou(texto);
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ob-permissao", className].filter(Boolean).join(" "), "data-allowed": allowed || void 0, "data-disabled": disabled || void 0, children: [
    icon && /* @__PURE__ */ jsx(Icon, { name: icon, size: 18 }),
    /* @__PURE__ */ jsx(Switch, { placement: "end", label, description: /* @__PURE__ */ jsx("span", { className: "ob-permissao__estado", "data-entra": mudou || void 0, children: texto }, texto), checked: allowed, disabled, "aria-busy": busy || void 0, onChange: (e) => !busy && onChange?.(e.target.checked) })
  ] });
}
export { PermissionRow };
