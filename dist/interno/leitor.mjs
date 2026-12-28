"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import { Button } from "../itens/button.mjs";
import { classes } from "../interno/gesto.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
export function CodeScanner({ state = "scanning", stream, children, hint, foundText, onType, typeLabel, onSettings, blockedTitle, blockedText, className, ...rest }) {
  useLocale();
  const video = useRef(null), leu = state === "found";
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.srcObject = stream ?? null;
    return () => {
      v.srcObject = null;
    };
  }, [stream, state === "blocked"]);
  const digita = onType && /* @__PURE__ */ jsx(Button, { size: state === "blocked" ? "md" : "sm", variant: "secondary", onClick: onType, children: typeLabel ?? t("aui.scan.type") });
  if (state === "blocked") return /* @__PURE__ */ jsxs("div", { ...rest, className: classes("ob-leitor", className), "data-estado": state, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-prazo__icone", children: /* @__PURE__ */ jsx(Desenho, { nome: "camera", size: 28 }) }),
    /* @__PURE__ */ jsx("h3", { children: blockedTitle ?? t("aui.scan.blocked") }),
    /* @__PURE__ */ jsx("p", { children: blockedText ?? t(onType ? "aui.scan.blockedType" : "aui.scan.blockedText") }),
    (onSettings || onType) && /* @__PURE__ */ jsxs("div", { className: "ob-leitor__pe", children: [
      onSettings && /* @__PURE__ */ jsx(Button, { onClick: onSettings, children: t("aui.scan.settings") }),
      digita
    ] })
  ] });
  return /* @__PURE__ */ jsxs("div", { ...rest, className: classes("ob-leitor", className), "data-estado": state, children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-leitor__janela", children: [
      /* @__PURE__ */ jsx("div", { className: "ob-leitor__camera", "aria-hidden": "true", children: children ?? /* @__PURE__ */ jsx("video", { ref: video, autoPlay: true, muted: true, playsInline: true, tabIndex: -1 }) }),
      leu ? /* @__PURE__ */ jsx("span", { className: "ob-leitor__ok", children: /* @__PURE__ */ jsx(Desenho, { nome: "check", size: 30 }) }) : /* @__PURE__ */ jsx("span", { className: "ob-leitor__varre", "aria-hidden": "true", children: /* @__PURE__ */ jsx("i", {}) })
    ] }),
    /* @__PURE__ */ jsx("p", { role: "status", children: leu ? /* @__PURE__ */ jsx("b", { children: foundText ?? t("aui.scan.found") }) : hint ?? t("aui.scan.hint") }),
    digita && /* @__PURE__ */ jsx("div", { className: "ob-leitor__pe", children: digita })
  ] });
}
