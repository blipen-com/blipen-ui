"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Badge } from "../itens/badge.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { ehNumero } from "../interno/medida.mjs";
import { Desenho } from "../interno/miudos.mjs";
import { quieto } from "../interno/movimento.mjs";
const RISCOS = 64, MEIO = 104, DENTRO = 82, FORA = 90, SALTO = 13, PASSO = 60, BARRAS = 30, AMOSTRAS = 60, GUARDA = 1.8;
const ESTADOS = { idle: "aui.voice.start", listening: "aui.voice.stop", thinking: "aui.cancel", speaking: "aui.voice.hush" };
const VIVOS = ["listening", "thinking", "speaking"];
const roda = (a) => [Math.sin(a * 2 * Math.PI), -Math.cos(a * 2 * Math.PI)], casa = (n) => n.toFixed(2);
const ponta = (i, r) => {
  const [x, y] = roda(i / RISCOS);
  return [casa(MEIO + x * r), casa(MEIO + y * r)];
};
const risco = (i, ate) => {
  const [x1, y1] = ponta(i, DENTRO), [x2, y2] = ponta(i, ate);
  return { x1, y1, x2, y2 };
};
export function gota(voz, t2, pensa, aperto2 = 0) {
  const f = 0.05 + 0.15 * voz + 0.05 * pensa, n = 28;
  const p = Array.from({ length: n }, (_, i) => {
    const a = i / n, [x, y] = roda(a), r = (27 + 5 * voz) * (1 - aperto2) * (1 + f * Math.sin(6 * Math.PI * a + t2 * 1.7) + f * 0.8 * Math.sin(4 * Math.PI * a - t2 * 1.2));
    return [MEIO + x * r, MEIO + y * r];
  });
  const meio = (a, b) => casa((a[0] + b[0]) / 2) + " " + casa((a[1] + b[1]) / 2);
  return "M" + meio(p[n - 1], p[0]) + p.map((a, i) => "Q" + casa(a[0]) + " " + casa(a[1]) + " " + meio(a, p[(i + 1) % n])).join("") + "Z";
}
export function volume(level, t2) {
  const v = typeof level === "function" ? level() : level;
  return ehNumero(v) ? Math.min(1, Math.max(0, v)) : 0.28 + 0.14 * Math.sin(t2 * 2.6);
}
const aperto = (m) => m.toque ? 0.34 * Math.sin(2 * Math.PI * (1 - m.toque)) * m.toque : 0;
function desenhaMostrador(svg, m) {
  const voz = (m.listening + m.speaking) * m.voz, vivas = svg.querySelectorAll(".ob-voz__viva");
  for (let i = 0; i < RISCOS; i++) {
    const eco = 0.5 + 0.5 * Math.sin(i * 0.9 + m.t * 7) * Math.sin(i * 0.37 - m.t * 4), atras = ((m.t * 0.8 - i / RISCOS) % 1 + 1) % 1;
    const [x, y] = ponta(i, FORA + SALTO * voz * eco);
    vivas[i].setAttribute("x2", x);
    vivas[i].setAttribute("y2", y);
    vivas[i].style.opacity = Math.min(1, (m.listening + m.speaking) * (0.35 + 0.65 * eco) + m.thinking * Math.max(0, 1 - atras / 0.32)).toFixed(3);
  }
  svg.lastElementChild.setAttribute("d", gota(voz, m.t, m.thinking, aperto(m)));
}
function desenhaFita(el, m) {
  const ha = (seg) => {
    const x = Math.min(seg * AMOSTRAS, m.som.length - 1.001), i = Math.floor(x);
    return m.som[i] + (m.som[i + 1] - m.som[i]) * (x - i);
  };
  const onda = 0.5 + 0.5 * Math.sin(m.t * 2.6), barras = el.children;
  for (let i = 0; i < BARRAS; i++) {
    const a = i / (BARRAS - 1), longe = Math.abs(a - 0.5);
    const alto = m.listening * ha((BARRAS - 1 - i) * 0.055) + m.speaking * ha(longe * 1.6) * (1 - 0.6 * longe) + m.thinking * 0.42 * Math.exp(-(((a - onda) / 0.12) ** 2));
    barras[i].style.transform = `scaleY(${(0.1 + 0.9 * Math.min(1, alto)).toFixed(3)})`;
  }
}
function useVoz(state, level, desenha) {
  const alvo = useRef(null), nivel = useRef(level), motor = useRef(null);
  useEffect(() => {
    nivel.current = level;
  });
  useEffect(() => {
    const m = { t: 1.2, voz: 0, toque: 0, listening: 0, thinking: 0, speaking: 0, state: "idle", som: new Array(Math.ceil(GUARDA * AMOSTRAS)).fill(0) };
    let quadro = 0, antes = 0, sobra = 0;
    const anda = (agora) => {
      const dt = antes ? Math.min(0.05, (agora - antes) / 1e3) : 0, v = volume(nivel.current, m.t);
      antes = agora;
      m.t += dt;
      m.voz += (v - m.voz) * Math.min(1, dt * (v > m.voz ? 20 : 9));
      for (sobra += dt * AMOSTRAS; sobra >= 1; sobra--) {
        m.som.pop();
        m.som.unshift(m.voz);
      }
      m.toque = Math.max(0, m.toque - dt / 0.5);
      let vive = m.toque > 0;
      for (const k of VIVOS) {
        const vai = m.state === k ? 1 : 0;
        m[k] += (vai - m[k]) * Math.min(1, dt * 7);
        if (Math.abs(vai - m[k]) < 4e-3) m[k] = vai;
        if (vai || m[k]) vive = true;
      }
      desenha(alvo.current, m);
      quadro = vive ? requestAnimationFrame(anda) : 0;
      if (!vive) {
        m.voz = 0;
        m.som.fill(0);
      }
    };
    motor.current = {
      vai(novo) {
        m.state = novo;
        if (!quieto()) return this.liga();
        for (const k of VIVOS) m[k] = novo === k ? 1 : 0;
        m.voz = 0.5;
        m.som.forEach((_, i) => {
          m.som[i] = 0.25 + 0.35 * Math.abs(Math.sin(i * 0.21));
        });
        desenha(alvo.current, m);
      },
      toca() {
        if (!quieto()) {
          m.toque = 1;
          this.liga();
        }
      },
      liga() {
        if (!quadro) {
          antes = 0;
          quadro = requestAnimationFrame(anda);
        }
      }
    };
    return () => {
      cancelAnimationFrame(quadro);
      motor.current = null;
    };
  }, []);
  useEffect(() => {
    motor.current?.vai(state);
  }, [state]);
  return { alvo, toca: () => motor.current?.toca() };
}
function afunda(el, escala, sombra) {
  if (!quieto() && typeof el.animate === "function") el.animate([{ offset: 0.3, transform: `scale(${escala})`, boxShadow: `var(${sombra})` }], { duration: 420, easing: "cubic-bezier(0.3, 0, 0.3, 1)" });
}
function Palavra({ espera, children }) {
  const [atraso] = useState(espera);
  return /* @__PURE__ */ jsx("span", { className: "ob-voz__palavra", style: { animationDelay: atraso + "ms" }, children });
}
function Palavras({ texto }) {
  const vistas = useRef(0), lista = texto.trim().split(/\s+/);
  useEffect(() => {
    vistas.current = lista.length;
  });
  return lista.map((p, i) => /* @__PURE__ */ jsxs("span", { children: [
    i ? " " : "",
    /* @__PURE__ */ jsx(Palavra, { espera: Math.max(0, i - vistas.current) * PASSO, children: p })
  ] }, i));
}
function useEstado(state) {
  const agora = ESTADOS[state] ? state : "idle", [vez, setVez] = useState({ agora, n: 0, mudou: false });
  if (vez.agora !== agora) setVez({ agora, n: vez.n + (agora === "listening" || agora === "speaking" ? 1 : 0), mudou: true });
  return { agora, vez: vez.n, mudou: vez.mudou };
}
function Fala({ agora, vez, text, hint }) {
  const dito = typeof text === "string" ? text.trim() : "";
  return /* @__PURE__ */ jsxs("div", { className: "ob-voz__fala", children: [
    /* @__PURE__ */ jsx("span", { role: "status", children: /* @__PURE__ */ jsx(Badge, { tone: agora === "idle" ? "neutral" : "info", dot: true, children: t("aui.voice." + agora) }) }),
    /* @__PURE__ */ jsx("p", { "data-quieta": agora === "idle" || agora === "thinking" || void 0, children: dito ? /* @__PURE__ */ jsx(Palavras, { texto: dito }, vez) : agora === "idle" ? hint ?? t("aui.voice.hint") : null })
  ] });
}
const classe = (...c) => c.filter(Boolean).join(" ");
export function VoiceDial({ state = "idle", level, text, hint, disabled = false, onClick, className, style, ...rest }) {
  useLocale();
  const { agora, vez } = useEstado(state), { alvo, toca } = useVoz(agora, level, desenhaMostrador);
  return /* @__PURE__ */ jsxs("div", { className: classe("ob-voz", className), style, children: [
    /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t(ESTADOS[agora]), ...rest, disabled, className: "ob-voz__botao", "data-estado": agora, onClick: (e) => {
      afunda(e.currentTarget, 0.94, "--shadow-raised-sm");
      toca();
      onClick?.(e);
    }, children: /* @__PURE__ */ jsxs("svg", { ref: alvo, viewBox: "0 0 208 208", "aria-hidden": "true", focusable: "false", children: [
      Array.from({ length: RISCOS }, (_, i) => /* @__PURE__ */ jsx("line", { ...risco(i, FORA) }, i)),
      Array.from({ length: RISCOS }, (_, i) => /* @__PURE__ */ jsx("line", { className: "ob-voz__viva", ...risco(i, FORA), style: { opacity: 0 } }, "v" + i)),
      /* @__PURE__ */ jsx("path", { d: gota(0, 1.2, 0) })
    ] }) }),
    /* @__PURE__ */ jsx(Fala, { agora, vez, text, hint })
  ] });
}
export function VoiceBar({ state = "idle", level, text, hint, disabled = false, onClick, className, style, ...rest }) {
  useLocale();
  const { agora, vez, mudou } = useEstado(state), { alvo } = useVoz(agora, level, desenhaFita), parado = agora === "idle";
  return /* @__PURE__ */ jsxs("div", { className: classe("ob-voz ob-voz--fita", className), style, children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-voz__fita", "data-estado": agora, "data-parada": disabled || void 0, children: [
      /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t(ESTADOS[agora]), ...rest, disabled, onClick: (e) => {
        afunda(e.currentTarget, 0.88, "--shadow-inset-sm");
        onClick?.(e);
      }, children: /* @__PURE__ */ jsx("span", { "data-entra": mudou || void 0, children: /* @__PURE__ */ jsx(Desenho, { nome: parado ? "mic" : "square", size: 20 }) }, String(parado)) }),
      /* @__PURE__ */ jsx("div", { ref: alvo, className: "ob-voz__barras", "aria-hidden": "true", children: Array.from({ length: BARRAS }, (_, i) => /* @__PURE__ */ jsx("i", {}, i)) })
    ] }),
    /* @__PURE__ */ jsx(Fala, { agora, vez, text, hint })
  ] });
}
