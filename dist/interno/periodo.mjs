"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "../itens/button.mjs";
import { IconButton } from "../itens/icon-button.mjs";
import { Popover } from "../itens/popover.mjs";
import { ICONS } from "../interno/icones.mjs";
import { isRtl, t, useLocale } from "../interno/idiomas.mjs";
import { useEntraEmFoco } from "../interno/movimento.mjs";
const Desenho = ({ nome }) => /* @__PURE__ */ jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: ICONS[nome]() });
const semAviso = () => () => {
}, useNoServidor = () => useSyncExternalStore(semAviso, () => false, () => true);
export const paraMes = (texto) => {
  const p = typeof texto === "string" && /^(\d{4})-(0[1-9]|1[0-2])$/.exec(texto);
  return p ? p[1] * 12 + (p[2] - 1) : null;
};
export const mesEmTexto = (n) => String(Math.floor(n / 12)).padStart(4, "0") + "-" + String(n % 12 + 1).padStart(2, "0");
const agora = () => {
  const d = /* @__PURE__ */ new Date();
  return d.getFullYear() * 12 + d.getMonth();
};
export function PeriodPicker({ value, defaultValue, onChange, min, max, label, align = "start", size = "md", disabled, defaultOpen = false, className, ...rest }) {
  const loc = useLocale(), servidor = useNoServidor();
  const [dentro, setDentro] = useState(defaultValue), [aberto, setAberto] = useState(defaultOpen);
  const escolhido = paraMes(value === void 0 ? dentro : value);
  const de = paraMes(min) ?? 0, ate = max === null ? Infinity : paraMes(max) ?? (servidor ? Infinity : agora());
  const cabe = (n) => Math.max(de, Math.min(ate, n));
  const [alvo, setAlvo] = useState(null), painel = useRef(null), botao = useRef(null), foca = useRef(false);
  const emUso = alvo ?? cabe(escolhido ?? (ate === Infinity ? servidor ? 24312 : agora() : ate)), ano = Math.floor(emUso / 12);
  const oAno = useEntraEmFoco(ano);
  const abre = (sim) => {
    setAlvo(null);
    foca.current = sim;
    setAberto(sim);
  };
  const anda = (n) => {
    foca.current = true;
    setAlvo(cabe(n));
  };
  useEffect(() => {
    if (foca.current && aberto) painel.current?.querySelector('.ob-periodo__mes[tabindex="0"]')?.focus({ preventScroll: true });
    foca.current = false;
  }, [aberto, emUso]);
  const escolhe = (n) => {
    if (n !== escolhido) {
      if (value === void 0) setDentro(mesEmTexto(n));
      onChange?.(mesEmTexto(n));
    }
    botao.current?.focus({ preventScroll: true });
    abre(false);
  };
  const aoTeclar = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const lado = isRtl(loc) ? -1 : 1, para = { ArrowLeft: emUso - lado, ArrowRight: emUso + lado, ArrowUp: emUso - 4, ArrowDown: emUso + 4, Home: ano * 12, End: ano * 12 + 11, PageUp: emUso - 12, PageDown: emUso + 12 }[e.key];
    if (para === void 0) return;
    e.preventDefault();
    anda(para);
  };
  const escreve = (n, opcoes) => new Intl.DateTimeFormat(loc, { timeZone: "UTC", ...opcoes }).format(Date.UTC(Math.floor(n / 12), n % 12, 1));
  const inteiro = (n) => {
    const s = escreve(n, { month: "long", year: "numeric" });
    return s.charAt(0).toLocaleUpperCase(loc) + s.slice(1);
  };
  const texto = escolhido === null ? t("aui.period.choose") : inteiro(escolhido);
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ob-periodo", className].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ jsx(Button, { ref: botao, variant: "secondary", size, disabled, "aria-haspopup": "dialog", "aria-expanded": aberto, "aria-label": label ? `${label}: ${texto}` : void 0, onClick: () => abre(!aberto), children: texto }),
    /* @__PURE__ */ jsxs(Popover, { ref: painel, open: aberto, onClose: () => abre(false), align, offset: 10, width: 300, focusOnOpen: false, "aria-label": label ?? t("aui.period.choose"), children: [
      /* @__PURE__ */ jsxs("div", { className: "ob-periodo__ano", children: [
        /* @__PURE__ */ jsx(IconButton, { size: "sm", className: "ob-periodo__volta", icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t("aui.period.prevYear"), disabled: ano * 12 <= de, onClick: () => setAlvo(cabe(emUso - 12)) }),
        /* @__PURE__ */ jsx("span", { ref: oAno, "aria-live": "polite", children: ano }),
        /* @__PURE__ */ jsx(IconButton, { size: "sm", className: "ob-periodo__segue", icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t("aui.period.nextYear"), disabled: ano * 12 + 12 > ate, onClick: () => setAlvo(cabe(emUso + 12)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ob-periodo__meses", role: "group", "aria-label": t("aui.period.months", { year: ano }), onKeyDown: aoTeclar, children: Array.from({ length: 12 }, (_, i) => {
        const n = ano * 12 + i;
        return /* @__PURE__ */ jsx("button", { type: "button", className: "ob-periodo__mes", tabIndex: n === emUso ? 0 : -1, disabled: n < de || n > ate, "aria-pressed": n === escolhido, "aria-label": inteiro(n), onClick: () => escolhe(n), children: escreve(n, { month: "short" }).replace(/\.$/, "") }, i);
      }) })
    ] })
  ] });
}
