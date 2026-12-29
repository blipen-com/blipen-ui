"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from "react";
import { Avatar } from "../itens/avatar.mjs";
import { classes, Sulco, useValor } from "../interno/gesto.mjs";
import { isRtl, t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
import { quieto } from "../interno/movimento.mjs";
export function PersonPicker({ people, value, defaultValue, onChange, onOther, otherLabel, label, disabled = false, className, ...rest }) {
  useLocale();
  const [qual, muda] = useValor(value, defaultValue, onChange), fila = useRef(null), abriu = useRef(false);
  const tem = people.some((p) => p.id === qual);
  useLayoutEffect(() => {
    const f = fila.current, b = f.querySelector('[aria-checked="true"]'), suave = abriu.current && !quieto();
    abriu.current = true;
    if (!b) return;
    const c = f.getBoundingClientRect(), r = b.getBoundingClientRect(), folga = 28, anda = r.left < c.left + folga ? r.left - c.left - folga : r.right > c.right - folga ? r.right - c.right + folga : 0;
    if (anda) f.scrollBy({ left: anda, behavior: suave ? "smooth" : "instant" });
  }, [qual, people.length]);
  const teclas = (e) => {
    const lado = isRtl() ? -1 : 1, passo = { ArrowRight: lado, ArrowDown: 1, ArrowLeft: -lado, ArrowUp: -1 }[e.key], botoes = [...e.currentTarget.children].filter((b) => b.matches("button")), i = botoes.indexOf(e.target);
    const vai = e.key === "Home" ? 0 : e.key === "End" ? people.length - 1 : passo ? (i + passo + people.length) % people.length : -1;
    if (i < 0 || vai < 0) return;
    e.preventDefault();
    muda(people[vai].id);
    botoes[vai].focus({ preventScroll: true });
  };
  return /* @__PURE__ */ jsxs("div", { ...rest, ref: fila, className: classes("ob-rostos", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-rostos__lista", role: "radiogroup", "aria-label": label ?? t("aui.person.label"), "aria-disabled": disabled || void 0, style: { "--quantas": people.length }, onKeyDown: teclas, children: [
      /* @__PURE__ */ jsx(Sulco, {}),
      people.map((p, i) => {
        const sim = p.id === qual;
        return /* @__PURE__ */ jsxs("button", { type: "button", role: "radio", "aria-checked": sim, "aria-label": p.name, tabIndex: sim || !tem && !i ? 0 : -1, disabled, onClick: () => muda(p.id), children: [
          /* @__PURE__ */ jsx("span", { className: "ob-rostos__moeda", "data-uso": sim || void 0, "data-flight": sim ? "to" : void 0, "aria-hidden": "true", children: /* @__PURE__ */ jsx(Avatar, { name: p.name, src: p.src, seed: p.seed, size: 40 }) }),
          /* @__PURE__ */ jsx("span", { className: "ob-rostos__nome", children: p.shortName ?? p.name.trim().split(/\s+/)[0] })
        ] }, p.id);
      })
    ] }),
    onOther && /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-rostos__outra", "aria-label": otherLabel ?? t("aui.person.otherLabel"), disabled, onClick: onOther, children: [
      /* @__PURE__ */ jsx("span", { className: "ob-rostos__moeda", children: /* @__PURE__ */ jsx(Desenho, { nome: "plus", size: 20 }) }),
      /* @__PURE__ */ jsx("span", { className: "ob-rostos__nome", children: otherLabel ?? t("aui.person.other") })
    ] })
  ] });
}
