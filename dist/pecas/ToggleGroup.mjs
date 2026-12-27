"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { ToggleGroup as AuiToggleGroup } from "../itens/toggle-group.mjs";
import { jsx } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from "react";
function ToggleGroup(props) {
  const ref = useRef(null);
  const desliza = props.type === "single" && props.variant === "tray";
  useLayoutEffect(() => {
    const grupo = ref.current?.querySelector(".ui-tglc");
    if (!desliza || !grupo) return;
    const peca = document.createElement("span");
    peca.className = "ob-peca";
    peca.setAttribute("aria-hidden", "true");
    let antes = null;
    const poe = () => {
      const item = grupo.querySelector('.ui-tglc__item[aria-pressed="true"]');
      if (!item) {
        peca.dataset.fora = "";
        antes = null;
        return;
      }
      const de = item.offsetLeft, ate = grupo.clientWidth - de - item.offsetWidth;
      peca.dataset.lado = antes === null ? "" : de > antes ? "direita" : de < antes ? "esquerda" : peca.dataset.lado;
      peca.style.left = de + "px";
      peca.style.right = ate + "px";
      delete peca.dataset.fora;
      antes = de;
    };
    grupo.dataset.desliza = "";
    grupo.append(peca);
    poe();
    const muda = new MutationObserver(poe), mede = new ResizeObserver(poe);
    muda.observe(grupo, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-pressed"] });
    mede.observe(grupo);
    return () => {
      muda.disconnect();
      mede.disconnect();
      peca.remove();
      delete grupo.dataset.desliza;
    };
  }, [desliza]);
  return /* @__PURE__ */ jsx("span", { ref, style: { display: "contents" }, children: /* @__PURE__ */ jsx(AuiToggleGroup, { ...props }) });
}
export { ToggleGroup };
