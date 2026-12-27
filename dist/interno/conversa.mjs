"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Envia, Gaveta, junta } from "../interno/miudos.mjs";
import { quieto } from "../interno/movimento.mjs";
function Balao({ de, quem, nova, children }) {
  const [entra] = useState(nova);
  return /* @__PURE__ */ jsxs("div", { className: "ob-conversa__balao", "data-de": de, "data-entra": entra || void 0, children: [
    /* @__PURE__ */ jsxs("span", { className: "ob-sr", children: [
      quem,
      " "
    ] }),
    children
  ] });
}
export function Conversation({ messages, onSend, waiting = false, theirName, label, suggestions = [], onDictate, dictating = false, value, defaultValue = "", onChange, placeholder, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [dentro, setDentro] = useState(defaultValue), texto = value ?? dentro, atual = useRef(texto);
  const [ocupado, setOcupado] = useState(false), [falhou, setFalhou] = useState(false), [pronta, setPronta] = useState(false);
  const rola = useRef(null), campo = useRef(null), envio = useRef(null), preso = useRef(false), colado = useRef(true), topo = useRef(0), antes = useRef(null);
  useEffect(() => {
    atual.current = texto;
  });
  useEffect(() => setPronta(true), []);
  const escreve = (v) => {
    atual.current = v;
    if (value === void 0) setDentro(v);
    onChange?.(v);
  };
  const ultima = messages.at(-1), marca = messages.length + "|" + (ultima?.id ?? "") + "|" + waiting;
  useLayoutEffect(() => {
    const el = rola.current, nova = antes.current !== null && antes.current !== marca, minha = nova && ultima?.from === "me" && antes.current.split("|")[1] !== String(ultima.id);
    if (colado.current || minha) {
      colado.current = true;
      el.scrollTo({ top: el.scrollHeight, behavior: nova && !quieto() ? "smooth" : "auto" });
    }
    antes.current = marca;
  });
  const aoRolar = (e) => {
    const el = e.currentTarget, noFim = el.scrollHeight - el.clientHeight - el.scrollTop < 24;
    if (noFim) colado.current = true;
    else if (el.scrollTop < topo.current) colado.current = false;
    topo.current = el.scrollTop;
  };
  const envia = async (mensagem) => {
    const vai = mensagem.trim();
    if (!vai || preso.current || disabled) return;
    preso.current = true;
    setFalhou(false);
    escreve("");
    try {
      const r = onSend(vai);
      if (typeof r?.then === "function") {
        setOcupado(true);
        await r;
      }
    } catch {
      escreve([vai, atual.current].filter(Boolean).join(" "));
      setFalhou(true);
    } finally {
      preso.current = false;
      setOcupado(false);
    }
  };
  const vazio = !texto.trim();
  return /* @__PURE__ */ jsxs("div", { className: ["ob-conversa", className].filter(Boolean).join(" "), style, children: [
    /* @__PURE__ */ jsxs("div", { ref: rola, className: "ob-conversa__rola", role: "log", "aria-label": label ?? t("aui.chat.label"), tabIndex: 0, onScroll: aoRolar, children: [
      messages.map((m) => /* @__PURE__ */ jsx(Balao, { de: m.from, nova: pronta, quem: m.from === "me" ? t("aui.chat.mine") : theirName ? theirName + ":" : t("aui.chat.theirs"), children: m.text }, m.id)),
      waiting && /* @__PURE__ */ jsxs("div", { className: "ob-conversa__balao", "data-de": "them", "data-entra": pronta || void 0, children: [
        /* @__PURE__ */ jsx("span", { className: "ob-sr", children: t("aui.chat.waiting") }),
        /* @__PURE__ */ jsxs("span", { className: "ob-conversa__espera", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {})
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: falhou ? t("aui.chat.failed") : "" }),
    /* @__PURE__ */ jsx(Gaveta, { erro: falhou ? t("aui.chat.failed") : null, children: /* @__PURE__ */ jsxs("form", { className: "ob-pede__campo ob-conversa__campo", onSubmit: (e) => {
      e.preventDefault();
      if (vazio) return;
      envia(texto);
      campo.current.focus({ preventScroll: true });
    }, children: [
      /* @__PURE__ */ jsx("input", { ...rest, disabled, ref: junta(campo, ref), type: "text", autoComplete: "off", enterKeyHint: "send", "aria-invalid": falhou || void 0, "aria-label": t("aui.chat.message"), placeholder: placeholder ?? t("aui.chat.placeholder"), value: texto, onChange: (e) => {
        setFalhou(false);
        escreve(e.target.value);
      } }),
      /* @__PURE__ */ jsx(Envia, { botao: envio, rotulo: t("aui.chat.send"), vazio, parado: disabled || vazio || ocupado, espera: ocupado, onDictate, dictating, disabled })
    ] }) }),
    suggestions.length > 0 && /* @__PURE__ */ jsx("div", { className: "ob-pede__ideias", children: suggestions.map((s) => /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled, onClick: () => {
      envio.current.focus({ preventScroll: true });
      envia(s);
    }, children: s }, s)) })
  ] });
}
