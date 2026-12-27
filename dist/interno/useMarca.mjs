"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { MARCA } from "../interno/MARCA.mjs";
import { semMovimento } from "../interno/semMovimento.mjs";
import { ultimaMarca } from "../interno/ultimaMarca.mjs";
import { useLayoutEffect } from "react";
function useMarca(ref, atual, grupo) {
  useLayoutEffect(() => {
    const marca = ref.current;
    const dono = marca?.closest(grupo);
    if (!atual || !dono) return;
    const antes = ultimaMarca.get(dono);
    ultimaMarca.set(dono, marca);
    if (!antes || antes === marca || !antes.isConnected || semMovimento() || !marca.animate) return;
    const de = antes.getBoundingClientRect();
    antes.getAnimations?.().forEach((a) => a.cancel());
    const para = marca.getBoundingClientRect();
    if (!de.width || !para.width) return;
    const escala = para.width / marca.offsetWidth || 1;
    const x = (de.left - para.left) / escala, y = (de.top - para.top) / escala;
    marca.animate([{ transform: `translate(${x}px, ${y}px)`, width: de.width / escala + "px" }, { transform: "none", width: marca.offsetWidth + "px" }], MARCA);
  }, [atual]);
}
export { useMarca };
