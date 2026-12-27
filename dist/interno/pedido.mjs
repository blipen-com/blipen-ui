"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { useLinha } from "../interno/corre.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { ICONS } from "../interno/icones.mjs";
const Desenho = ({ nome }) => /* @__PURE__ */ jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: ICONS[nome]() });
function Espera() {
  const anel = useRef(null);
  useLinha(anel, "espera", () => ({ raio: 6.5, grosso: 2, centro: 9 }));
  return /* @__PURE__ */ jsx("span", { className: "ob-giro", "aria-hidden": "true", children: /* @__PURE__ */ jsx("span", { ref: anel, className: "ob-anel", style: { "--anel": "18px" } }) });
}
const junta = (...refs) => (el) => refs.forEach((r) => {
  if (typeof r === "function") r(el);
  else if (r) r.current = el;
});
export function AskBar({ onAsk, onApply, onUndo, onDiscard, suggestions = [], value, defaultValue = "", onChange, label, placeholder, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [dentro, setDentro] = useState(defaultValue), texto = value ?? dentro;
  const [fase, setFase] = useState("livre"), [resposta, setResposta] = useState(null), [ocupado, setOcupado] = useState(false), [falhou, setFalhou] = useState(false);
  const campo = useRef(null), envio = useRef(null), desfazer = useRef(null), corrente = useRef(null), foca = useRef(null), id = useId();
  const escreve = (v) => {
    if (value === void 0) setDentro(v);
    onChange?.(v);
  };
  const para = () => {
    corrente.current?.abort();
    corrente.current = null;
  };
  const vai = (f, r = null) => {
    setFase(f);
    setResposta(r);
    setFalhou(false);
  };
  useEffect(() => para, []);
  useEffect(() => {
    foca.current?.current?.focus({ preventScroll: true });
    foca.current = null;
  }, [fase]);
  const pede = async (pedido) => {
    if (!pedido.trim() || ocupado) return;
    para();
    const meu = corrente.current = new AbortController();
    vai("pensa");
    try {
      const r = await onAsk(pedido.trim(), { signal: meu.signal });
      if (meu.signal.aborted) return;
      if (typeof r === "string") vai("texto", { answer: r });
      else if (r?.changes?.length) vai("confere", r);
      else vai("texto", { answer: r?.answer ?? t("aui.ask.nothing") });
    } catch {
      if (!meu.signal.aborted) vai("texto", { answer: t("aui.ask.failed") });
    }
  };
  const faz = async (acao, depois) => {
    if (ocupado) return;
    setOcupado(true);
    setFalhou(false);
    try {
      await acao?.(resposta);
      depois();
    } catch {
      setFalhou(true);
    } finally {
      setOcupado(false);
    }
  };
  const aplica = () => faz(onApply, () => {
    foca.current = onUndo ? desfazer : campo;
    escreve("");
    vai("feito", resposta);
  });
  const desfaz = () => faz(onUndo, () => {
    foca.current = campo;
    vai("livre");
  });
  const descarta = () => {
    if (ocupado) return;
    foca.current = campo;
    onDiscard?.(resposta);
    vai("livre");
  };
  const aoTeclar = (e) => {
    if (e.key !== "Escape" || fase !== "pensa" && fase !== "confere" || ocupado) return;
    e.preventDefault();
    e.stopPropagation();
    if (fase === "confere") descarta();
    else {
      para();
      vai("livre");
    }
  };
  const mudas = resposta?.changes ?? [], pronto = resposta?.done ?? t("aui.ask.done"), semTexto = disabled || !texto.trim() || fase === "pensa";
  const dito = falhou ? t("aui.ask.failed") : fase === "pensa" ? t("aui.ask.thinking") : fase === "texto" ? resposta.answer : fase === "feito" ? pronto : fase === "confere" ? [t("aui.ask.review"), ...mudas.map((m) => `${m.label}: ${m.from != null ? m.from + " " + t("aui.ask.becomes") + " " : ""}${m.to}`)].join(". ") : "";
  return /* @__PURE__ */ jsxs("div", { className: ["ob-pede", className].filter(Boolean).join(" "), style, onKeyDown: aoTeclar, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: dito }),
    fase === "confere" && /* @__PURE__ */ jsxs("div", { className: "ob-pede__muda", role: "group", "aria-labelledby": id, children: [
      /* @__PURE__ */ jsx("h3", { id, children: t("aui.ask.review") }),
      /* @__PURE__ */ jsx("dl", { children: mudas.map((m, i) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: m.label }),
        /* @__PURE__ */ jsxs("dd", { children: [
          m.from != null && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("s", { children: m.from }),
            /* @__PURE__ */ jsxs("span", { className: "ob-sr", children: [
              " ",
              t("aui.ask.becomes"),
              " "
            ] })
          ] }),
          m.to
        ] })
      ] }, m.id ?? i)) }),
      falhou && /* @__PURE__ */ jsx("p", { children: t("aui.ask.failed") }),
      /* @__PURE__ */ jsxs("div", { className: "ob-pede__botoes", children: [
        /* @__PURE__ */ jsx(Button, { size: "md", loading: ocupado, onClick: aplica, children: t("aui.ask.apply") }),
        /* @__PURE__ */ jsx(Button, { size: "md", variant: "ghost", onClick: descarta, children: t("aui.ask.discard") })
      ] })
    ] }),
    (fase === "texto" || fase === "feito") && /* @__PURE__ */ jsxs("div", { className: "ob-pede__resposta", children: [
      /* @__PURE__ */ jsx("p", { children: falhou ? t("aui.ask.failed") : fase === "feito" ? pronto : resposta.answer }),
      fase === "feito" && onUndo && /* @__PURE__ */ jsx(Button, { ref: desfazer, size: "sm", variant: "secondary", loading: ocupado, onClick: desfaz, children: t("aui.ask.undo") })
    ] }),
    /* @__PURE__ */ jsxs("form", { className: "ob-pede__campo", onSubmit: (e) => {
      e.preventDefault();
      if (!semTexto) pede(texto);
    }, children: [
      /* @__PURE__ */ jsx(Desenho, { nome: "wand" }),
      /* @__PURE__ */ jsx("input", { ...rest, disabled, ref: junta(campo, ref), type: "text", autoComplete: "off", enterKeyHint: "send", "aria-label": label ?? t("aui.ask.label"), placeholder: placeholder ?? t("aui.ask.placeholder"), value: texto, onChange: (e) => escreve(e.target.value) }),
      /* @__PURE__ */ jsx("button", { ref: envio, type: "submit", className: "ob-pede__envia", "aria-label": t("aui.ask.send"), "aria-disabled": semTexto || void 0, children: fase === "pensa" ? /* @__PURE__ */ jsx(Espera, {}) : /* @__PURE__ */ jsx(Desenho, { nome: "arrow-right" }) })
    ] }),
    suggestions.length > 0 && fase !== "confere" && /* @__PURE__ */ jsx("div", { className: "ob-pede__ideias", children: suggestions.map((s) => /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled, onClick: () => {
      envio.current.focus({ preventScroll: true });
      escreve(s);
      pede(s);
    }, children: s }, s)) })
  ] });
}
