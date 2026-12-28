"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { createElement } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { Abre, Sulco, classes, useFora, useValor } from "../interno/gesto.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
import { quieto } from "../interno/movimento.mjs";
import { TabItem } from "../pecas/TabItem.mjs";
const CHEGA = 320;
export function DockBar({ items, value, defaultValue, onChange, actions = [], label, actionsLabel, open, defaultOpen = false, onOpenChange, className, ...rest }) {
  useLocale();
  const [aba, setAba] = useValor(value, defaultValue ?? items[0]?.id, onChange), [aberto, setAberto] = useValor(open, defaultOpen, onOpenChange);
  const [mira, setMira] = useState(null), [toca, setToca] = useState(null), eu = useRef(null), mais = useRef(null), relogio = useRef(0), id = useId(), nome = actionsLabel ?? t("aui.dock.create");
  useEffect(() => () => clearTimeout(relogio.current), []);
  useEffect(() => {
    if (!aberto) {
      setMira(null);
      setToca(null);
    }
  }, [aberto]);
  const fecha = () => {
    clearTimeout(relogio.current);
    setAberto(false);
  };
  useFora(aberto, eu, (tecla) => {
    fecha();
    if (tecla) mais.current?.focus();
  });
  const faz = (x) => {
    if (toca !== null) return;
    setMira(x.id);
    setToca(x.id);
    relogio.current = setTimeout(() => {
      setAberto(false);
      mais.current?.focus({ preventScroll: true });
      x.onSelect?.();
    }, quieto() ? 0 : CHEGA);
  };
  const olha = (x) => {
    if (toca === null) setMira(x.id);
  };
  return /* @__PURE__ */ jsxs("div", { ...rest, ref: eu, className: classes("ob-doca", className), "data-abre": aberto || void 0, children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-doca__barra", children: [
      actions.length > 0 && /* @__PURE__ */ jsx(Abre, { aberto, id, children: /* @__PURE__ */ jsxs("div", { className: "ob-doca__itens", role: "group", "aria-label": nome, onPointerLeave: () => {
        if (toca === null) setMira(null);
      }, children: [
        /* @__PURE__ */ jsx(Sulco, { funda: toca !== null }),
        actions.map((x, i) => /* @__PURE__ */ jsxs("button", { type: "button", "data-uso": mira === x.id || void 0, "data-toca": toca === x.id || void 0, style: { "--i": i }, onPointerEnter: () => olha(x), onPointerDown: () => olha(x), onFocus: (e) => {
          if (e.currentTarget.matches(":focus-visible")) olha(x);
        }, onClick: () => faz(x), children: [
          /* @__PURE__ */ jsx("span", { className: "ob-doca__icone", children: /* @__PURE__ */ jsx(Desenho, { nome: x.icon, size: 20 }) }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("b", { children: x.label }),
            x.description && /* @__PURE__ */ jsx("small", { children: x.description })
          ] })
        ] }, x.id))
      ] }) }),
      /* @__PURE__ */ jsx("nav", { className: "ob-tabbar", "aria-label": label, children: items.map(({ id: k, icon, label: texto, badge, ...x }) => /* @__PURE__ */ createElement(TabItem, { ...x, key: k, icon, label: texto, badge, current: k === aba, onClick: (e) => {
        x.onClick?.(e);
        setAba(k);
        if (aberto) fecha();
      } })) })
    ] }),
    actions.length > 0 && /* @__PURE__ */ jsx("button", { ref: mais, type: "button", className: "ob-doca__mais", "aria-label": aberto ? t("aui.close") : nome, "aria-expanded": aberto, "aria-controls": id, onClick: () => aberto ? fecha() : setAberto(true), children: /* @__PURE__ */ jsx(Desenho, { nome: "plus", size: 24 }) })
  ] });
}
