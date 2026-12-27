"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from "react";
import { DURA, useCorre, useLinha } from "../interno/corre.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { ehNumero, numero } from "../interno/medida.mjs";
import { quieto } from "../interno/movimento.mjs";
export const ordena = (itens) => [...itens].sort((a, b) => (ehNumero(b.value) ? b.value : -Infinity) - (ehNumero(a.value) ? a.value : -Infinity) || 0);
function Linha({ item, topo, primeiro, format }) {
  const barra = useRef(null), tem = ehNumero(item.value), mostra = useCorre(tem ? item.value : null);
  useLinha(barra, tem && topo > 0 ? Math.max(0, item.value / topo) : 0, (el) => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }));
  return /* @__PURE__ */ jsxs("li", { "data-id": item.id, "data-primeiro": primeiro || void 0, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-ranking__nome", children: item.label }),
    /* @__PURE__ */ jsx("span", { ref: barra, className: "ob-ranking__sulco", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx("b", { className: "ob-ranking__valor", children: tem ? format(mostra ?? item.value) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "—" }),
      /* @__PURE__ */ jsx("span", { className: "ob-sr", children: t("aui.noValue") })
    ] }) })
  ] });
}
export function RankBars({ items, label, format = numero, className, ...rest }) {
  useLocale();
  const lista = useRef(null), alturas = useRef(/* @__PURE__ */ new Map()), anda = useRef(/* @__PURE__ */ new Map());
  const ordem = ordena(items), topo = ehNumero(ordem[0]?.value) ? ordem[0].value : 0, chave = JSON.stringify(ordem.map((x) => x.id));
  useLayoutEffect(() => {
    const antes = alturas.current, depois = /* @__PURE__ */ new Map();
    for (const li of lista.current.children) {
      const id = li.dataset.id, novo = li.offsetTop;
      depois.set(id, novo);
      if (!antes.has(id) || quieto() || typeof li.animate !== "function") continue;
      const resto = parseFloat(getComputedStyle(li).translate.split(" ")[1]) || 0, de = antes.get(id) + resto - novo;
      anda.current.get(id)?.cancel();
      if (Math.abs(de) > 0.5) anda.current.set(id, li.animate([{ translate: `0 ${de}px` }, { translate: "0 0" }], { duration: DURA, easing: "cubic-bezier(0.5, 0, 0.2, 1)" }));
    }
    alturas.current = depois;
  }, [chave]);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => {
      alturas.current = new Map([...lista.current.children].map((li) => [li.dataset.id, li.offsetTop]));
    });
    ro.observe(lista.current);
    return () => ro.disconnect();
  }, []);
  return /* @__PURE__ */ jsx("ol", { ...rest, ref: lista, role: "list", "aria-label": label, className: ["ob-ranking", className].filter(Boolean).join(" "), children: ordem.map((x, i) => /* @__PURE__ */ jsx(Linha, { item: x, topo, primeiro: i === 0 && topo > 0, format }, x.id)) });
}
