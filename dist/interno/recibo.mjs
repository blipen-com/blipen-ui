"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { classes } from "../interno/gesto.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
const ESTADOS = ["done", "pending", "failed"];
export function Receipt({ status = "done", statusLabel, title, detail, rows = [], copyable = true, onRetry, actions, className, ...rest }) {
  useLocale();
  const estado = ESTADOS.includes(status) ? status : "done", diz = statusLabel ?? t("aui.receipt." + estado);
  const [copiou, setCopiou] = useState(null), [tenta, setTenta] = useState(false), [dito, setDito] = useState(""), relogio = useRef(0), antes = useRef(estado), vivo = useRef(true);
  useEffect(() => {
    vivo.current = true;
    return () => {
      vivo.current = false;
      clearTimeout(relogio.current);
    };
  }, []);
  useEffect(() => {
    if (antes.current !== estado) {
      antes.current = estado;
      setCopiou(null);
      setDito([diz, title].join(": "));
    }
  }, [estado]);
  const copia = async () => {
    let foi = true;
    try {
      await navigator.clipboard.writeText([`${diz}: ${title}`, detail, ...rows.map((r) => `${r.label}: ${r.value}`)].filter(Boolean).join("\n"));
    } catch {
      foi = false;
    }
    if (!vivo.current) return;
    setCopiou(foi);
    setDito(t(foi ? "aui.copied" : "aui.receipt.copyFailed"));
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => {
      setCopiou(null);
      setDito("");
    }, 1800);
  };
  const denovo = async () => {
    if (tenta) return;
    setTenta(true);
    setDito("");
    try {
      await onRetry();
    } catch {
      if (vivo.current) setDito([diz, title].join(": "));
    } finally {
      if (vivo.current) setTenta(false);
    }
  };
  const falhou = estado === "failed";
  return /* @__PURE__ */ jsxs("section", { "aria-label": t("aui.receipt.label"), ...rest, className: classes("ob-recibo", className), "data-estado": estado, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: dito }),
    /* @__PURE__ */ jsx("div", { className: "ob-recibo__fenda", children: /* @__PURE__ */ jsx("div", { className: "ob-recibo__sai", children: /* @__PURE__ */ jsx("div", { className: "ob-recibo__papel", children: /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("div", { className: "ob-recibo__alto", children: [
        /* @__PURE__ */ jsx("span", { children: diz }),
        /* @__PURE__ */ jsx("strong", { children: title }),
        detail && /* @__PURE__ */ jsx("p", { children: detail })
      ] }),
      rows.length > 0 && /* @__PURE__ */ jsx("dl", { children: rows.map((r) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: r.label }),
        /* @__PURE__ */ jsx("dd", { children: r.value })
      ] }, r.id ?? r.label)) })
    ] }) }, estado) }) }),
    ((falhou ? onRetry : copyable) || actions) && /* @__PURE__ */ jsxs("div", { className: "ob-recibo__pe", children: [
      falhou ? onRetry && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", icon: /* @__PURE__ */ jsx(Desenho, { nome: "refresh", size: 14 }), loading: tenta, onClick: denovo, children: t("aui.action.retry") }) : copyable && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", icon: /* @__PURE__ */ jsx(Desenho, { nome: copiou ? "check" : "copy", size: 14 }), onClick: copia, children: copiou === null ? t("aui.receipt.copy") : t(copiou ? "aui.copied" : "aui.receipt.copyFailed") }),
      actions
    ] })
  ] });
}
