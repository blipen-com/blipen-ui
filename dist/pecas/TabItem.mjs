"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Badge as AuiBadge } from "../itens/badge.mjs";
import { Desenho } from "../interno/miudos.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { useMarca } from "../interno/useMarca.mjs";
import { useRef } from "react";
function TabItem({ icon, label, current = false, badge, onClick, ...rest }) {
  const marca = useRef(null);
  useMarca(marca, current, ".ob-tabbar, nav");
  return /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-tab", "aria-current": current ? "page" : void 0, onClick, ...rest, children: [
    /* @__PURE__ */ jsx("span", { ref: marca, className: "ob-marca", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs("span", { className: "ob-tab__icon", children: [
      typeof icon === "string" ? /* @__PURE__ */ jsx(Icon, { name: icon, size: 20 }) : /* @__PURE__ */ jsx(Desenho, { nome: icon, size: 20 }),
      badge != null && badge !== "" && /* @__PURE__ */ jsx("span", { className: "ob-tab__badge", children: /* @__PURE__ */ jsx(AuiBadge, { tone: "warning", count: Number(badge) }) })
    ] }),
    /* @__PURE__ */ jsx("span", { className: "ob-tab__label", children: label })
  ] });
}
export { TabItem };
