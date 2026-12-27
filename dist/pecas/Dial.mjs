"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Anel } from "../interno/Anel.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
function Dial({ value, max = 100, caption, state = "idle", icon = "fingerprint", label, onClick }) {
  const gauge = value != null;
  const destino = gauge ? Math.min(1, Math.max(0, Number(value) / Number(max) || 0)) : state === "done" ? "cheio" : state === "reading" ? "espera" : "repouso";
  const anel = /* @__PURE__ */ jsx(Anel, { destino, size: 184, raio: 80, grosso: 4.6, classe: "ob-anel--dial" });
  if (gauge)
    return /* @__PURE__ */ jsxs("div", { className: "ob-dial ob-dial--gauge", role: "img", "aria-label": label ?? value + " / " + max, children: [
      anel,
      /* @__PURE__ */ jsxs("span", { className: "ob-dial__knob", children: [
        /* @__PURE__ */ jsx("strong", { children: value }, value),
        caption ? /* @__PURE__ */ jsx("small", { children: caption }) : null
      ] })
    ] });
  return /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-dial", "data-state": state, "aria-label": label, "aria-busy": state === "reading" || void 0, onClick, children: [
    anel,
    /* @__PURE__ */ jsxs("span", { className: "ob-dial__knob", children: [
      /* @__PURE__ */ jsx("span", { className: "ob-dial__icone", children: /* @__PURE__ */ jsx(Icon, { name: icon, size: 44 }) }),
      /* @__PURE__ */ jsx("span", { className: "ob-dial__certo", children: /* @__PURE__ */ jsx(Icon, { name: "check", size: 44 }) })
    ] })
  ] });
}
export { Dial };
