"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useCorre } from "../interno/corre.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { ehNumero, numero } from "../interno/medida.mjs";
export function passagens(valores) {
  const taxas = valores.slice(1).map((v, i) => ehNumero(v) && ehNumero(valores[i]) && valores[i] > 0 ? v / valores[i] : null);
  const menor = Math.min(...taxas.filter((x) => x !== null));
  return { taxas, pior: menor < 1 ? taxas.indexOf(menor) : -1 };
}
function Etapa({ etapa, topo, taxa, pior, format }) {
  const tem = ehNumero(etapa.value), mostra = useCorre(tem ? etapa.value : null);
  const passa = taxa == null ? null : formatNumber(taxa, { style: "percent", maximumFractionDigits: 0 });
  return /* @__PURE__ */ jsxs("li", { children: [
    /* @__PURE__ */ jsx("strong", { children: tem ? format(mostra ?? etapa.value) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "—" }),
      /* @__PURE__ */ jsx("span", { className: "ob-sr", children: t("aui.noValue") })
    ] }) }),
    /* @__PURE__ */ jsx("span", { className: "ob-funil__tubo", "data-vazio": !(tem && etapa.value > 0) || void 0, style: { "--parte": tem && topo > 0 ? Math.max(0, etapa.value / topo) : 0 }, "aria-hidden": "true", children: /* @__PURE__ */ jsx("i", {}) }),
    /* @__PURE__ */ jsx("span", { className: "ob-funil__nome", children: etapa.label }),
    passa && /* @__PURE__ */ jsxs("span", { className: "ob-funil__passa", "data-pior": pior || void 0, children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: passa }),
      /* @__PURE__ */ jsx("span", { className: "ob-sr", children: t("aui.funnel.pass", { percent: passa }) })
    ] })
  ] });
}
export function StageFunnel({ stages, label, format = numero, unit, className, ...rest }) {
  useLocale();
  const valores = stages.map((x) => x.value), { taxas, pior } = passagens(valores), topo = Math.max(0, ...valores.filter(ehNumero));
  const perda = pior < 0 ? 0 : valores[pior] - valores[pior + 1], nome = typeof unit === "function" ? unit(perda) : unit;
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ob-funil", className].filter(Boolean).join(" "), role: "group", "aria-label": label, children: [
    /* @__PURE__ */ jsx("ol", { role: "list", style: { "--etapas": stages.length }, children: stages.map((x, i) => /* @__PURE__ */ jsx(Etapa, { etapa: x, topo, taxa: taxas[i], pior: i === pior, format }, x.id ?? i)) }),
    pior >= 0 && /* @__PURE__ */ jsxs("p", { children: [
      t("aui.funnel.loss"),
      " ",
      /* @__PURE__ */ jsx("b", { children: t("aui.funnel.step", { from: stages[pior].label, to: stages[pior + 1].label }) }),
      ", ",
      format(perda),
      nome ? " " + nome : ""
    ] })
  ] });
}
