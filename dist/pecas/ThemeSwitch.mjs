"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx } from "react/jsx-runtime";
import { trocaTema } from "../interno/movimento.mjs";
function ThemeSwitch({ theme = "light", label, onChange, egg }) {
  const dark = Boolean(egg) || theme === "dark";
  return /* @__PURE__ */ jsx("button", { type: "button", className: "ob-theme", role: "switch", "aria-checked": dark, "aria-label": label, onClick: (e) => onChange && trocaTema(() => onChange(dark ? "light" : "dark"), e.currentTarget), children: /* @__PURE__ */ jsx("span", { children: egg ? /* @__PURE__ */ jsx(Icon, { name: egg, size: 14, strokeWidth: "2.2" }) : /* @__PURE__ */ jsx(Icon, { name: dark ? "moon" : "sun", size: 14, strokeWidth: "2.2" }) }) });
}
export { ThemeSwitch };
