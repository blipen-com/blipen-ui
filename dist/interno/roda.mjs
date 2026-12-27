"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useRef, useState } from "react";
import { ARCO, COMECO, junta, useGiro } from "../interno/giro.mjs";
import { useLocale } from "../interno/idiomas.mjs";
const RISCOS = 51;
const ESFRIA = 75;
const riscos = Array.from({ length: RISCOS }, (_, i) => {
  const a = COMECO + i * ARCO / (RISCOS - 1), r = a * Math.PI / 180;
  return { "--a": +a.toFixed(2) + "deg", "--lx": +(Math.cos(r) + Math.sin(r)).toFixed(3), "--ly": +(Math.cos(r) - Math.sin(r)).toFixed(3) };
});
const serrilha = (() => {
  const n = 48, ponto = (r, k) => {
    const a = k * 2 * Math.PI / n;
    return (100 + r * Math.sin(a)).toFixed(2) + " " + (100 - r * Math.cos(a)).toFixed(2);
  };
  return "M" + ponto(91, 0) + Array.from({ length: n }, (_, k) => "Q" + ponto(107, k + 0.5) + " " + ponto(91, k + 1)).join("") + "Z";
})();
export function ScrollSelect({
  value,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  format,
  size = "md",
  disabled = false,
  name,
  id,
  className,
  style,
  ref,
  ...resto
}) {
  useLocale();
  const g = useGiro({ value, defaultValue, onChange, min, max, step, format, salta: 0.78 }), { inicio, disco, pontas, atual } = g;
  const marcado = Math.round(inicio.pos * (RISCOS - 1)), numero = useRef(null);
  const [m] = useState(() => ({ indice: marcado, calor: Array.from({ length: RISCOS }, (_, i) => +(i === marcado)) }));
  g.desenha = (ms) => {
    const barras = disco.current?.querySelectorAll(".ob-roda__risco");
    if (!barras) return false;
    const antes = m.indice, agora = m.indice = Math.round(g.pos * (RISCOS - 1));
    for (let i = 0; i < RISCOS; i++) {
      const passou = i >= Math.min(antes, agora) && i <= Math.max(antes, agora) && antes !== agora;
      let c = i === agora || passou && ms !== Infinity ? 1 : m.calor[i] * Math.exp(-ms / ESFRIA);
      if (c < 0.02) c = 0;
      if (c !== m.calor[i]) barras[i].lastChild.style.opacity = +(m.calor[i] = c).toFixed(3);
      if (passou) barras[i].toggleAttribute("data-cheio", i < agora);
    }
    disco.current.style.setProperty("--giro", (COMECO + g.pos * ARCO).toFixed(2) + "deg");
    const texto = g.textoEm(g.pos);
    if (numero.current.textContent !== texto) numero.current.textContent = texto;
    return m.calor.some((c, i) => c !== +(i === agora));
  };
  const letras = Math.max(...pontas.map((p) => p.length));
  return /* @__PURE__ */ jsxs("div", { className: ["ob-roda", className].filter(Boolean).join(" "), "data-size": size, style, children: [
    /* @__PURE__ */ jsx(
      "input",
      {
        ...resto,
        ...g.noCampo,
        ref: junta(g.campo, ref),
        className: "ob-roda__campo",
        id,
        name,
        disabled,
        "aria-label": resto["aria-label"] ?? (resto["aria-labelledby"] ? void 0 : label),
        "aria-valuetext": g.escreve(atual)
      }
    ),
    /* @__PURE__ */ jsxs("div", { ...g.noDisco, className: "ob-roda__disco", children: [
      riscos.map((r, i) => /* @__PURE__ */ jsx("i", { className: "ob-roda__risco", style: r, "data-cheio": i < marcado ? "" : void 0, children: /* @__PURE__ */ jsx("b", { style: { opacity: i === marcado ? 1 : 0 } }) }, i)),
      /* @__PURE__ */ jsx("span", { className: "ob-roda__sulco" }),
      /* @__PURE__ */ jsx("span", { className: "ob-roda__borda", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 200 200", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: serrilha }) }) }),
      /* @__PURE__ */ jsx("span", { className: "ob-roda__aro" }),
      /* @__PURE__ */ jsx("i", { className: "ob-roda__marca" }),
      /* @__PURE__ */ jsxs("span", { className: "ob-roda__poco", children: [
        /* @__PURE__ */ jsx("strong", { ref: numero, "data-letras": letras > 7 ? "muitas" : letras > 5 ? "seis" : letras > 3 ? "quatro" : void 0, children: inicio.texto }),
        label != null && /* @__PURE__ */ jsx("small", { children: label })
      ] }),
      /* @__PURE__ */ jsx("span", { className: "ob-roda__ponta", children: pontas[0] }),
      /* @__PURE__ */ jsx("span", { className: "ob-roda__ponta", children: pontas[1] })
    ] })
  ] });
}
