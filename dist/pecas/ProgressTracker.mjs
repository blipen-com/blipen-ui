"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { ProgressTracker as AuiProgressTracker } from "../itens/progress-tracker.mjs";
import { jsx } from "react/jsx-runtime";
import { reta } from "../interno/reta.mjs";
import { traco } from "../interno/traco.mjs";
import { useLayoutEffect, useRef } from "react";
function ProgressTracker(props) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const barra = ref.current.querySelector(".ui-progressc__bar");
    const m = traco([barra], () => reta(barra));
    const vai = () => m.vai(Number(barra.getAttribute("aria-valuenow")) / (Number(barra.getAttribute("aria-valuemax")) || 1));
    vai();
    const mo = new MutationObserver(vai), ro = new ResizeObserver(() => m.desenha());
    mo.observe(barra, { attributes: true, attributeFilter: ["aria-valuenow", "aria-valuemax"] });
    ro.observe(barra);
    return () => {
      mo.disconnect();
      ro.disconnect();
      m.fim();
    };
  }, []);
  return /* @__PURE__ */ jsx("div", { ref, className: "ob-etapas", children: /* @__PURE__ */ jsx(AuiProgressTracker, { ...props }) });
}
export { ProgressTracker };
