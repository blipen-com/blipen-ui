"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useId, useLayoutEffect, useRef } from "react";
import { ARCO, COMECO, junta, useGiro } from "../interno/giro.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { DESVIO, ICONS } from "../interno/icones.mjs";
import { useEntraEmFoco } from "../interno/movimento.mjs";
import { traco } from "../interno/traco.mjs";
const RISCOS = 61, VAO = ARCO / (RISCOS - 1);
const LADO = { md: 280, sm: 208 };
const JUNTO = 90;
const riscos = Array.from({ length: RISCOS }, (_, i) => {
  const a = (COMECO + i * VAO) * Math.PI / 180, ponto = (r) => (100 + r * Math.sin(a)).toFixed(2) + " " + (100 - r * Math.cos(a)).toFixed(2);
  return "M" + ponto(92) + "L" + ponto(98);
}).join("");
const Riscos = (p) => /* @__PURE__ */ jsx("svg", { ...p, viewBox: "0 0 200 200", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: riscos }) });
const Icone = ({ nome, size = 14 }) => /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: (DESVIO[nome] ?? [0, 0]).join(" ") + " 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: ICONS[nome]?.() });
const tamanho = (n) => n > 7 ? "muitas" : n > 5 ? "seis" : n > 3 ? "quatro" : void 0;
export function ArcSlider({
  value,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  icon,
  detail,
  unit,
  format,
  off = false,
  offText,
  size = "md",
  disabled = false,
  id,
  name,
  className,
  style,
  ref,
  ...resto
}) {
  useLocale();
  const g = useGiro({ value, defaultValue, onChange, min, max, step, format, salta: 0.6, folga: 8, recolhido: off }), { inicio, disco, pontas, atual } = g;
  const sulco = useRef(null), arco = useRef(null), numero = useRef(null), rolou = useRef(-Infinity), ultima = useRef(inicio.pos), proprio = useId();
  const nome = useEntraEmFoco(label, icon), nota = useEntraEmFoco(detail);
  const desligado = offText ?? t("aui.arc.off"), letras = Math.max(...pontas.map((p) => p.length));
  const escreve = (texto, sobe, ms) => {
    const no = numero.current, antes = no.textContent, agora = performance.now();
    if (antes === texto) return;
    no.textContent = texto;
    if (ms === Infinity || agora - rolou.current < JUNTO || typeof no.animate !== "function") return;
    rolou.current = agora;
    for (const x of no.parentNode.querySelectorAll("[data-copia]")) x.remove();
    const velho = no.cloneNode(false), y = sobe ? 1 : -1, tempo = { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
    velho.textContent = antes;
    velho.setAttribute("data-copia", "");
    no.parentNode.append(velho);
    const sai = velho.animate([{ opacity: 1, translate: "0 0", filter: "blur(0)" }, { opacity: 0, translate: `0 ${-55 * y}%`, filter: "blur(4px)" }], { ...tempo, fill: "forwards" });
    sai.onfinish = sai.oncancel = () => velho.remove();
    no.getAnimations().forEach((a) => a.cancel());
    no.animate([{ opacity: 0, translate: `0 ${55 * y}%`, filter: "blur(4px)" }, { opacity: 1, translate: "0 0", filter: "blur(0)" }], tempo);
  };
  g.desenha = (ms) => {
    if (!disco.current) return false;
    const risco = Math.round(g.pos * (RISCOS - 1)), s = disco.current.style;
    s.setProperty("--giro", (COMECO + g.pos * ARCO).toFixed(2) + "deg");
    s.setProperty("--risco", (risco * VAO).toFixed(2) + "deg");
    arco.current?.vai(g.pos * ARCO / 360);
    if (!off) escreve(g.textoEm(g.pos), g.pos > ultima.current, ms);
    ultima.current = g.pos;
    return false;
  };
  useLayoutEffect(() => {
    const lado = LADO[size] ?? LADO.md, m = traco([sulco.current], () => ({ raio: lado * 0.335, grosso: lado * 0.025, centro: lado / 2 }), { direto: true, prende: true, comeco: COMECO });
    arco.current = m;
    m.vai(g.pos * ARCO / 360);
    return () => {
      m.fim();
      arco.current = null;
    };
  }, [size, g]);
  return /* @__PURE__ */ jsxs("div", { className: ["ob-arco", className].filter(Boolean).join(" "), "data-size": size, "data-off": off || void 0, style, children: [
    /* @__PURE__ */ jsx(
      "input",
      {
        ...resto,
        ...g.noCampo,
        ref: junta(g.campo, ref),
        className: "ob-arco__campo",
        id,
        name,
        disabled: disabled || off,
        "aria-label": resto["aria-label"] ?? (resto["aria-labelledby"] ? void 0 : label),
        "aria-valuetext": off ? desligado : g.escreve(atual) + (unit ?? ""),
        "aria-describedby": [resto["aria-describedby"], detail != null && proprio].filter(Boolean).join(" ") || void 0
      }
    ),
    /* @__PURE__ */ jsxs("div", { ...g.noDisco, className: "ob-arco__disco", "data-parado": disabled && !off || void 0, style: { "--giro": (COMECO + inicio.pos * ARCO).toFixed(2) + "deg", "--risco": (Math.round(inicio.pos * (RISCOS - 1)) * VAO).toFixed(2) + "deg" }, children: [
      /* @__PURE__ */ jsx("span", { className: "ob-arco__prato" }),
      /* @__PURE__ */ jsx(Riscos, { className: "ob-arco__riscos" }),
      /* @__PURE__ */ jsx(Riscos, { className: "ob-arco__riscos ob-arco__riscos--cheios" }),
      /* @__PURE__ */ jsx("i", { className: "ob-arco__ponta" }),
      /* @__PURE__ */ jsx("span", { className: "ob-arco__sulco" }),
      /* @__PURE__ */ jsx("span", { ref: sulco, className: "ob-arco__traco" }),
      /* @__PURE__ */ jsxs("span", { className: "ob-arco__meio", children: [
        (label != null || icon) && /* @__PURE__ */ jsxs("span", { ref: nome, className: "ob-arco__nome", children: [
          icon && /* @__PURE__ */ jsx(Icone, { nome: icon }),
          label
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "ob-arco__valor", children: [
          /* @__PURE__ */ jsxs("span", { className: "ob-arco__ligado", "data-letras": tamanho(letras), children: [
            /* @__PURE__ */ jsx("span", { className: "ob-arco__numero", children: /* @__PURE__ */ jsx("strong", { ref: numero, children: inicio.texto }) }),
            unit && /* @__PURE__ */ jsx("small", { children: unit })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "ob-arco__desligado", "data-letras": tamanho(desligado.length), children: desligado })
        ] }),
        detail != null && /* @__PURE__ */ jsx("span", { ref: nota, id: proprio, className: "ob-arco__nota", children: detail })
      ] }),
      /* @__PURE__ */ jsx("i", { className: "ob-arco__bola", children: /* @__PURE__ */ jsx("b", {}) })
    ] })
  ] });
}
