"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
export function LoadMore({ onMore, hasMore, count, total, label, retryLabel, errorText, countText, addedText, endText, className, ...rest }) {
  useLocale();
  const [buscando, setBuscando] = useState(false), [falha, setFalha] = useState(null), [dito, setDito] = useState("");
  const preso = useRef(false), antes = useRef(null), noBotao = useRef(false), fim = useRef(null);
  const busca = async () => {
    if (preso.current) return;
    preso.current = true;
    antes.current = count;
    setDito("");
    setBuscando(true);
    try {
      await onMore();
      setFalha(null);
    } catch (erro2) {
      antes.current = null;
      setFalha((f) => ({ erro: erro2, vez: (f?.vez ?? 0) + 1 }));
    } finally {
      preso.current = false;
      setBuscando(false);
    }
  };
  useEffect(() => {
    if (buscando || antes.current === null) return;
    const novas = count - antes.current;
    if (novas || !hasMore) antes.current = null;
    if (novas > 0) setDito(addedText?.(novas) ?? t("aui.more.added", { count: novas }));
  }, [buscando, count, hasMore]);
  useEffect(() => {
    if (hasMore || !noBotao.current) return;
    noBotao.current = false;
    fim.current?.focus({ preventScroll: true });
  }, [hasMore]);
  const erro = hasMore ? falha : null;
  const conta = !erro && total != null && (hasMore ? total > count : total === count);
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ob-mais", className].filter(Boolean).join(" "), "data-so": !erro && !conta || void 0, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: dito }),
    erro && /* @__PURE__ */ jsxs("p", { role: "alert", className: "ob-mais__falha", children: [
      /* @__PURE__ */ jsx(Desenho, { nome: "alert", size: 16 }),
      /* @__PURE__ */ jsx("span", { children: (typeof errorText === "function" ? errorText(erro.erro) : errorText) ?? t("aui.more.failed") })
    ] }, erro.vez),
    (conta || !hasMore) && /* @__PURE__ */ jsx("p", { ref: fim, tabIndex: hasMore ? void 0 : -1, className: conta ? "ob-mais__conta" : "ob-sr", children: conta ? countText?.(count, total) ?? t("aui.more.count", { count, total: formatNumber(total) }) : endText ?? t("aui.more.end") }),
    hasMore && /* @__PURE__ */ jsx(Button, { variant: "secondary", loading: buscando, onClick: busca, onFocus: () => {
      noBotao.current = true;
    }, onBlur: () => {
      noBotao.current = false;
    }, children: erro ? retryLabel ?? t("aui.action.retry") : label ?? t("aui.more.show") })
  ] });
}
