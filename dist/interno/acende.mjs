"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { classes, limita } from "../interno/gesto.mjs";
import { junta } from "../interno/miudos.mjs";
const COMECA = 0.86, TERMINA = 0.36;
const quemRola = (el) => {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
};
export function quanto(alto, janela, resta) {
  const de = janela * COMECA, ate = Math.max(janela * TERMINA, alto - resta);
  return ate >= de ? 1 : limita((de - alto) / (de - ate), 0, 1);
}
export function LitText({ as: E = "p", progress, className, children, ref, ...rest }) {
  const eu = useRef(null), palavras = [children].flat().join("").split(/\s+/).filter(Boolean), total = palavras.length, [rolou, setRolou] = useState(0), solta = progress === void 0;
  useEffect(() => {
    if (!solta) return;
    const el = eu.current, area = quemRola(el), pagina = document.scrollingElement;
    const le = () => {
      const r = el.getBoundingClientRect(), a = area ?? pagina, janela = area ? area.clientHeight : innerHeight;
      setRolou(Math.round(quanto(r.top - (area ? area.getBoundingClientRect().top : 0), janela, a.scrollHeight - janela - a.scrollTop) * total));
    };
    const ro = new ResizeObserver(le), alvo = area ?? window;
    ro.observe(el);
    if (!area) ro.observe(document.body);
    alvo.addEventListener("scroll", le, { passive: true });
    addEventListener("resize", le);
    return () => {
      ro.disconnect();
      alvo.removeEventListener("scroll", le);
      removeEventListener("resize", le);
    };
  }, [solta, total]);
  const acesas = solta ? rolou : Math.round(limita(progress, 0, 1) * total);
  return /* @__PURE__ */ jsx(E, { ...rest, ref: junta(eu, ref), className: classes("ob-acende", className), children: palavras.map((p, i) => /* @__PURE__ */ jsx("span", { "data-on": i < acesas ? "" : void 0, children: p + (i < total - 1 ? " " : "") }, i)) });
}
