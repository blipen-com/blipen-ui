"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { Desenho } from "../interno/miudos.mjs";
export function vao(i, total, porLinha) {
  const sobra = total % porLinha, solto = porLinha === 3 && sobra === 1 && total > 1 ? 4 : sobra;
  return i < total - solto ? 6 / porLinha : solto === 1 ? 6 : 3;
}
export function FeatureGrid({ items, label, className, ...rest }) {
  const grandes = items.filter((x) => x.main), miudos = items.filter((x) => !x.main);
  const linha = (x, i, l, grande) => /* @__PURE__ */ jsxs("li", { "data-grande": grande || void 0, style: { "--vao": vao(i, l.length, grande ? 3 : 2) }, children: [
    /* @__PURE__ */ jsx(Desenho, { nome: x.icon, size: grande ? 24 : 16 }),
    /* @__PURE__ */ jsx("span", { children: x.label })
  ] }, x.id ?? x.label);
  return /* @__PURE__ */ jsx("div", { ...rest, className: ["ob-incluido", className].filter(Boolean).join(" "), children: /* @__PURE__ */ jsxs("ul", { role: "list", "aria-label": label, children: [
    grandes.map((x, i, l) => linha(x, i, l, true)),
    miudos.map((x, i, l) => linha(x, i, l, false))
  ] }) });
}
