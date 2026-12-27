"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { Skeleton } from "../itens/skeleton.mjs";
import { ICONS } from "../interno/icones.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { comUnidade, ehNumero, numero } from "../interno/medida.mjs";
const Sinal = ({ rumo }) => /* @__PURE__ */ jsx("svg", { className: "ob-indicador__sinal", viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: ICONS[rumo === "same" ? "minus" : "arrow-right"]() });
const Lugar = ({ espera, largura, altura, children, ...rest }) => /* @__PURE__ */ jsxs("div", { ...rest, "data-espera": espera || void 0, children: [
  espera ? /* @__PURE__ */ jsx("div", { className: "ob-indicador__guarda", children }) : children,
  espera && /* @__PURE__ */ jsx(Skeleton, { className: "ob-indicador__esqueleto", width: largura, height: altura, "aria-hidden": "true" })
] });
export function StatCard({ label, value, change, changeUnit, period, betterWhen = "higher", chart, footer, loading = false, className, ...rest }) {
  useLocale();
  const id = useId();
  const vazio = value == null || value === "" || Number.isNaN(value);
  const texto = vazio ? "–" : typeof value === "number" ? numero(value) : String(value);
  const tamanho = texto.length > 15 ? "pequeno" : texto.length > 9 ? "medio" : void 0;
  const mudou = ehNumero(change);
  const rumo = !mudou || change === 0 ? "same" : change > 0 ? "up" : "down";
  const tom = rumo === "same" ? "neutro" : rumo === "up" === (betterWhen !== "lower") ? "bom" : "ruim";
  const temLinha = mudou || loading && (change !== void 0 || period != null);
  const quanto = mudou || loading ? comUnidade(Math.abs(mudou ? change : 10), changeUnit) : "";
  const parado = mudou && change === 0;
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ob-indicador", className].filter(Boolean).join(" "), role: "group", "aria-labelledby": id, children: [
    /* @__PURE__ */ jsx("p", { id, className: "ob-indicador__rotulo", children: label }),
    loading && /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: t("aui.loading") }),
    /* @__PURE__ */ jsx(Lugar, { espera: loading, largura: "min(96px, 60%)", altura: 24, className: "ob-indicador__valor", "data-tamanho": tamanho, children: vazio ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: texto }),
      /* @__PURE__ */ jsx("span", { className: "ob-sr", children: t("aui.noValue") })
    ] }) : texto }),
    temLinha && /* @__PURE__ */ jsxs(Lugar, { espera: loading, largura: "min(150px, 80%)", altura: 12, className: "ob-indicador__linha", children: [
      /* @__PURE__ */ jsxs("span", { className: "ob-indicador__mudanca", "data-tom": tom, "data-rumo": rumo, children: [
        /* @__PURE__ */ jsx(Sinal, { rumo }),
        parado ? t("aui.change.same") : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: quanto }),
          /* @__PURE__ */ jsx("span", { className: "ob-sr", children: t("aui.change." + rumo, { amount: quanto }) })
        ] })
      ] }),
      period != null && /* @__PURE__ */ jsxs(Fragment, { children: [
        " ",
        /* @__PURE__ */ jsx("span", { children: period })
      ] })
    ] }),
    chart != null && /* @__PURE__ */ jsx(Lugar, { espera: loading, largura: "100%", altura: 10, className: "ob-indicador__grafico", children: chart }),
    footer != null && /* @__PURE__ */ jsx("div", { className: "ob-indicador__pe", children: footer })
  ] });
}
