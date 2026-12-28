"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { Sulco, classes, useValor } from "../interno/gesto.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { ehNumero, numero } from "../interno/medida.mjs";
import { Desenho } from "../interno/miudos.mjs";
export const PINTA = ["purple", "amber", "teal", "red"];
const CABEM = PINTA.length;
export function reparte(parts, outros) {
  const l = parts.map((x) => ({ ...x, value: ehNumero(x.value) && x.value > 0 ? x.value : 0 })), cor = (x, k) => ({ ...x, cor: `var(--color-${x.color ?? PINTA[k]})` });
  if (l.length <= CABEM) return l.map(cor);
  const resto = l.slice(CABEM);
  return [...l.slice(0, CABEM).map(cor), { id: "outros", label: outros, icon: "more", value: resto.reduce((a, x) => a + x.value, 0), cor: "var(--color-muted)" }];
}
export function blocos(l) {
  const soma = (x2) => x2.reduce((a2, y) => a2 + y, 0), t2 = soma(l), q = [];
  if (!t2) return l.map(() => [0, 0, 0, 0]);
  const a = l[0] / t2, resto = t2 - l[0], b = resto ? l[1] / resto : 0, baixo = l.slice(2), tb = soma(baixo);
  q.push([0, 0, a, 1]);
  if (l.length > 1) q.push([a, 0, 1 - a, tb ? b : 1]);
  let x = a;
  for (const v of baixo) {
    const w = tb ? (1 - a) * v / tb : 0;
    q.push([x, b, w, 1 - b]);
    x += w;
  }
  return q;
}
export function bolhas(l) {
  const t2 = l.reduce((a, x) => a + x, 0) || 1, b = l.map((v, k) => ({ r: 104 * Math.sqrt(v / t2), x: [112, 226, 196, 84, 150][k], y: [112, 92, 196, 212, 40][k] }));
  for (let n = 0; n < 260; n++) {
    for (const p of b) {
      p.x += (150 - p.x) * 0.02;
      p.y += (128 - p.y) * 0.02;
    }
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
      const p = b[i], q = b[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, f = (p.r + q.r + 9 - d) / 2;
      if (f > 0) {
        p.x -= dx / d * f;
        p.y -= dy / d * f;
        q.x += dx / d * f;
        q.y += dy / d * f;
      }
    }
  }
  const lado = (k) => [Math.min(...b.map((p) => p[k] - p.r)), Math.max(...b.map((p) => p[k] + p.r))], [x0, x1] = lado("x"), [y0, y1] = lado("y"), z = Math.min(1, 300 / (x1 - x0), 256 / (y1 - y0));
  return b.map((p) => ({ r: p.r * z, x: 150 + (p.x - (x0 + x1) / 2) * z, y: 128 + (p.y - (y0 + y1) / 2) * z }));
}
const casas = (x) => Math.round(x * 100) / 100, pc = (x) => casas(x * 100) + "%";
function Rosca({ l, i, escolhe, parte, format }) {
  const vivas = l.filter((x) => x.value > 0).length, um = l[i];
  let soma = 0;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-rosca", children: [
      /* @__PURE__ */ jsx("svg", { viewBox: "0 0 200 200", "aria-hidden": "true", children: l.map((x, k) => {
        const v = parte(x), de = soma, eu = k === i, vao = vivas > 1 ? eu ? 0.062 : 0.046 : 0;
        soma += v;
        return v > 0 && /* @__PURE__ */ jsx("circle", { cx: "100", cy: "100", r: "78", pathLength: "1", "data-uso": eu || void 0, style: { stroke: x.cor }, strokeDasharray: `${Math.max(4e-3, v - vao).toFixed(4)} 2`, strokeDashoffset: (-de - vao / 2).toFixed(4), onClick: () => escolhe(k) }, x.id);
      }) }),
      /* @__PURE__ */ jsxs("span", { className: "ob-rosca__meio", "aria-hidden": "true", style: { "--c": um.cor }, children: [
        /* @__PURE__ */ jsx(Desenho, { nome: um.icon, size: 22 }),
        /* @__PURE__ */ jsx("b", { children: um.label }, um.id),
        /* @__PURE__ */ jsx("strong", { className: "ob-num", children: formatNumber(parte(um), { style: "percent", maximumFractionDigits: 0 }) }),
        /* @__PURE__ */ jsx("small", { className: "ob-num", children: format(um.value) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("ul", { className: "ob-parte__lista", role: "list", children: [
      /* @__PURE__ */ jsx(Sulco, { como: "li" }),
      l.map((x, k) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", { type: "button", "data-uso": k === i || void 0, "aria-pressed": k === i, onClick: () => escolhe(k), children: [
        /* @__PURE__ */ jsx("i", { style: { background: x.cor }, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { children: x.label }),
        /* @__PURE__ */ jsx("span", { className: "ob-sr", children: formatNumber(parte(x), { style: "percent", maximumFractionDigits: 0 }) }),
        /* @__PURE__ */ jsx("b", { className: "ob-num", children: format(x.value) })
      ] }) }, x.id))
    ] })
  ] });
}
function Soltas({ l, i, escolhe, parte, format, total, tipo }) {
  const v = l.map((x) => x.value), chave = v.join(), q = useMemo(() => tipo === "blocks" ? blocos(v) : bolhas(v), [chave, tipo]);
  const cento = (x) => formatNumber(parte(x), { style: "percent", maximumFractionDigits: 0 }), um = l[i];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: tipo === "blocks" ? "ob-blocos" : "ob-bolhas", children: l.map((x, k) => {
      if (!x.value) return null;
      const p = q[k], style = tipo === "blocks" ? { left: pc(p[0]), top: pc(p[1]), width: pc(p[2]), height: pc(p[3]) } : { left: pc(p.x / 300), top: pc(p.y / 256), width: pc(p.r * 2 / 300) };
      return /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": k === i, "aria-label": `${x.label}, ${format(x.value)}, ${cento(x)}`, title: x.label, onClick: () => escolhe(k), style: { ...style, "--c": x.cor }, "data-miuda": (tipo === "blocks" ? p[2] < 0.2 || p[3] < 0.3 : p.r < 34) || void 0, children: tipo === "blocks" ? /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsxs("span", { className: "ob-blocos__alto", children: [
          /* @__PURE__ */ jsx(Desenho, { nome: x.icon, size: 20 }),
          k === i && /* @__PURE__ */ jsx(Desenho, { nome: "check" })
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx("b", { className: "ob-num", children: cento(x) }),
          /* @__PURE__ */ jsx("small", { children: x.label })
        ] })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Desenho, { nome: x.icon, size: p.r > 44 ? 22 : 18 }),
        /* @__PURE__ */ jsx("b", { className: "ob-num", children: cento(x) })
      ] }) }, x.id);
    }) }),
    /* @__PURE__ */ jsxs("p", { className: "ob-parte__diz", role: "status", children: [
      /* @__PURE__ */ jsx("i", { style: { background: um.cor }, "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("b", { children: um.label }),
      ": ",
      t("aui.share.of", { amount: format(um.value), total: format(total) })
    ] })
  ] });
}
export function ShareChart({ parts, variant = "ring", value, defaultValue, onChange, label, format = numero, className, ...rest }) {
  useLocale();
  const l = reparte(parts, t("aui.share.others")), total = l.reduce((a, x) => a + x.value, 0), [v, setV] = useValor(value, defaultValue, onChange), qual = l.findIndex((x) => x.id === v), i = Math.max(0, qual);
  const comum = { l, i, format, parte: (x) => total ? x.value / total : 0, escolhe: (k) => setV(l[k].id) };
  return /* @__PURE__ */ jsx("div", { ...rest, role: "group", "aria-label": label, className: classes("ob-parte", className), children: !total ? /* @__PURE__ */ jsx("p", { className: "ob-parte__diz", children: t("aui.trend.empty") }) : variant === "ring" ? /* @__PURE__ */ jsx(Rosca, { ...comum }) : /* @__PURE__ */ jsx(Soltas, { ...comum, total, tipo: variant }) });
}
