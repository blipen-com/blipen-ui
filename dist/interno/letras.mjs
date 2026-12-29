"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from "react";
import { classes } from "../interno/gesto.mjs";
import { junta } from "../interno/miudos.mjs";
const LETRA = 0.46;
export function ReliefText({ maxSize = 292, className, style, children, ref, ...rest }) {
  const letras = useRef(null), texto = [children].flat().join(""), [larga, setLarga] = useState(null);
  useLayoutEffect(() => {
    let vale = true;
    const mede = () => {
      const n = letras.current, em = n && n.offsetWidth / parseFloat(getComputedStyle(n).fontSize);
      if (vale && em > 0) setLarga(Math.ceil(em * 100) / 100);
    };
    mede();
    document.fonts?.ready.then(mede);
    return () => {
      vale = false;
    };
  }, [texto]);
  return /* @__PURE__ */ jsx("div", { ...rest, ref: junta(ref), className: classes("ob-letras", className), "aria-hidden": "true", style: { ...style, "--maior": maxSize + "px", "--larga": larga ?? Math.max(1, Math.round(texto.length * LETRA * 100) / 100) }, children: /* @__PURE__ */ jsx("span", { ref: letras, children: texto }) });
}
