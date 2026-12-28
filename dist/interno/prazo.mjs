"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { classes } from "../interno/gesto.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho, Gaveta } from "../interno/miudos.mjs";
const curto = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
export function TimedRequest({ title, text, actions, seconds, left = seconds, urgentAt = 20, onExpire, expiredTitle, expiredText, errorText, titleAs: T = "h2", className, ...rest }) {
  useLocale();
  const [s, setS] = useState(Math.ceil(left)), [feito, setFeito] = useState(null), [indo, setIndo] = useState(null), [erro, setErro] = useState(null), acabou = !feito && !indo && s <= 0, vence = useRef(onExpire), eu = useRef(null), foca = useRef(false);
  useEffect(() => {
    vence.current = onExpire;
  });
  useEffect(() => {
    if (acabou) vence.current?.();
  }, [acabou]);
  useEffect(() => {
    setS(Math.max(0, Math.ceil(left)));
    if (feito) return;
    const fim2 = Date.now() + left * 1e3, conta = () => {
      const r = Math.max(0, Math.ceil((fim2 - Date.now()) / 1e3));
      setS(r);
      if (!r) clearInterval(id);
    }, id = setInterval(conta, 250);
    return () => clearInterval(id);
  }, [left, Boolean(feito)]);
  useEffect(() => {
    if ((feito || acabou) && foca.current) eu.current.focus({ preventScroll: true });
  }, [feito, acabou]);
  const responde = async (a) => {
    if (indo) return;
    setIndo(a.id);
    setErro(null);
    try {
      await a.onSelect?.();
      foca.current = eu.current?.contains(document.activeElement);
      setFeito(a);
    } catch (e) {
      setErro((typeof errorText === "function" ? errorText(e) : errorText) ?? t("aui.ask.failed"));
    } finally {
      setIndo(null);
    }
  };
  const fim = feito || acabou, pressa = !fim && s <= urgentAt;
  const diz = feito ? { titulo: feito.doneTitle ?? feito.label, texto: feito.doneText } : acabou ? { titulo: expiredTitle ?? t("aui.timed.expired"), texto: expiredText } : { titulo: title, texto: text };
  return /* @__PURE__ */ jsxs("section", { ...rest, ref: eu, tabIndex: -1, "aria-label": rest["aria-label"] ?? (typeof title === "string" ? title : void 0), className: classes("ob-prazo", className), "data-pressa": pressa || void 0, children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-prazo__alto", "data-fim": fim ? "" : void 0, children: [
      fim ? /* @__PURE__ */ jsx("span", { className: "ob-prazo__icone", children: /* @__PURE__ */ jsx(Desenho, { nome: feito ? "check" : "history", size: 28 }) }) : /* @__PURE__ */ jsxs("span", { className: "ob-prazo__anel", role: "timer", "aria-label": t("aui.timed.left", { count: s }), children: [
        /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 100 100", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("circle", { cx: "50", cy: "50", r: "43" }),
          /* @__PURE__ */ jsx("circle", { cx: "50", cy: "50", r: "43", pathLength: "1", strokeDasharray: `${Math.min(1, s / seconds).toFixed(4)} 2` })
        ] }),
        /* @__PURE__ */ jsx("b", { className: "ob-num", children: curto(s) })
      ] }),
      /* @__PURE__ */ jsx(T, { children: diz.titulo }),
      diz.texto && /* @__PURE__ */ jsx("p", { children: diz.texto })
    ] }, fim ? "fim" : "pede"),
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: erro ?? (fim ? [diz.titulo, diz.texto].filter((x) => typeof x === "string").join(". ") : pressa ? t("aui.timed.left", { count: urgentAt }) : "") }),
    !fim && /* @__PURE__ */ jsx(Gaveta, { erro, children: /* @__PURE__ */ jsx("div", { className: "ob-prazo__acoes", children: actions.map((a) => /* @__PURE__ */ jsx(Button, { size: "lg", variant: a.main ? "primary" : a.danger ? "destructive" : "secondary", loading: indo === a.id, disabled: Boolean(indo) && indo !== a.id, icon: a.icon && /* @__PURE__ */ jsx(Desenho, { nome: a.icon }), onClick: () => responde(a), children: a.label }, a.id)) }) })
  ] });
}
