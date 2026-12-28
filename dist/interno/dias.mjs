"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { emMinutos, escreve } from "../interno/dia.mjs";
import { classes } from "../interno/gesto.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
export function DayList({ days, label, emptyText, format, titleAs: T = "h3", className, ...rest }) {
  useLocale();
  const vazia = days.every((d) => !d.items.length);
  return /* @__PURE__ */ jsx("div", { ...rest, role: label ? "group" : void 0, "aria-label": label, className: classes("ob-tempo", className), children: vazia ? /* @__PURE__ */ jsx("p", { children: emptyText ?? t("aui.nothingHere") }) : days.filter((d) => d.items.length).map((d) => /* @__PURE__ */ jsxs("section", { children: [
    /* @__PURE__ */ jsx(T, { children: d.label }),
    /* @__PURE__ */ jsx("ul", { role: "list", children: d.items.map((x, i) => {
      const min = emMinutos(x.time);
      return /* @__PURE__ */ jsxs("li", { "data-tom": x.tone, children: [
        /* @__PURE__ */ jsx("time", { className: "ob-num", dateTime: min === null ? void 0 : x.time.padStart(5, "0"), children: escreve(x.time, format, true) }),
        /* @__PURE__ */ jsx("i", { "aria-hidden": "true" }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx("b", { children: x.title }),
          x.detail && /* @__PURE__ */ jsx("small", { children: x.detail })
        ] }),
        x.value != null && /* @__PURE__ */ jsx("strong", { className: "ob-num", children: x.value })
      ] }, x.id ?? i);
    }) })
  ] }, d.id ?? d.label)) });
}
