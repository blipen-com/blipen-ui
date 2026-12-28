"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useRef, useState } from "react";
import { classes, gira, limita, useValor } from "../interno/gesto.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
const FORCA = 72, ESCURA = 35, CLARA = 80;
const matiz = (h, l) => `hsl(${h} ${FORCA}% ${l}%)`;
export function escreveCor(h, l) {
  const a = FORCA / 100 * Math.min(l / 100, 1 - l / 100), f = (n) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0");
  };
  return ("#" + f(0) + f(8) + f(4)).toUpperCase();
}
export function leCor(hex) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex ?? "");
  if (!m) return null;
  const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16) / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const h = !d ? 0 : max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: gira(Math.round(h * 60), 360), l: limita(Math.round((max + min) / 2 * 100), ESCURA, CLARA) };
}
export function pedeBranco(hex) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex ?? "");
  if (!m) return false;
  const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16) / 255).map((x) => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4), luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luz + 0.05) > (luz + 0.05) / 0.0617;
}
const arrasta = (pega, vai) => ({ onPointerDown: (e) => {
  if (e.button) return;
  e.preventDefault();
  pega.current = true;
  e.currentTarget.setPointerCapture(e.pointerId);
  e.currentTarget.querySelector('[role="slider"]').focus({ preventScroll: true });
  vai(e);
}, onPointerMove: (e) => {
  if (pega.current) vai(e);
}, onPointerUp: () => {
  pega.current = false;
}, onPointerCancel: () => {
  pega.current = false;
} });
const seta = (e, muda) => {
  const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 6, PageDown: -6 }[e.key];
  if (d) {
    e.preventDefault();
    muda(d);
  }
};
export function ColorPicker({ value, defaultValue = "#4BC87A", onChange, label, icon, disabled = false, className, ...rest }) {
  useLocale();
  const [cor, setCor] = useValor(value, defaultValue, onChange), [hl, setHl] = useState(() => leCor(cor) ?? leCor("#4BC87A")), escrita = (cor ?? "").toUpperCase(), roda = useRef(false), faixa = useRef(false);
  const [lida, setLida] = useState(escrita);
  if (lida !== escrita) {
    setLida(escrita);
    if (escreveCor(hl.h, hl.l) !== escrita) setHl(leCor(cor) ?? hl);
  }
  const { h, l } = hl, a = h * Math.PI / 180, nome = t("aui.color.names").split(",")[Math.round(h / 30) % 12];
  const poe = (novo) => {
    const x = { ...hl, ...novo };
    if (x.h === h && x.l === l) return;
    setHl(x);
    setCor(escreveCor(x.h, x.l));
  };
  const gira1 = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    poe({ h: gira(Math.round(Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI), 360) });
  };
  const corre = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    poe({ l: Math.round(ESCURA + limita((e.clientX - r.left - 16) / (r.width - 32), 0, 1) * (CLARA - ESCURA)) });
  };
  const bola = { role: "slider", tabIndex: disabled ? -1 : 0, "aria-disabled": disabled || void 0 }, casas = (x) => Math.round(x * 100) / 100, parte = (l - ESCURA) / (CLARA - ESCURA), miolo = escreveCor(h, l) === escrita || !leCor(cor) ? matiz(h, l) : cor;
  return /* @__PURE__ */ jsxs("div", { ...rest, role: "group", "aria-label": label ?? t("aui.color.label"), "aria-disabled": disabled || void 0, className: classes("ob-cor", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-cor__roda", ...disabled ? {} : arrasta(roda, gira1), children: [
      /* @__PURE__ */ jsx("span", { className: "ob-cor__anel", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("span", { className: "ob-cor__meio", "data-branco": pedeBranco(leCor(cor) ? cor : escreveCor(h, l)) || void 0, style: { background: miolo }, children: /* @__PURE__ */ jsx(Desenho, { nome: icon, size: 34 }) }),
      /* @__PURE__ */ jsx("span", { ...bola, className: "ob-cor__bola", "aria-label": t("aui.color.hue"), "aria-valuemin": 0, "aria-valuemax": 359, "aria-valuenow": h, "aria-valuetext": `${nome}, ${escrita}`, style: { left: casas(50 + 42 * Math.sin(a)) + "%", top: casas(50 - 42 * Math.cos(a)) + "%", "--c": matiz(h, l) }, onKeyDown: (e) => {
        if (!disabled) seta(e, (d) => poe({ h: gira(h + d * 5, 360) }));
      } })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ob-cor__faixa", ...disabled ? {} : arrasta(faixa, corre), children: [
      /* @__PURE__ */ jsx("i", { style: { background: `linear-gradient(90deg, ${matiz(h, ESCURA)}, ${matiz(h, CLARA)})` }, "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("span", { ...bola, className: "ob-cor__bola", "aria-label": t("aui.color.light"), "aria-valuemin": ESCURA, "aria-valuemax": CLARA, "aria-valuenow": l, "aria-valuetext": formatNumber(l / 100, { style: "percent" }), style: { left: `calc(16px + (100% - 32px) * ${casas(parte)})`, "--c": matiz(h, l) }, onKeyDown: (e) => {
        if (!disabled) seta(e, (d) => poe({ l: limita(l + d * 2, ESCURA, CLARA) }));
      } })
    ] }),
    /* @__PURE__ */ jsx("b", { className: "ob-num", "aria-hidden": "true", children: escrita })
  ] });
}
