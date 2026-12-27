"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { Badge } from "../itens/badge.mjs";
import { SegmentedControl } from "../interno/filtros.mjs";
import { ICONS } from "../interno/icones.mjs";
import { formatNumber, getLocale, isRtl, t, useLocale } from "../interno/idiomas.mjs";
import { quieto } from "../interno/movimento.mjs";
import { traco } from "../interno/traco.mjs";
const junta = (...c) => c.filter(Boolean).join(" ");
const Desenho = ({ nome, size = 20, ...rest }) => ICONS[nome] ? /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", ...rest, children: ICONS[nome]() }) : null;
const centavos = (n) => Math.round(n * 100) / 100;
export function conta(plano, periodo, pessoas = 1) {
  const p = typeof plano.price === "number" ? { month: plano.price } : plano.price;
  if (!p) return null;
  const anual = periodo === "year" && p.year != null, um = anual ? p.year : p.month, ganha = anual && p.year < p.month;
  return { total: centavos(um * pessoas), anual, desconto: ganha ? 1 - p.year / p.month : 0, economia: ganha ? centavos((p.month - p.year) * 12 * pessoas) : 0 };
}
const formato = (moeda) => ({ style: "currency", currency: moeda, trailingZeroDisplay: "stripIfInteger" });
export function casas(valor, moeda, idioma) {
  const partes = new Intl.NumberFormat(idioma, formato(moeda)).formatToParts(valor), junto = (...tipos) => partes.filter((p) => tipos.includes(p.type)).map((p) => p.value).join("");
  const onde = (tipo) => partes.findIndex((p) => p.type === tipo);
  return { simbolo: junto("currency"), antes: onde("currency") < onde("integer"), inteiro: [...junto("integer", "group")].reverse(), fracao: [...junto("decimal", "fraction")] };
}
function useGuarda(lista) {
  const vistas = useRef([]), todas = lista.map((c) => ({ c })).concat(vistas.current.slice(lista.length).map(({ c }) => ({ c, fora: true })));
  useLayoutEffect(() => {
    vistas.current = todas;
  });
  return todas;
}
function Casa({ c, fora, ordem }) {
  const numero = /\d/.test(c);
  return /* @__PURE__ */ jsx("span", { className: "ob-preco__casa", "data-fora": fora || void 0, style: { "--ordem": ordem }, children: numero ? /* @__PURE__ */ jsx("span", { className: "ob-preco__fita", style: { "--n": Number(c) }, children: "0123456789".split("").map((n) => /* @__PURE__ */ jsx("i", { children: n }, n)) }) : /* @__PURE__ */ jsx("span", { className: "ob-preco__fita", children: /* @__PURE__ */ jsx("i", { children: c }) }) });
}
function Valor({ valor, moeda }) {
  const { simbolo, antes, inteiro, fracao } = casas(valor, moeda, useLocale()), a = useGuarda(inteiro), b = useGuarda(fracao);
  const [pronto, setPronto] = useState(false);
  useEffect(() => setPronto(true), []);
  const s = /* @__PURE__ */ jsx("span", { className: "ob-preco__simbolo", children: simbolo });
  return /* @__PURE__ */ jsxs("span", { className: "ob-preco__valor", dir: "ltr", "data-pronto": pronto || void 0, children: [
    antes && s,
    /* @__PURE__ */ jsx("span", { className: "ob-preco__casas", children: a.map((x, i) => /* @__PURE__ */ jsx(Casa, { ...x, ordem: a.length - 1 - i }, i)).reverse() }),
    b.length > 0 && /* @__PURE__ */ jsx("span", { className: "ob-preco__casas ob-preco__casas--fracao", children: b.map((x, i) => /* @__PURE__ */ jsx(Casa, { ...x, ordem: a.length + i }, i)) }),
    !antes && s
  ] });
}
function Pessoas({ plano, valor, muda, preco }) {
  const trilho = useRef(null), motor = useRef(null), id = useId(), { min = 1, max, label } = plano.seats;
  useLayoutEffect(() => {
    const el = trilho.current, m = motor.current = traco([el], () => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2, fim: 13 }), { direto: true });
    const ro = new ResizeObserver(() => m.desenha());
    ro.observe(el);
    return () => {
      ro.disconnect();
      m.fim();
    };
  }, []);
  useLayoutEffect(() => {
    motor.current.vai((valor - min) / (max - min || 1));
  }, [valor, min, max]);
  const quantas = t("aui.price.seatsCount", { count: valor });
  return /* @__PURE__ */ jsxs("div", { className: "ob-preco__pessoas", children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-preco__linha", children: [
      /* @__PURE__ */ jsx("label", { htmlFor: id, children: label ?? t("aui.price.seats") }),
      /* @__PURE__ */ jsx("span", { "data-mais": valor > min || void 0, "aria-hidden": "true", children: quantas })
    ] }),
    /* @__PURE__ */ jsxs("span", { className: "ob-regua", children: [
      /* @__PURE__ */ jsx("span", { ref: trilho, className: "ob-regua__trilho", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("input", { id, className: "ob-range", type: "range", min, max, value: valor, "aria-valuetext": `${quantas}, ${preco}`, onChange: (e) => muda(Number(e.target.value)) })
    ] })
  ] });
}
function Feito({ aberto }) {
  const ref = useRef(null), motor = useRef(null);
  useLayoutEffect(() => {
    const m = motor.current = traco([ref.current], () => ({ raio: 59, grosso: 4, centro: 64 }));
    m.desenha();
    return () => m.fim();
  }, []);
  useEffect(() => {
    if (!aberto) return motor.current.vai("nada");
    const id = setTimeout(() => motor.current?.vai("cheio"), quieto() ? 0 : 240);
    return () => clearTimeout(id);
  }, [aberto]);
  return /* @__PURE__ */ jsxs("span", { className: "ob-preco__feito", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx("span", { ref, className: "ob-anel", style: { "--anel": "128px" } }),
    /* @__PURE__ */ jsx("span", { className: "ob-preco__botao", children: /* @__PURE__ */ jsx(Desenho, { nome: "check", size: 34 }) })
  ] });
}
const SOME = { duration: 230, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)", fill: "forwards" }, VOLTA = { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const gira = (g) => ({ transform: `perspective(1100px) rotateY(${g}deg)` });
function Cartao({ plano, moeda, periodo, pessoas, mudaPessoas, escolhe, ocupado, verso, confirma, fundo }) {
  const ref = useRef(null), titulo = useRef(null), [mostra, setMostra] = useState(verso), primeira = useRef(true), tinhaFoco = useRef(false);
  const c = conta(plano, periodo, pessoas), por = t("aui.price.perMonth"), escreve = (n) => formatNumber(n, formato(moeda));
  const lido = c ? `${escreve(c.total)} ${t("aui.price.perMonthLong")}` : plano.priceLabel;
  useLayoutEffect(() => {
    if (mostra === verso) return;
    const el = ref.current, troca = () => {
      tinhaFoco.current = el.contains(document.activeElement);
      setMostra(verso);
    };
    if (quieto() || !el.animate) return troca();
    const a = el.animate([gira(0), gira(90)], SOME), id = setTimeout(troca, SOME.duration);
    return () => {
      clearTimeout(id);
      a.cancel();
    };
  }, [verso, mostra]);
  useLayoutEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    if (tinhaFoco.current) (mostra ? titulo.current : ref.current.querySelector(".ob-preco__acao button"))?.focus({ preventScroll: true });
    if (!quieto()) ref.current.animate?.([gira(-90), gira(0)], VOLTA);
  }, [mostra]);
  useLayoutEffect(() => {
    ref.current.inert = fundo;
  }, [fundo]);
  const resumo = [c && c.total > 0 && t(c.anual ? "aui.price.billedYear" : "aui.price.billedMonth"), plano.seats && t("aui.price.seatsCount", { count: pessoas }), c ? escreve(c.total) + por : plano.priceLabel].filter(Boolean).join(" · ");
  const escolha = { plan: plano.id, period: c?.anual ? "year" : "month", seats: plano.seats ? pessoas : void 0, total: c?.total };
  return /* @__PURE__ */ jsxs("div", { ref, className: "ob-preco", "data-verso": mostra || void 0, "data-destaque": plano.featured || void 0, children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-preco__face", children: [
      /* @__PURE__ */ jsxs("div", { className: "ob-preco__topo", children: [
        plano.icon != null && /* @__PURE__ */ jsx("span", { className: "ob-tile ob-preco__icone", "aria-hidden": "true", children: typeof plano.icon === "string" ? /* @__PURE__ */ jsx(Desenho, { nome: plano.icon }) : plano.icon }),
        /* @__PURE__ */ jsxs("div", { className: "ob-preco__nome", children: [
          /* @__PURE__ */ jsxs("div", { className: "ob-preco__titulo", children: [
            /* @__PURE__ */ jsx("h3", { children: plano.name }),
            plano.badge != null && /* @__PURE__ */ jsx(Badge, { tone: "info", children: plano.badge })
          ] }),
          plano.description != null && /* @__PURE__ */ jsx("p", { children: plano.description })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ob-preco__quanto", children: [
        c ? /* @__PURE__ */ jsxs("p", { className: "ob-preco__conta", children: [
          /* @__PURE__ */ jsx("span", { className: "ob-oculto", children: lido }),
          /* @__PURE__ */ jsxs("span", { className: "ob-preco__numero", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx(Valor, { valor: c.total, moeda }),
            /* @__PURE__ */ jsx("span", { className: "ob-preco__por", children: por })
          ] }),
          c.desconto > 0 && /* @__PURE__ */ jsx(Badge, { tone: "info", className: "ob-preco__desconto", children: t("aui.price.save", { percent: formatNumber(c.desconto, { style: "percent", maximumFractionDigits: 0 }) }) })
        ] }) : /* @__PURE__ */ jsx("p", { className: "ob-preco__conta", children: /* @__PURE__ */ jsx("span", { className: "ob-preco__combinar", children: plano.priceLabel }) }),
        /* @__PURE__ */ jsx("p", { className: "ob-preco__nota", children: plano.note ?? (c && c.total > 0 ? [t(c.anual ? "aui.price.billedYear" : "aui.price.billedMonth"), c.economia > 0 && t("aui.price.saves", { amount: escreve(c.economia) })].filter(Boolean).join(" · ") : null) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ob-preco__meio", children: [
        plano.seats && /* @__PURE__ */ jsx(Pessoas, { plano, valor: pessoas, muda: mudaPessoas, preco: lido }),
        plano.text != null && /* @__PURE__ */ jsx("p", { children: plano.text })
      ] }),
      /* @__PURE__ */ jsx("ul", { className: "ob-preco__tem", children: plano.features?.map((f, i) => /* @__PURE__ */ jsxs("li", { style: { "--i": i }, children: [
        /* @__PURE__ */ jsx("span", { className: "ob-preco__marca", children: /* @__PURE__ */ jsx(Desenho, { nome: "check", size: 12, strokeWidth: "3" }) }),
        /* @__PURE__ */ jsx("span", { children: f })
      ] }, i)) }),
      /* @__PURE__ */ jsx("div", { className: "ob-preco__acao", children: plano.action ?? /* @__PURE__ */ jsx(Button, { variant: plano.featured ? "primary" : "secondary", size: "lg", loading: ocupado, onClick: () => escolhe(escolha), children: plano.chooseLabel ?? t("aui.price.choose", { plan: plano.name }) }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ob-preco__face ob-preco__face--verso", children: [
      /* @__PURE__ */ jsxs("div", { className: "ob-preco__fim", children: [
        /* @__PURE__ */ jsx(Feito, { aberto: mostra }),
        /* @__PURE__ */ jsx("h3", { ref: titulo, tabIndex: -1, children: confirma?.title ?? t("aui.price.welcome", { plan: plano.name }) }),
        /* @__PURE__ */ jsx("p", { children: confirma?.text ?? resumo })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ob-preco__acao", children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "lg", onClick: () => confirma.segue(escolha), children: confirma?.label ?? t("aui.price.back") }) })
    ] })
  ] });
}
function useValor(fora, inicio, avisa) {
  const [dentro, setDentro] = useState(inicio), agora = fora ?? dentro;
  return [agora, (v) => {
    if (v === agora) return;
    setDentro(v);
    avisa?.(v);
  }];
}
export function PricingTable({ plans, currency, period, defaultPeriod = "month", onPeriodChange, plan, defaultPlan, onPlanChange, onChoose, confirmation, layout = "auto", className, style, "aria-label": nome }) {
  useLocale();
  const [periodo, setPeriodo] = useValor(period, defaultPeriod, onPeriodChange);
  const [frente, setFrente] = useValor(plan, defaultPlan ?? (plans.find((p) => p.featured) ?? plans[0])?.id, onPlanChange);
  const [pessoas, setPessoas] = useState({}), [ocupado, setOcupado] = useState(null), [feito, setFeito] = useState(null), [fila, setFila] = useState(null);
  const raiz = useRef(null), trilho = useRef(null), dedo = useRef(null), arrastou = useRef(false);
  const atual = Math.max(0, plans.findIndex((p) => p.id === frente)), temAno = plans.some((p) => p.price?.year != null);
  const vai = (i) => {
    const p = plans[Math.max(0, Math.min(plans.length - 1, i))];
    if (!p) return;
    setFrente(p.id);
    if (feito !== null && feito !== p.id) setFeito(null);
  };
  useLayoutEffect(() => {
    const le = () => setFila(getComputedStyle(trilho.current).getPropertyValue("--fila").trim() === "1"), ro = new ResizeObserver(le);
    le();
    ro.observe(raiz.current);
    return () => ro.disconnect();
  }, [layout, plans.length]);
  const escolhe = async (escolha) => {
    if (ocupado !== null) return;
    setFrente(escolha.plan);
    setOcupado(escolha.plan);
    try {
      if (onChoose && await onChoose(escolha) !== false) setFeito(escolha.plan);
    } finally {
      setOcupado(null);
    }
  };
  const pega = (e) => {
    arrastou.current = false;
    if (fila || !e.isPrimary || e.button !== 0 || e.target.closest(".ob-regua")) return;
    dedo.current = { id: e.pointerId, x: e.clientX, y: e.clientY, passo: trilho.current.firstElementChild.offsetWidth * 0.8 * (isRtl(getLocale()) ? -1 : 1), anda: false, quanto: 0, v: 0, ux: e.clientX, ut: e.timeStamp };
  };
  const puxa = (e) => {
    const g = dedo.current, el = trilho.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.anda) {
      if (Math.abs(e.clientY - g.y) > 10 && Math.abs(dx) < 10) {
        dedo.current = null;
        return;
      }
      if (Math.abs(dx) < 8) return;
      g.anda = arrastou.current = true;
      el.dataset.arrasta = "";
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (e.timeStamp > g.ut) {
      g.v = (e.clientX - g.ux) / (e.timeStamp - g.ut);
      g.ux = e.clientX;
      g.ut = e.timeStamp;
    }
    let q = dx / g.passo;
    const lim = q > 0 ? atual : plans.length - 1 - atual;
    if (Math.abs(q) > lim) q = Math.sign(q) * (lim + (Math.abs(q) - lim) * 0.22);
    g.quanto = q;
    el.style.setProperty("--arrasto", q.toFixed(4));
  };
  const larga = (e) => {
    const g = dedo.current, el = trilho.current;
    if (!g || g.id !== e.pointerId) return;
    dedo.current = null;
    if (!g.anda) return;
    delete el.dataset.arrasta;
    el.style.setProperty("--arrasto", "0");
    const v = e.timeStamp - g.ut < 80 ? g.v * Math.sign(g.passo) : 0, passos = Math.round(g.quanto) || (Math.abs(g.quanto) > 0.25 || Math.abs(v) > 0.35 ? Math.sign(g.quanto) : 0);
    if (e.type === "pointerup" && passos) vai(atual - passos);
  };
  const tecla = (e) => {
    const lado = { ArrowRight: 1, ArrowLeft: -1 }[e.key] * (isRtl(getLocale()) ? -1 : 1), novo = e.key === "Home" ? 0 : e.key === "End" ? plans.length - 1 : atual + lado;
    if (Number.isNaN(novo) || !plans[novo]) return;
    e.preventDefault();
    vai(novo);
    e.currentTarget.children[novo].focus();
  };
  const segue = (escolha) => {
    if (confirmation?.onContinue) confirmation.onContinue(escolha);
    else setFeito(null);
  };
  return /* @__PURE__ */ jsxs("section", { ref: raiz, className: junta("ob-precos", className), style, "data-layout": layout, "data-planos": plans.length, "aria-label": nome ?? t("aui.price.plans"), children: [
    temAno && /* @__PURE__ */ jsx("div", { className: "ob-precos__periodo", children: /* @__PURE__ */ jsx(SegmentedControl, { "aria-label": t("aui.price.period"), variant: "tray", size: "md", value: periodo, onChange: setPeriodo, options: [{ value: "month", label: t("aui.price.month") }, { value: "year", label: t("aui.price.year") }] }) }),
    /* @__PURE__ */ jsx("div", { className: "ob-precos__palco", onPointerDown: pega, onPointerMove: puxa, onPointerUp: larga, onPointerCancel: larga, onClickCapture: (e) => {
      if (arrastou.current) {
        arrastou.current = false;
        e.preventDefault();
        e.stopPropagation();
      }
    }, children: /* @__PURE__ */ jsx("ul", { ref: trilho, className: "ob-precos__trilho", children: plans.map((p, i) => /* @__PURE__ */ jsx("li", { className: "ob-precos__item", "data-frente": i === atual || void 0, style: { "--d": i - atual, zIndex: plans.length - Math.abs(i - atual) }, onClick: fila === false && i !== atual ? () => vai(i) : void 0, children: /* @__PURE__ */ jsx(Cartao, { plano: p, moeda: currency, periodo, pessoas: pessoas[p.id] ?? p.seats?.defaultValue ?? p.seats?.min ?? 1, mudaPessoas: (n) => setPessoas((x) => ({ ...x, [p.id]: n })), escolhe, ocupado: ocupado === p.id, verso: feito === p.id, confirma: { ...confirmation, segue }, fundo: fila === false && i !== atual }) }, p.id)) }) }),
    plans.length > 1 && /* @__PURE__ */ jsx("div", { className: "ob-precos__pontos", role: "group", "aria-label": t("aui.price.plans"), onKeyDown: tecla, children: plans.map((p, i) => /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("aui.price.go", { plan: p.name }), "aria-current": i === atual || void 0, onClick: () => vai(i), children: /* @__PURE__ */ jsx("i", {}) }, p.id)) })
  ] });
}
