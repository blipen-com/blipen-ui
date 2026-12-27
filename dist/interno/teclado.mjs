"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ICONS } from "../interno/icones.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
const LETRAS = { 2: "ABC", 3: "DEF", 4: "GHI", 5: "JKL", 6: "MNO", 7: "PQRS", 8: "TUV", 9: "WXYZ" };
const FUNDO = 140;
const SEGURA = 450, REPETE = 80;
const PASSO = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
const Desenho = ({ nome }) => /* @__PURE__ */ jsx("svg", { className: "ob-icon", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: ICONS[nome]() });
const sobem = /* @__PURE__ */ new WeakMap();
function afunda(no) {
  clearTimeout(sobem.get(no)?.relogio);
  sobem.set(no, { desde: performance.now() });
  no.dataset.funda = "";
}
function sobe(no) {
  const s = sobem.get(no);
  if (s) s.relogio = setTimeout(() => {
    delete no.dataset.funda;
  }, Math.max(0, FUNDO - (performance.now() - s.desde)));
}
export function Keypad({ value, defaultValue = "", onChange, length, onComplete, letters = true, action, disabled = false, className, ...resto }) {
  useLocale();
  const [proprio, setProprio] = useState(defaultValue), atual = String((value !== void 0 ? value : proprio) ?? "");
  const [usado, setUsado] = useState(false);
  const [m] = useState(() => ({ dedos: /* @__PURE__ */ new Map(), feitas: /* @__PURE__ */ new Set(), repete: 0 }));
  const total = length >= 1 ? Math.floor(length) : Infinity;
  const muda = (novo) => {
    if (value === void 0) setProprio(novo);
    setUsado(true);
    onChange?.(novo);
    if (novo.length === total && novo.length > atual.length) onComplete?.(novo);
  };
  const toca = (tecla) => {
    if (disabled) return;
    if (tecla === "acao") action?.onClick?.();
    else if (tecla === "apaga") {
      if (atual) muda(atual.slice(0, -1));
    } else if (atual.length < total) muda(atual + tecla);
  };
  m.toca = toca;
  useEffect(() => () => clearTimeout(m.repete), [m]);
  const daTecla = (e) => e.target.closest("[data-tecla]");
  const pisca = (no) => {
    afunda(no);
    sobe(no);
  };
  const desce = (e) => {
    const no = daTecla(e);
    if (!no || e.button !== 0 || disabled) return;
    m.dedos.set(e.pointerId, no);
    afunda(no);
    const { tecla } = no.dataset;
    if (tecla === "acao") return;
    m.feitas.add(no);
    toca(tecla);
    if (tecla !== "apaga") return;
    const segue = () => {
      m.toca("apaga");
      m.repete = setTimeout(segue, REPETE);
    };
    clearTimeout(m.repete);
    m.repete = setTimeout(segue, SEGURA);
  };
  const solta = (e) => {
    const no = m.dedos.get(e.pointerId);
    if (!no || e.type === "pointerout" && no.contains(e.relatedTarget)) return;
    m.dedos.delete(e.pointerId);
    if (no.dataset.tecla === "apaga") clearTimeout(m.repete);
    sobe(no);
  };
  const clica = (e) => {
    const no = daTecla(e);
    if (!no) return;
    const feita = m.feitas.delete(no) && e.detail > 0;
    if (feita || disabled) return;
    if (e.detail === 0) pisca(no);
    toca(no.dataset.tecla);
  };
  const foca = (e) => {
    const no = daTecla(e);
    e.preventDefault();
    if (no && !document.activeElement?.matches("input, textarea, [contenteditable]")) no.focus({ preventScroll: true });
  };
  const ordem = ["1", "2", "3", "4", "5", "6", "7", "8", "9", action ? "acao" : null, "0", "apaga"];
  const digita = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const acha = (tecla2) => e.currentTarget.querySelector(`[data-tecla="${tecla2}"]`);
    if (PASSO[e.key]) {
      e.preventDefault();
      const i = ordem.indexOf(daTecla(e)?.dataset.tecla), para = i + PASSO[e.key];
      const naLinha = Math.abs(PASSO[e.key]) === 3 || Math.floor(para / 3) === Math.floor(i / 3);
      if (i >= 0 && naLinha && ordem[para]) acha(ordem[para]).focus();
      return;
    }
    const tecla = /^[0-9]$/.test(e.key) ? e.key : e.key === "Backspace" || e.key === "Delete" ? "apaga" : null;
    if (!tecla) return;
    e.preventDefault();
    if (disabled || e.repeat && tecla !== "apaga") return;
    pisca(acha(tecla));
    toca(tecla);
  };
  const conta = !usado ? "" : total === Infinity ? t("aui.otp.digits", { count: atual.length }) : t("aui.keypad.typed", { count: atual.length, total });
  const nomes = { acao: action?.label, apaga: t("aui.keypad.delete") };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ...resto,
      role: "group",
      dir: "ltr",
      "aria-label": resto["aria-label"] ?? (resto["aria-labelledby"] ? void 0 : t("aui.keypad.label")),
      className: ["ob-teclado", className].filter(Boolean).join(" "),
      "data-disabled": disabled || void 0,
      onPointerDown: desce,
      onPointerUp: solta,
      onPointerCancel: solta,
      onPointerOut: solta,
      onMouseDown: foca,
      onClick: clica,
      onKeyDown: digita,
      children: [
        ordem.map((tecla) => tecla === null ? /* @__PURE__ */ jsx("span", {}, "vaga") : /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-teclado__tecla", "data-tecla": tecla, "data-vazio": tecla === "apaga" && !atual || void 0, "aria-label": nomes[tecla], title: nomes[tecla], "aria-disabled": disabled || void 0, children: [
          tecla === "apaga" ? /* @__PURE__ */ jsx(Desenho, { nome: "backspace" }) : tecla === "acao" ? typeof action.icon === "string" ? /* @__PURE__ */ jsx(Desenho, { nome: action.icon }) : action.icon : /* @__PURE__ */ jsx("b", { children: tecla }),
          letters && tecla > "0" && tecla <= "9" && /* @__PURE__ */ jsx("small", { "aria-hidden": "true", children: LETRAS[tecla] ?? " " })
        ] }, tecla)),
        /* @__PURE__ */ jsx("span", { className: "ob-sr", "aria-live": "polite", children: conta })
      ]
    }
  );
}
