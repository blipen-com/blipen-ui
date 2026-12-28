"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { cloneElement, isValidElement, Fragment as Fragment2, useEffect, useRef, useState } from "react";
import { useLinha } from "../interno/corre.mjs";
import { ICONS } from "../interno/icones.mjs";
import { t } from "../interno/idiomas.mjs";
const medido = (no, size) => isValidElement(no) && no.type === "svg" && no.props.width == null && no.props.height == null ? cloneElement(no, { width: size, height: size }) : no ?? null;
export const Desenho = ({ nome, size = 18 }) => typeof nome !== "string" ? medido(nome, size) : ICONS[nome] ? /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: ICONS[nome]() }) : null;
export function Espera() {
  const anel = useRef(null);
  useLinha(anel, "espera", () => ({ raio: 6.5, grosso: 2, centro: 9 }));
  return /* @__PURE__ */ jsx("span", { className: "ob-giro", "aria-hidden": "true", children: /* @__PURE__ */ jsx("span", { ref: anel, className: "ob-anel", style: { "--anel": "18px" } }) });
}
export const junta = (...refs) => (el) => refs.forEach((r) => {
  if (typeof r === "function") r(el);
  else if (r) r.current = el;
});
export const frase = (chave, partes) => t(chave).split(/\{(\w+)\}/).map((p, i) => /* @__PURE__ */ jsx(Fragment2, { children: i % 2 ? partes[p] : p }, i));
export function Envia({ botao, rotulo, vazio, parado, espera, onDictate, dictating, disabled }) {
  const dita = Boolean(onDictate) && !espera && (dictating || vazio);
  return /* @__PURE__ */ jsx(
    "button",
    {
      ref: botao,
      type: dita ? "button" : "submit",
      className: "ob-pede__envia",
      onClick: dita && !disabled ? onDictate : void 0,
      "aria-label": dita ? t(dictating ? "aui.dictate.stop" : "aui.dictate") : rotulo,
      "aria-disabled": (dita ? disabled : parado) || void 0,
      children: espera ? /* @__PURE__ */ jsx(Espera, {}) : /* @__PURE__ */ jsx(Desenho, { nome: dita ? dictating ? "square" : "mic" : "arrow-right" })
    }
  );
}
export function Gaveta({ erro, children }) {
  const [ultimo, setUltimo] = useState(erro);
  useEffect(() => {
    if (erro) setUltimo(erro);
  }, [erro]);
  const texto = erro || ultimo;
  return /* @__PURE__ */ jsxs("div", { className: "ob-falha", "data-erro": erro ? "" : void 0, children: [
    children,
    /* @__PURE__ */ jsx("div", { className: "ob-falha__gaveta", "aria-hidden": erro ? void 0 : true, children: /* @__PURE__ */ jsx("p", { children: texto && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(Desenho, { nome: "alert", size: 16 }),
      /* @__PURE__ */ jsx("span", { children: texto })
    ] }) }) })
  ] });
}
