"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { Desenho } from "../interno/miudos.mjs";
const ICONE = { success: "check", warning: "alert", danger: "alert" };
const PAPEL = { polite: "status", assertive: "alert" };
export function Notice({ tone = "neutral", icon = ICONE[tone], action, note, live = tone === "danger" ? "assertive" : tone === "success" ? "polite" : "off", className, children, ...rest }) {
  return /* @__PURE__ */ jsxs("div", { ...rest, "data-tone": tone, className: ["ob-notice", className].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ jsx(Desenho, { nome: icon }),
    /* @__PURE__ */ jsxs("div", { className: "ob-notice__corpo", children: [
      /* @__PURE__ */ jsx("p", { role: PAPEL[live], children }),
      action && /* @__PURE__ */ jsx("div", { className: "ob-notice__acao", children: action }),
      note && /* @__PURE__ */ jsx("small", { children: note })
    ] })
  ] });
}
