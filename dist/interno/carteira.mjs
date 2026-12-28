"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { classes, limita, useArrasta, useValor } from "../interno/gesto.mjs";
import { useLinha } from "../interno/corre.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { ehNumero } from "../interno/medida.mjs";
import { quieto } from "../interno/movimento.mjs";
const ARTE = {
  graphite: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "60", cy: "220", r: "150" }),
    /* @__PURE__ */ jsx("circle", { cx: "60", cy: "220", r: "96" })
  ] }),
  copper: /* @__PURE__ */ jsx("path", { d: "M150 0H340V214H236L150 107Z" }),
  blue: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "292", cy: "26", r: "132" }),
    /* @__PURE__ */ jsx("circle", { cx: "292", cy: "26", r: "84" })
  ] }),
  green: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M0 150C80 96 150 214 234 146S330 96 340 104V214H0Z" }),
    /* @__PURE__ */ jsx("path", { d: "M0 184C90 138 160 236 246 178S330 140 340 146V214H0Z" })
  ] }),
  purple: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M196 0H282L160 214H74Z" }),
    /* @__PURE__ */ jsx("path", { d: "M306 0H340V92L270 214H184Z" })
  ] })
};
const Chip = () => /* @__PURE__ */ jsxs("svg", { className: "ob-cartao__chip", viewBox: "0 0 40 30", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsx("rect", { width: "40", height: "30", rx: "6" }),
  /* @__PURE__ */ jsx("path", { d: "M0 10.500h12.500M0 19.500h12.500M27.500 10.500H40M27.500 19.500H40M20 0v7M20 23v7M12.500 7h15v16h-15Z" })
] });
const Aproxima = () => /* @__PURE__ */ jsx("svg", { className: "ob-cartao__ondas", viewBox: "0 0 20 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M3 8.500a7 7 0 0 1 0 7M8 5.500a13 13 0 0 1 0 13M13 2.500a19 19 0 0 1 0 19" }) });
const Face = ({ c }) => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("svg", { className: "ob-cartao__arte", viewBox: "0 0 340 214", preserveAspectRatio: "none", "aria-hidden": "true", children: ARTE[c.color] ?? ARTE.blue }),
  /* @__PURE__ */ jsx("i", { className: "ob-cartao__brilho", "aria-hidden": "true" }),
  /* @__PURE__ */ jsxs("span", { className: "ob-cartao__alto", children: [
    /* @__PURE__ */ jsx("b", { children: c.name }),
    /* @__PURE__ */ jsxs("span", { className: "ob-cartao__lado", children: [
      c.kind && /* @__PURE__ */ jsx("small", { children: c.kind }),
      /* @__PURE__ */ jsxs("small", { className: "ob-num", "aria-hidden": "true", children: [
        "•••• ",
        c.last4
      ] })
    ] })
  ] }),
  /* @__PURE__ */ jsx("span", { className: "ob-cartao__meio", children: c.chip !== false && /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Chip, {}),
    /* @__PURE__ */ jsx(Aproxima, {})
  ] }) }),
  /* @__PURE__ */ jsxs("span", { className: "ob-cartao__pe", children: [
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsxs("span", { className: "ob-cartao__numero ob-num", children: [
        /* @__PURE__ */ jsx("i", { "aria-hidden": "true", children: "•••• •••• •••• " }),
        /* @__PURE__ */ jsxs("span", { className: "ob-sr", children: [
          t("aui.wallet.ending"),
          " "
        ] }),
        c.last4
      ] }),
      (c.holder || c.expires) && /* @__PURE__ */ jsxs("span", { className: "ob-cartao__dono", children: [
        c.holder && /* @__PURE__ */ jsx("small", { children: c.holder }),
        c.expires && /* @__PURE__ */ jsxs("small", { className: "ob-num", children: [
          /* @__PURE__ */ jsxs("span", { className: "ob-sr", children: [
            t("aui.wallet.expires"),
            " "
          ] }),
          c.expires
        ] })
      ] })
    ] }),
    c.brand && /* @__PURE__ */ jsx("span", { className: "ob-cartao__marca", children: c.brand })
  ] })
] });
function Cartao({ c, atual, ...r }) {
  return /* @__PURE__ */ jsx("button", { type: "button", ...r, className: "ob-cartao", "data-cor": c.color ?? "blue", "aria-pressed": atual, children: /* @__PURE__ */ jsx(Face, { c }) });
}
function Fatura({ c, currency }) {
  const barra = useRef(null), { amount, limit, note, label } = c.bill, tem = ehNumero(limit) && limit > 0, parte = tem ? limita(amount / limit, 0, 1) : 0;
  const reais = (n, casas) => formatNumber(n, { style: "currency", currency, minimumFractionDigits: casas, maximumFractionDigits: casas });
  useLinha(barra, parte, (el) => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }));
  const usado = formatNumber(tem ? amount / limit : 0, { style: "percent", maximumFractionDigits: 0 });
  return /* @__PURE__ */ jsxs("div", { className: "ob-fatura", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("small", { children: label ?? t("aui.wallet.bill") }),
      /* @__PURE__ */ jsx("strong", { className: "ob-num", children: reais(amount) }),
      note && /* @__PURE__ */ jsx("small", { children: note })
    ] }),
    /* @__PURE__ */ jsx("span", { ref: barra, className: "ob-fatura__sulco", "aria-hidden": "true", hidden: !tem }),
    tem && /* @__PURE__ */ jsxs("div", { className: "ob-fatura__pe", children: [
      /* @__PURE__ */ jsx("small", { children: t("aui.wallet.used", { percent: usado }) }),
      /* @__PURE__ */ jsx("small", { className: "ob-num", children: t("aui.wallet.free", { amount: reais(Math.max(0, limit - amount), 0) }) })
    ] })
  ] });
}
function capa(d, calmo) {
  const l = Math.abs(d), s = d < 0 ? -1 : 1, p = Math.min(l, 1);
  return { zIndex: 100 - Math.round(l * 10), transform: calmo ? `translateX(${d * 104}%)` : `perspective(1000px) translateX(${s * (p * 62 + Math.max(0, l - 1) * 17)}%) translateY(${p * 6}px) rotateY(${-s * p * 50}deg) scale(${1 - p * 0.14})` };
}
const PASSO = 0.48;
function mola(m, alvo, dt, rijo, freio, peso = 1) {
  for (; dt > 0; dt -= 8e-3) {
    const h = Math.min(dt, 8e-3);
    m[1] += ((alvo - m[0]) * rijo - m[1] * freio) / peso * h;
    m[0] += m[1] * h;
  }
}
function Inclina({ ativa, children }) {
  const fora = useRef(null), dentro = useRef(null), g = useRef({ quadro: 0, v: { x: [0, 0], y: [0, 0], l: [0, 0], gx: [0, 0], gy: [0, 0] }, alvo: {} });
  const vai = (alvo) => {
    const s = g.current;
    s.alvo = alvo;
    if (s.quadro || !alvo.l && !Object.values(s.v).some(([a, b]) => a || b)) return;
    let antes = 0;
    const anda = (agora) => {
      const dt = Math.min(0.05, antes ? (agora - antes) / 1e3 : 0.016), el = dentro.current;
      antes = agora;
      if (!el) {
        s.quadro = 0;
        return;
      }
      let viva = false;
      for (const k in s.v) {
        const m = s.v[k], a = s.alvo[k] ?? 0;
        mola(m, a, dt, 240, 22, 0.8);
        if (Math.abs(m[1]) > 4e-3 || Math.abs(a - m[0]) > 2e-3) viva = true;
        else {
          m[0] = a;
          m[1] = 0;
        }
      }
      const { x, y, l, gx, gy } = s.v;
      el.style.transform = `perspective(900px) rotateX(${x[0]}deg) rotateY(${y[0]}deg) scale(${1 + l[0] * 0.02})`;
      el.style.setProperty("--gx", gx[0] + "%");
      el.style.setProperty("--gy", gy[0] + "%");
      el.style.setProperty("--gl", limita(l[0], 0, 1));
      s.quadro = viva ? requestAnimationFrame(anda) : 0;
    };
    s.quadro = requestAnimationFrame(anda);
  };
  useEffect(() => {
    if (!ativa) vai({});
  }, [ativa]);
  useEffect(() => {
    const s = g.current;
    return () => {
      cancelAnimationFrame(s.quadro);
      s.quadro = 0;
    };
  }, []);
  const move = (e) => {
    if (!ativa || e.pointerType !== "mouse" || e.buttons || quieto()) return vai({});
    const r = fora.current.getBoundingClientRect(), x = limita((e.clientX - r.left) / r.width * 2 - 1, -1, 1), y = limita((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
    vai({ x: -y * 10, y: x * 10, l: 1, gx: x * 35, gy: y * 35 });
  };
  return /* @__PURE__ */ jsx("span", { ref: fora, className: "ob-carteira__inclina", onPointerMove: move, onPointerLeave: () => vai({}), children: /* @__PURE__ */ jsx("span", { ref: dentro, children }) });
}
function Fila({ cards, i, escolhe, label, painel }) {
  const fim = cards.length - 1, [pos, setPos] = useState(i), [calmo, setCalmo] = useState(false), eu = useRef(null), s = useRef({ pos: i, m: [i, 0], alvo: i, quadro: 0, pega: null }).current;
  useEffect(() => setCalmo(quieto()), []);
  const poe = (x) => {
    s.m[0] = x;
    setPos(x);
  }, passo = () => eu.current.querySelector(".ob-carteira__capa").offsetWidth * PASSO, para = () => {
    cancelAnimationFrame(s.quadro);
    s.quadro = 0;
  };
  const corre = (k) => {
    s.alvo = k;
    para();
    if (quieto() || document.hidden) {
      s.m[1] = 0;
      return poe(k);
    }
    let antes = 0;
    const anda = (agora) => {
      mola(s.m, k, Math.min(0.05, antes ? (agora - antes) / 1e3 : 0.016), 180, 26);
      antes = agora;
      if (Math.abs(k - s.m[0]) < 1e-3 && Math.abs(s.m[1]) < 0.01) {
        s.m = [k, 0];
        s.quadro = 0;
      } else s.quadro = requestAnimationFrame(anda);
      setPos(s.m[0]);
    };
    s.quadro = requestAnimationFrame(anda);
  };
  useEffect(() => {
    if (s.alvo !== i) corre(i);
  }, [i]);
  const vai = (k) => {
    const n = limita(k, 0, fim);
    corre(n);
    escolhe(n);
  }, vivo = useRef(vai);
  useEffect(() => {
    vivo.current = vai;
  });
  const m = useArrasta({
    anda: (dx, _, e) => {
      const p = s.pega ?? (s.pega = (para(), { pos: s.m[0], x: e.clientX, t: e.timeStamp, v: 0 })), dt = e.timeStamp - p.t;
      if (dt > 0) {
        p.v = 0.6 * ((e.clientX - p.x) / dt) + 0.4 * p.v;
        p.x = e.clientX;
        p.t = e.timeStamp;
      }
      const x = p.pos - dx / passo();
      poe(x < 0 ? x / 3 : x > fim ? fim + (x - fim) / 3 : x);
    },
    fim: (foi, e) => {
      const p = s.pega;
      s.pega = null;
      if (!foi || !p) return;
      const v = e.timeStamp - p.t > 80 ? 0 : p.v;
      s.m[1] = -v * 1e3 / passo();
      vai(v < -0.3 ? Math.ceil(s.m[0]) : v > 0.3 ? Math.floor(s.m[0]) : Math.round(s.m[0]));
    }
  });
  useEffect(() => {
    const e = eu.current;
    let espera = 0;
    const rola = (x) => {
      if (Math.abs(x.deltaX) <= Math.abs(x.deltaY) || x.ctrlKey) return;
      x.preventDefault();
      para();
      s.m[1] = 0;
      poe(limita(s.m[0] + x.deltaX / passo(), 0, fim));
      clearTimeout(espera);
      espera = setTimeout(() => vivo.current(Math.round(s.m[0])), 120);
    };
    e.addEventListener("wheel", rola, { passive: false });
    return () => {
      e.removeEventListener("wheel", rola);
      clearTimeout(espera);
      para();
    };
  }, [fim]);
  const tecla = (e) => {
    const k = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: fim }[e.key];
    if (k === void 0) return;
    e.preventDefault();
    const n = limita(k, 0, fim);
    vai(n);
    e.currentTarget.querySelectorAll("button")[n]?.focus({ preventScroll: true });
  };
  const ve = limita(pos, 0, fim);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "ob-carteira__fila", ref: eu, role: "group", "aria-label": label, ...m, onKeyDown: tecla, children: cards.map((c, k) => /* @__PURE__ */ jsx("div", { className: "ob-carteira__capa", style: capa(k - pos, calmo), children: /* @__PURE__ */ jsx(Inclina, { ativa: k === i, children: /* @__PURE__ */ jsx(Cartao, { c, atual: k === i, tabIndex: k === i ? 0 : -1, onClick: () => vai(k) }) }) }, c.id)) }),
    fim > 0 && /* @__PURE__ */ jsx("div", { className: "ob-carteira__pontos", "aria-hidden": "true", children: cards.map((c, k) => {
      const p = Math.max(0, 1 - Math.abs(k - ve));
      return /* @__PURE__ */ jsx("button", { type: "button", tabIndex: -1, onClick: () => vai(k), children: /* @__PURE__ */ jsx("i", { style: { width: 6 + 12 * p, opacity: 0.35 + 0.65 * p } }) }, c.id);
    }) }),
    /* @__PURE__ */ jsx("div", { className: "ob-carteira__folhas", children: cards.map((c, k) => {
      const perto = Math.abs(k - ve) < 1;
      return /* @__PURE__ */ jsx("div", { style: calmo ? { visibility: k === i ? "visible" : "hidden" } : { transform: `translateX(${(k - ve) * 100}%)`, visibility: perto ? "visible" : "hidden" }, children: painel(c) }, c.id);
    }) })
  ] });
}
function Pilha({ cards, i, escolhe, label, painel }) {
  const [ordem, setOrdem] = useState(() => cards.map((c) => c.id)), atual = cards[i].id, ids = cards.map((c) => c.id);
  const certa = [...ordem.filter((x) => x !== atual && ids.includes(x)), ...ids.filter((x) => x !== atual && !ordem.includes(x)), atual];
  if (certa.join() !== ordem.join()) setOrdem(certa);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "ob-carteira__pilha", role: "group", "aria-label": label, style: { "--quantos": cards.length - 1 }, children: cards.map((c, k) => {
      const l = certa.indexOf(c.id);
      return /* @__PURE__ */ jsx(Cartao, { c, atual: k === i, style: { "--l": l, zIndex: l }, onClick: () => escolhe(k) }, c.id);
    }) }),
    /* @__PURE__ */ jsx("div", { className: "ob-carteira__folha", children: painel(cards[i]) }, atual)
  ] });
}
export function WalletCard({ cards, value, defaultValue, onChange, variant = "queue", currency, label, detail, className, ...rest }) {
  useLocale();
  const [v, setV] = useValor(value, defaultValue ?? cards[0]?.id, onChange), i = Math.max(0, cards.findIndex((c) => c.id === v)), Peca = variant === "stack" ? Pilha : Fila;
  if (!cards.length) return null;
  const painel = (c) => detail ? detail(c) : c.bill && /* @__PURE__ */ jsx(Fatura, { c, currency });
  return /* @__PURE__ */ jsx("div", { ...rest, className: classes("ob-carteira", className), children: /* @__PURE__ */ jsx(Peca, { cards, i, escolhe: (k) => setV(cards[k].id), label: label ?? t("aui.wallet.cards"), painel }) });
}
