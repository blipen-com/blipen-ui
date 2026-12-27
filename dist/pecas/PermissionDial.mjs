"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Anel } from "../interno/Anel.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { useMudou } from "../interno/useMudou.mjs";
function PermissionDial({ icon = "bell", on = false, count, done = false, className, ...rest }) {
  const mudou = useMudou(on);
  return /* @__PURE__ */ jsxs("span", { ...rest, className: ["ob-dial ob-sinal", className].filter(Boolean).join(" "), "data-state": done ? "done" : "idle", "data-icone": icon, "data-on": on || void 0, "data-acorda": on && mudou || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx(Anel, { destino: done ? "cheio" : "nada", size: 184, raio: 80, grosso: 4.6, classe: "ob-anel--dial" }),
    /* @__PURE__ */ jsxs("span", { className: "ob-dial__knob", children: [
      /* @__PURE__ */ jsx("span", { className: "ob-sinal__luz" }),
      /* @__PURE__ */ jsx("span", { className: "ob-dial__icone", children: /* @__PURE__ */ jsx(Icon, { name: icon, size: 44 }) }),
      /* @__PURE__ */ jsx("span", { className: "ob-dial__certo", children: /* @__PURE__ */ jsx(Icon, { name: "check", size: 44 }) }),
      icon === "pin" && /* @__PURE__ */ jsx("span", { className: "ob-sinal__onda" }),
      count != null && /* @__PURE__ */ jsx("span", { className: "ob-sinal__conta", children: count })
    ] })
  ] });
}
export { PermissionDial };
