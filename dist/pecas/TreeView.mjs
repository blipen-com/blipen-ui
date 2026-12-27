"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { TreeView as AuiTreeView } from "../itens/tree-view.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from "react";
function TreeView(props) {
  const caixa = useRef(null), marca = useRef(null);
  useLayoutEffect(() => {
    const el = caixa.current, m = marca.current;
    let linha = null, topo = null;
    const acerta = () => {
      const nova = el.querySelector('[aria-selected="true"] > .ui-tvc__row');
      const visivel = nova && nova.offsetHeight > 0 && !nova.closest(".ui-tvc__fold:not([data-open])");
      m.dataset.visivel = visivel ? "sim" : "nao";
      if (!visivel) {
        linha = null;
        return;
      }
      const escala = el.getBoundingClientRect().width / el.offsetWidth || 1;
      const y = Math.round((nova.getBoundingClientRect().top - el.getBoundingClientRect().top) / escala);
      if (nova === linha && y === topo) return;
      const desliza = linha && nova !== linha;
      m.style.transitionProperty = desliza ? "" : "opacity";
      m.style.height = nova.offsetHeight + "px";
      m.style.transform = `translateY(${y}px)`;
      linha = nova;
      topo = y;
    };
    acerta();
    const mo = new MutationObserver(acerta);
    mo.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected", "data-open"] });
    const ro = new ResizeObserver(acerta);
    ro.observe(el);
    return () => {
      mo.disconnect();
      ro.disconnect();
    };
  }, []);
  return /* @__PURE__ */ jsxs("div", { ref: caixa, className: "ob-arvore", children: [
    /* @__PURE__ */ jsx("span", { ref: marca, className: "ob-arvore__marca", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx(AuiTreeView, { ...props })
  ] });
}
export { TreeView };
