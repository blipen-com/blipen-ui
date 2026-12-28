"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { duracao, emMinutos, escreve } from "../interno/dia.mjs";
import { Rola, classes, gira, limita, useValor } from "../interno/gesto.mjs";
import { getLocale, t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
import { quieto } from "../interno/movimento.mjs";
const DIA = 1440, RISCO = 30, HALO = 180;
const volta = (n) => gira(n, DIA), curta = (n) => volta(n + DIA / 2) - DIA / 2;
export const emHora = (n) => String(Math.floor(volta(n) / 60)).padStart(2, "0") + ":" + String(volta(n) % 60).padStart(2, "0");
export function emFaixa(v) {
  const a = emMinutos(v?.start) ?? 1320, b = emMinutos(v?.end) ?? 420;
  return { a, n: volta(b - a) || DIA };
}
export function comeco(a, n) {
  for (const r of [0, 720, 1080, 360]) if (volta(a - r) + n <= DIA) return r;
  return Math.floor(a / 60) * 60;
}
function marcada(min) {
  const p = new Intl.DateTimeFormat(getLocale(), { hour: "numeric", timeZone: "UTC" }).formatToParts(new Date(Date.UTC(2e3, 0, 1, 0, volta(min)))), h = Number(p.find((x) => x.type === "hour")?.value), turno = p.find((x) => x.type === "dayPeriod")?.value;
  return turno ? h + turno[0].toLowerCase() : t("aui.range.hour", { hour: h });
}
const brilho = (x, n) => x < 0 || x > n ? null : 0.38 + 0.62 * Math.max(0, 1 - Math.min(x, n - x) / HALO);
function useSegue(alvo, noCirculo2) {
  const [v, setV] = useState(alvo), g = useRef(alvo);
  useEffect(() => {
    const fim = noCirculo2 ? g.current + curta(alvo - g.current) : alvo;
    if (quieto() || document.hidden) {
      g.current = fim;
      setV(fim);
      return;
    }
    let quadro = 0, antes = 0;
    const anda = (agora) => {
      const falta = fim - g.current, ms = antes ? Math.min(50, agora - antes) : 16;
      antes = agora;
      g.current = Math.abs(falta) < 0.3 ? fim : g.current + falta * (1 - Math.exp(-ms / 55));
      setV(g.current);
      if (g.current !== fim) quadro = requestAnimationFrame(anda);
    };
    if (g.current !== fim) quadro = requestAnimationFrame(anda);
    return () => cancelAnimationFrame(quadro);
  }, [alvo, noCirculo2]);
  return v;
}
function useFaixa({ a, n, regua, step, min, max, muda, disabled }) {
  const [pega, setPega] = useState(null), g = useRef(null), nos = { a: useRef(null), b: useRef(null) };
  const poe = (q, de, d) => {
    let x = de.a, y = de.n;
    d = Math.round(d / step) * step;
    if (q === "a") {
      d = limita(d, y - max, y - min);
      if (regua) d = Math.max(d, -x);
      x += d;
      y -= d;
    } else if (q === "b") {
      d = limita(d, min - y, max - y);
      if (regua) d = Math.min(d, DIA - x - y);
      y += d;
    } else {
      if (regua) d = limita(d, -x, DIA - x - y);
      x += d;
    }
    muda(x, y);
  };
  const tecla = (q) => (e) => {
    const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: Math.max(60, step), PageDown: -Math.max(60, step), Home: regua && -DIA, End: regua && DIA }[e.key];
    if (d && !disabled) {
      e.preventDefault();
      poe(q, { a, n }, d);
    }
  };
  const larga = () => {
    g.current = null;
    setPega(null);
  };
  const gesto = (onde, falta, raio, vale = () => true) => disabled ? {} : {
    onPointerDown: (e) => {
      if (e.button || !vale(e)) return;
      const x = onde(e), da = falta(a, x), db = falta(a + n, x), perto = Math.abs(da) <= Math.abs(db) ? "a" : "b", d = perto === "a" ? da : db, naBola = Math.abs(d) <= raio(e);
      const dentro = regua ? x > a && x < a + n : volta(x - a) < n, q = naBola || !dentro ? perto : "ab";
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      nos[q === "b" ? "b" : "a"].current.focus({ preventScroll: true });
      g.current = { q, base: { a, n }, x, soma: naBola || q === "ab" ? 0 : d };
      setPega(q);
      if (g.current.soma) poe(q, g.current.base, g.current.soma);
    },
    onPointerMove: (e) => {
      const s = g.current;
      if (!s || !vale(e, true)) return;
      const x = onde(e);
      s.soma += falta(s.x, x);
      s.x = x;
      poe(s.q, s.base, s.soma);
    },
    onPointerUp: larga,
    onPointerCancel: larga,
    onLostPointerCapture: larga
  };
  const bola = (q, nome, minuto) => ({ role: "slider", tabIndex: disabled ? -1 : 0, ref: nos[q], "aria-label": nome, "aria-disabled": disabled || void 0, "aria-valuemin": 0, "aria-valuemax": DIA - step, "aria-valuenow": volta(minuto), "data-pega": pega === q || pega === "ab" || void 0, onKeyDown: tecla(q) });
  return { pega, gesto, bola };
}
function Regua({ a, n, pontas, hora, texto, ...f }) {
  const [r0, setR0] = useState(() => comeco(a, n)), r = volta(a - r0) + n <= DIA ? r0 : comeco(a, n);
  if (r !== r0) setR0(r);
  const x = volta(a - r), eu = useRef(null), g = useFaixa({ ...f, a: x, n, regua: true, muda: (i, m) => f.muda(r + i, m) }), sa = useSegue(x), sb = useSegue(x + n), p = (m) => m / DIA * 100 + "%", valor = { a, b: a + n };
  const lado = () => eu.current.getBoundingClientRect(), gesto = g.gesto((e) => (e.clientX - lado().left) / lado().width * DIA, (de, em) => em - de, () => 22 / lado().width * DIA);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-faixa__horas", "aria-hidden": "true", children: [
      pontas.map(([q, nome]) => /* @__PURE__ */ jsxs("span", { "data-pega": g.pega === q || void 0, children: [
        /* @__PURE__ */ jsx("small", { children: nome }),
        /* @__PURE__ */ jsx(Rola, { v: valor[q], volta: DIA, chave: texto(valor[q]), children: hora(valor[q]) })
      ] }, q)),
      /* @__PURE__ */ jsx("em", { className: "ob-num", children: duracao(n) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ob-faixa__toque", "data-pega": g.pega || void 0, ...gesto, children: [
      /* @__PURE__ */ jsx("span", { className: "ob-faixa__sulco" }),
      /* @__PURE__ */ jsxs("div", { className: "ob-faixa__dia", ref: eu, children: [
        /* @__PURE__ */ jsx("i", { className: "ob-faixa__traco", style: { left: p(sa), width: p(sb - sa) } }),
        pontas.map(([q, nome, icone]) => /* @__PURE__ */ jsx("span", { className: "ob-bola", style: { left: p(q === "a" ? sa : sb) }, ...g.bola(q, nome, valor[q]), "aria-valuetext": texto(valor[q]), children: /* @__PURE__ */ jsx("b", { children: /* @__PURE__ */ jsx(Desenho, { nome: icone, size: 16 }) }) }, q)),
        /* @__PURE__ */ jsx("span", { className: "ob-faixa__riscos", "aria-hidden": "true", children: Array.from({ length: DIA / RISCO + 1 }, (_, i) => {
          const o = brilho(i * RISCO - x, n);
          return /* @__PURE__ */ jsx("i", { "data-ponta": i * RISCO === x || i * RISCO === x + n || void 0, "data-aceso": o !== null || void 0, style: { left: p(i * RISCO), opacity: o ?? void 0 } }, i);
        }) }),
        /* @__PURE__ */ jsx("span", { className: "ob-faixa__nomes ob-num", "aria-hidden": "true", children: [0, 360, 720, 1080, 1440].map((m) => /* @__PURE__ */ jsx("span", { "data-aceso": m >= x && m <= x + n || void 0, style: { left: p(m) }, children: marcada(r + m) }, m)) })
      ] })
    ] })
  ] });
}
const RAIO = 93.8, C = 2 * Math.PI * RAIO, casas = (x) => Math.round(x * 100) / 100;
const noCirculo = (m, r) => {
  const g = m / DIA * 2 * Math.PI;
  return [casas(140 + r * Math.sin(g)), casas(140 - r * Math.cos(g))];
};
function Relogio({ a, n, pontas, hora, texto, ...f }) {
  const eu = useRef(null), g = useFaixa({ ...f, a, n }), sa = useSegue(a, true), sn = useSegue(n), valor = { a, b: a + n };
  const ponto = (e) => {
    const r = eu.current.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    return [Math.atan2(x, -y) / (2 * Math.PI) * DIA, Math.hypot(x, y) / (r.width / 2)];
  };
  const gesto = g.gesto((e) => ponto(e)[0], (de, em) => curta(em - de), () => 50, (e, anda) => {
    const d = ponto(e)[1];
    return anda ? d > 0.12 : d > 0.55 && d < 1.05;
  });
  return /* @__PURE__ */ jsxs("div", { className: "ob-relogio", "data-pega": g.pega || void 0, ref: eu, ...gesto, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-relogio__prato" }),
    /* @__PURE__ */ jsx("span", { className: "ob-relogio__sulco" }),
    /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
      Array.from({ length: DIA / RISCO }, (_, i) => {
        const m = i * RISCO, o = brilho(volta(m - a), n), ponta = m === volta(a) || m === volta(a + n);
        if (m % 360 === 0) {
          const [x, y] = noCirculo(m, 131);
          return /* @__PURE__ */ jsx("text", { x, y: y + 4, "data-aceso": o !== null || void 0, children: marcada(m) }, i);
        }
        const [x1, y1] = noCirculo(m, ponta ? 125 : 128), [x2, y2] = noCirculo(m, ponta ? 139 : 136.5);
        return /* @__PURE__ */ jsx("line", { x1, y1, x2, y2, "data-ponta": ponta || void 0, "data-aceso": o !== null || void 0, style: { opacity: o ?? void 0 } }, i);
      }),
      /* @__PURE__ */ jsx("circle", { cx: "140", cy: "140", r: RAIO, strokeDasharray: `${casas(C * sn / DIA)} ${casas(C)}`, transform: `rotate(${casas(sa / DIA * 360 - 90)} 140 140)` })
    ] }),
    /* @__PURE__ */ jsxs("span", { className: "ob-relogio__meio", "aria-hidden": "true", children: [
      pontas.map(([q, , icone]) => /* @__PURE__ */ jsxs("span", { className: "ob-relogio__hora", "data-pega": g.pega === q || void 0, children: [
        /* @__PURE__ */ jsx(Desenho, { nome: icone, size: 16 }),
        /* @__PURE__ */ jsx(Rola, { v: valor[q], volta: DIA, chave: texto(valor[q]), children: hora(valor[q]) })
      ] }, q)),
      /* @__PURE__ */ jsx("small", { className: "ob-num", children: duracao(n) })
    ] }),
    pontas.map(([q, nome, icone]) => {
      const [x, y] = noCirculo(q === "a" ? sa : sa + sn, RAIO);
      return /* @__PURE__ */ jsx("span", { className: "ob-bola", style: { left: casas(x / 280 * 100) + "%", top: casas(y / 280 * 100) + "%" }, ...g.bola(q, nome, valor[q]), "aria-valuetext": texto(valor[q]), children: /* @__PURE__ */ jsx("b", { children: /* @__PURE__ */ jsx(Desenho, { nome: icone, size: 16 }) }) }, q);
    })
  ] });
}
export function TimeRange({ value, defaultValue = { start: "22:00", end: "07:00" }, onChange, variant = "ruler", label, startLabel, endLabel, startIcon = "moon", endIcon = "sun", step = 30, min = 60, disabled = false, format, className, ...rest }) {
  useLocale();
  const [v, setV] = useValor(value, defaultValue, onChange), { a, n } = emFaixa(v), Peca = variant === "clock" ? Relogio : Regua;
  const muda = (x, y) => {
    const novo = { start: emHora(x), end: emHora(x + y) };
    if (novo.start !== emHora(a) || novo.end !== emHora(a + n)) setV(novo);
  };
  return /* @__PURE__ */ jsx("div", { ...rest, role: "group", "aria-label": label, "aria-disabled": disabled || void 0, className: classes("ob-horario", className), children: /* @__PURE__ */ jsx(
    Peca,
    {
      a,
      n,
      step,
      min: Math.min(DIA - step, Math.max(step, min)),
      max: DIA - step,
      muda,
      disabled,
      texto: (m) => escreve(emHora(m), format),
      hora: (m) => escreve(emHora(m), format, true),
      pontas: [["a", startLabel ?? t("aui.range.start"), startIcon], ["b", endLabel ?? t("aui.range.end"), endIcon]]
    }
  ) });
}
