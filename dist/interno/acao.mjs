"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho, Espera, Gaveta, junta } from "../interno/miudos.mjs";
export function ActionButton({ children, icon = "plus", onAction, onUndo, busyLabel, doneLabel, errorText, defaultDone = false, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [fase, setFase] = useState(defaultDone ? "feito" : "livre"), [erro, setErro] = useState(null), [mexeu, setMexeu] = useState(false);
  const caixa = useRef(null), botao = useRef(null), resposta = useRef(null), desfazer = useRef(null), preso = useRef(false), foca = useRef(false);
  const feito = fase === "feito" || fase === "desfaz";
  useEffect(() => {
    if (!foca.current) return;
    foca.current = false;
    (feito ? desfazer.current ?? resposta.current : botao.current)?.focus({ preventScroll: true });
  }, [feito]);
  const faz = async (acao, indo, depois) => {
    if (preso.current || disabled) return;
    preso.current = true;
    setMexeu(true);
    setErro(null);
    setFase(indo);
    try {
      await acao?.();
      foca.current = Boolean(caixa.current?.contains(document.activeElement));
      setFase(depois);
    } catch (e) {
      setErro((typeof errorText === "function" ? errorText(e) : errorText) ?? t("aui.ask.failed"));
      setFase(indo === "faz" ? "livre" : "feito");
    } finally {
      preso.current = false;
    }
  };
  const pronto = doneLabel ?? t("aui.ask.done"), fazendo = busyLabel ?? children, tenta = erro && !feito;
  const rotulo = feito ? pronto : fase === "faz" ? fazendo : tenta ? t("aui.action.retry") : children;
  const conteudo = /* @__PURE__ */ jsxs("span", { "data-entra": mexeu || void 0, children: [
    fase === "faz" ? /* @__PURE__ */ jsx(Espera, {}) : /* @__PURE__ */ jsx(Desenho, { nome: feito ? "check" : tenta ? "refresh" : icon }),
    /* @__PURE__ */ jsx("span", { children: rotulo })
  ] }, feito ? "feito" : fase + Boolean(tenta));
  return /* @__PURE__ */ jsxs("div", { ref: caixa, className: ["ob-acao", className].filter(Boolean).join(" "), style, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: erro ?? (!mexeu ? "" : fase === "faz" ? fazendo : fase === "feito" ? pronto : "") }),
    /* @__PURE__ */ jsx(Gaveta, { erro, children: /* @__PURE__ */ jsxs("div", { className: "ob-acao__linha", "data-feito": feito || void 0, children: [
      feito ? /* @__PURE__ */ jsx("div", { ref: resposta, className: "ob-acao__peca", "data-feito": "", tabIndex: -1, children: conteudo }) : /* @__PURE__ */ jsx("button", { ...rest, ref: junta(botao, ref), type: "button", className: "ob-acao__peca", disabled, "aria-busy": fase === "faz" || void 0, "aria-disabled": fase === "faz" || void 0, onClick: () => faz(onAction, "faz", "feito"), children: conteudo }),
      onUndo && /* @__PURE__ */ jsx("div", { className: "ob-acao__desfaz", children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { ref: desfazer, variant: "secondary", size: "lg", loading: fase === "desfaz", disabled, onClick: () => faz(onUndo, "desfaz", "livre"), children: t("aui.ask.undo") }) }) })
    ] }) })
  ] });
}
