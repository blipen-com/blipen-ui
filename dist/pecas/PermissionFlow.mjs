"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Button } from "../pecas/Button.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { NextButton } from "../pecas/NextButton.mjs";
import { PermissionDial } from "../pecas/PermissionDial.mjs";
import { PermissionRow } from "../pecas/PermissionRow.mjs";
import { StepDots } from "../pecas/StepDots.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { t, useLocale } from "../interno/idiomas.mjs";
import { useLayoutEffect, useRef, useState } from "react";
import { useMudou } from "../interno/useMudou.mjs";
function PermissionFlow({ steps, granted, defaultGranted = [], defaultStep = 1, onChange, onRequest, onSkip, onDone, doneTitle, doneText, className, style, "aria-label": nome }) {
  useLocale();
  const total = steps.length;
  const [dentro, setDentro] = useState(defaultGranted), [etapa, setEtapa] = useState(defaultStep), [pedindo, setPedindo] = useState([]), [negadas, setNegadas] = useState([]);
  const dadas = granted ?? dentro, ultimas = useRef(dadas), pedidos = useRef(/* @__PURE__ */ new Set());
  useLayoutEffect(() => {
    ultimas.current = dadas;
  }, [dadas]);
  const vez = Math.max(1, Math.min(total + 1, etapa)), fim = vez > total, mudou = useMudou(vez);
  const grava = (id, sim) => {
    const novas = ultimas.current.filter((x) => x !== id).concat(sim ? id : []);
    if (granted === void 0) {
      ultimas.current = novas;
      setDentro(novas);
    }
    onChange?.(novas);
  };
  const muda = async (id, sim) => {
    if (!sim || !onRequest) return grava(id, sim);
    if (pedidos.current.has(id)) return;
    pedidos.current.add(id);
    setPedindo([...pedidos.current]);
    setNegadas((n) => n.filter((x) => x !== id));
    let deixou = false;
    try {
      deixou = await onRequest(id) === true;
    } catch {
    }
    pedidos.current.delete(id);
    setPedindo([...pedidos.current]);
    if (deixou) grava(id, true);
    else setNegadas((n) => [...n, id]);
  };
  const titulo = fim ? doneTitle ?? t("aui.perm.allSet") : steps[vez - 1].title, onde = fim ? t("aui.perm.done") : t("aui.step", { step: vez, total });
  return /* @__PURE__ */ jsxs("section", { className: ["ob-fluxo", className].filter(Boolean).join(" "), "aria-label": nome ?? t("aui.perm.label"), style: { ...style, "--passo": vez - 1 }, children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-fluxo__topo", children: [
      /* @__PURE__ */ jsx("span", { className: "ob-fluxo__conta", "data-entra": mudou || void 0, "aria-hidden": "true", children: onde }, onde),
      /* @__PURE__ */ jsxs("span", { className: "ob-sr", role: "status", children: [
        onde + ". ",
        titulo
      ] }),
      onSkip && !fim && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: () => onSkip(dadas), children: t("aui.perm.skip") })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ob-fluxo__trilho", children: [
      steps.map((s, i) => /* @__PURE__ */ jsxs("div", { className: "ob-fluxo__etapa", "data-fora": i !== vez - 1 || void 0, children: [
        /* @__PURE__ */ jsx(PermissionDial, { icon: s.icon, on: dadas.includes(s.id), denied: negadas.includes(s.id), count: s.count }),
        /* @__PURE__ */ jsxs("div", { className: "ob-fluxo__texto", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-heading", children: s.title }),
          s.text != null && /* @__PURE__ */ jsx("p", { children: s.text })
        ] }),
        /* @__PURE__ */ jsx(PermissionRow, { icon: s.icon, label: s.label, allowed: dadas.includes(s.id), busy: pedindo.includes(s.id), onChange: (sim) => muda(s.id, sim) })
      ] }, s.id)),
      /* @__PURE__ */ jsxs("div", { className: "ob-fluxo__etapa", "data-fora": !fim || void 0, children: [
        /* @__PURE__ */ jsx(PermissionDial, { done: fim }),
        /* @__PURE__ */ jsxs("div", { className: "ob-fluxo__texto", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-heading", children: doneTitle ?? t("aui.perm.allSet") }),
          doneText != null && /* @__PURE__ */ jsx("p", { children: doneText })
        ] }),
        /* @__PURE__ */ jsx("ul", { className: "ob-fluxo__resumo", "data-entra": fim && mudou || void 0, children: steps.map((s, i) => {
          const sim = dadas.includes(s.id);
          return /* @__PURE__ */ jsxs("li", { "data-allowed": sim || void 0, style: { "--i": i }, children: [
            /* @__PURE__ */ jsx(Icon, { name: s.icon, size: 20 }),
            /* @__PURE__ */ jsxs("span", { className: "ob-sr", children: [
              s.label,
              ": ",
              t(sim ? "aui.perm.allowed" : "aui.perm.notAllowed")
            ] }),
            sim && /* @__PURE__ */ jsx("span", { className: "ob-fluxo__certo", children: /* @__PURE__ */ jsx(Icon, { name: "check", size: 12, strokeWidth: "2.6" }) })
          ] }, s.id);
        }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ob-fluxo__pe", children: [
      !fim && /* @__PURE__ */ jsx(StepDots, { step: vez, total, "aria-hidden": "true" }),
      (!fim || onDone) && /* @__PURE__ */ jsx(NextButton, { label: t(fim ? "aui.perm.finish" : "aui.perm.next"), onClick: () => fim ? onDone(dadas) : setEtapa(vez + 1) })
    ] })
  ] });
}
export { PermissionFlow };
