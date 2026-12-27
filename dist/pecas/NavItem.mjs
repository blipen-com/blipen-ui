"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { useMarca } from "../interno/useMarca.mjs";
import { useRef } from "react";
function NavItem({ icon, label, count, current = false, href = "#", children, ...rest }) {
  const marca = useRef(null);
  useMarca(marca, current, "nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card");
  return /* @__PURE__ */ jsxs("a", { className: "ob-nav", href, "aria-current": current ? "page" : void 0, ...rest, children: [
    /* @__PURE__ */ jsx("span", { ref: marca, className: "ob-marca", "aria-hidden": "true" }),
    icon && /* @__PURE__ */ jsx(Icon, { name: icon }),
    /* @__PURE__ */ jsx("span", { className: "ob-nav__label", children: label ?? children }),
    count != null && /* @__PURE__ */ jsx("span", { className: "ob-nav__count", children: count })
  ] });
}
export { NavItem };
