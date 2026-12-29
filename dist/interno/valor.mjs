"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from "react";
import { useLinha } from "../interno/corre.mjs";
import { classes, useValor } from "../interno/gesto.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { frase, Gaveta } from "../interno/miudos.mjs";
const TETO = 9, MAIOR = 10 ** TETO - 1;
const limpa = (s) => String(s ?? "").replace(/\D/g, "").replace(/^0+/, "");
export function moedaNo(idioma, moeda) {
  const f = new Intl.NumberFormat(idioma, { style: "currency", currency: moeda }), casas = f.resolvedOptions().maximumFractionDigits, p = f.formatToParts(0).map((x) => x.type);
  const opcoes = { style: "currency", currency: moeda, numberingSystem: "latn" };
  return {
    casas,
    simbolo: f.formatToParts(0).find((x) => x.type === "currency").value,
    antes: p.indexOf("currency") < p.indexOf("integer"),
    numero: (v) => formatNumber(v / 10 ** casas, { minimumFractionDigits: casas, maximumFractionDigits: casas, numberingSystem: "latn" }),
    inteiro: (v) => formatNumber(v / 10 ** casas, opcoes),
    curto: (v) => formatNumber(v / 10 ** casas, { ...opcoes, trailingZeroDisplay: "stripIfInteger" })
  };
}
function Numero({ v, moeda }) {
  const [p, setP] = useState({ v, mexeu: false, desce: false });
  if (p.v !== v) setP({ v, mexeu: true, desce: v < p.v });
  const texto = moeda.numero(v), simbolo = /* @__PURE__ */ jsx("small", { children: moeda.simbolo });
  return /* @__PURE__ */ jsxs("span", { className: "ob-valor__numero", "data-flight": "from", "data-vazio": !v || void 0, "data-mexeu": p.mexeu || void 0, "data-desce": p.desce || void 0, style: { "--letras": texto.length + moeda.simbolo.length * 0.6 }, "aria-hidden": "true", children: [
    moeda.antes && simbolo,
    /* @__PURE__ */ jsx("span", { children: [...texto].map((c, i) => /* @__PURE__ */ jsx("i", { children: c }, texto.length - i + c)) }),
    !moeda.antes && simbolo
  ] });
}
const noFim = (e) => {
  const n = e.target, f = n.value.length;
  if (n.selectionEnd !== f || n.selectionStart !== f && n.selectionStart !== 0) n.setSelectionRange(f, f);
};
export function AmountField({ value, defaultValue = "", onChange, currency, balance, steps, label, error, disabled = false, className, style, ref, ...rest }) {
  const idioma = useLocale(), moeda = moedaNo(idioma, currency), id = useId(), barra = useRef(null);
  const [bruto, muda] = useValor(value, defaultValue, onChange), v = Number(limpa(bruto)), resta = balance - v;
  const poe = (n) => muda(n > 0 ? String(Math.min(MAIOR, n)) : "");
  useLinha(barra, balance > 0 ? Math.min(1, v / balance) : v ? 1 : 0, (el) => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }));
  const falha = error || (resta < 0 ? t("aui.amount.over", { amount: moeda.inteiro(balance) }) : null);
  return /* @__PURE__ */ jsxs("div", { className: classes("ob-valor", className), style, "data-disabled": disabled || void 0, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: falha }),
    /* @__PURE__ */ jsx(Gaveta, { erro: falha, children: /* @__PURE__ */ jsxs("div", { className: "ob-valor__campo", children: [
      /* @__PURE__ */ jsx(Numero, { v, moeda }),
      /* @__PURE__ */ jsx(
        "input",
        {
          ...rest,
          ref,
          type: "text",
          inputMode: "numeric",
          autoComplete: "off",
          disabled,
          "aria-label": label ?? t("aui.amount.label"),
          "aria-invalid": Boolean(falha) || void 0,
          "aria-describedby": id,
          value: moeda.numero(v),
          onChange: (e) => {
            const d = limpa(e.target.value);
            if (d.length <= TETO) muda(d);
          },
          onSelect: noFim
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "ob-valor__saldo", children: [
      /* @__PURE__ */ jsx("span", { ref: barra, className: "ob-barra__trilho", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("div", { id, children: [
        /* @__PURE__ */ jsx("span", { children: frase(resta < 0 ? "aui.amount.short" : "aui.amount.left", { amount: /* @__PURE__ */ jsx("b", { children: moeda.inteiro(Math.abs(resta)) }) }) }),
        " ",
        /* @__PURE__ */ jsx("span", { children: t("aui.amount.balance", { amount: moeda.inteiro(balance) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ob-valor__atalhos", children: [
      steps?.map((n) => /* @__PURE__ */ jsxs("button", { type: "button", disabled, "aria-label": t("aui.amount.add", { amount: moeda.curto(n) }), onClick: () => poe(v + n), children: [
        "+ ",
        moeda.curto(n)
      ] }, n)),
      /* @__PURE__ */ jsx("button", { type: "button", disabled: disabled || balance <= 0, "aria-label": t("aui.amount.allLabel"), onClick: () => poe(balance), children: t("aui.amount.all") })
    ] })
  ] });
}
