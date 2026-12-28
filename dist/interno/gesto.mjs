"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { t } from "../interno/idiomas.mjs";
import { quieto } from "../interno/movimento.mjs";
export const limita = (n, de, ate) => Math.min(ate, Math.max(de, n));
export const classes = (...l) => l.filter(Boolean).join(" ");
export const gira = (n, volta) => (n % volta + volta) % volta;
export function useValor(value, padrao, onChange) {
  const [dentro, setDentro] = useState(value ?? padrao), v = value !== void 0 ? value : dentro;
  return [v, (novo) => {
    if (value === void 0) setDentro(novo);
    if (!Object.is(novo, v)) onChange?.(novo);
  }];
}
export function useArrasta({ inicio, anda, fim }) {
  const p = useRef(null);
  const larga = (e) => {
    const q = p.current;
    p.current = null;
    if (q) fim?.(q.foi, e);
  };
  return {
    onPointerDown: (e) => {
      if (e.button) return;
      p.current = { x: e.clientX, y: e.clientY, id: e.pointerId, foi: false };
      inicio?.(e);
    },
    onPointerMove: (e) => {
      const q = p.current;
      if (!q || q.id !== e.pointerId) return;
      const dx = e.clientX - q.x, dy = e.clientY - q.y;
      if (!q.foi && Math.hypot(dx, dy) < 5) return;
      if (!q.foi) {
        q.foi = true;
        try {
          e.currentTarget.setPointerCapture(q.id);
        } catch {
        }
      }
      anda?.(dx, dy, e);
    },
    onPointerUp: larga,
    onPointerCancel: larga
  };
}
export function useFora(aberto, ref, fecha) {
  const f = useRef(fecha);
  useEffect(() => {
    f.current = fecha;
  });
  useEffect(() => {
    if (!aberto) return;
    const fora = (e) => {
      if (!ref.current?.contains(e.target)) f.current(false);
    }, tecla = (e) => {
      if (e.key === "Escape") f.current(true);
    };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", tecla);
    };
  }, [aberto, ref]);
}
export function Sulco({ como: E = "span", alvo = "[data-uso]", funda = true }) {
  const eu = useRef(null), acerta = useRef(null);
  useLayoutEffect(() => {
    const c = eu.current, pai = c.parentElement;
    acerta.current = () => {
      const a = pai.querySelector(alvo), novo = !c.hasAttribute("data-ve");
      if (!a) return c.removeAttribute("data-ve");
      if (novo) c.style.transition = "none";
      Object.assign(c.style, { left: a.offsetLeft + "px", top: a.offsetTop + "px", width: a.offsetWidth + "px", height: a.offsetHeight + "px" });
      if (novo) {
        void c.offsetWidth;
        c.style.transition = "";
      }
      c.setAttribute("data-ve", "");
    };
    const ro = new ResizeObserver(() => acerta.current());
    ro.observe(pai);
    return () => ro.disconnect();
  }, [alvo]);
  useLayoutEffect(() => acerta.current());
  return /* @__PURE__ */ jsx(E, { ref: eu, className: "ob-sulco", "data-funda": funda || void 0, "aria-hidden": "true" });
}
export function Rola({ v, volta, chave, children }) {
  const no = useRef(null), antes = useRef(null), rolou = useRef(-1e9);
  useLayoutEffect(() => {
    const x = antes.current, el = no.current, agora = performance.now();
    antes.current = { v, chave, copia: el.cloneNode(true) };
    if (!x || x.chave === chave || quieto() || typeof el.animate !== "function" || agora - rolou.current < 90) return;
    rolou.current = agora;
    const y = (volta ? gira(v - x.v, volta) <= volta / 2 : v > x.v) ? 1 : -1, tempo = { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }, velho = x.copia;
    el.parentNode.querySelectorAll(":scope > [data-copia]").forEach((c) => c.remove());
    velho.setAttribute("data-copia", "");
    velho.setAttribute("aria-hidden", "true");
    el.parentNode.append(velho);
    const sai = velho.animate([{ opacity: 1, translate: "0 0", filter: "blur(0)" }, { opacity: 0, translate: `0 ${-55 * y}%`, filter: "blur(4px)" }], { ...tempo, fill: "forwards" });
    sai.onfinish = sai.oncancel = () => velho.remove();
    el.animate([{ opacity: 0, translate: `0 ${55 * y}%`, filter: "blur(4px)" }, { opacity: 1, translate: "0 0", filter: "blur(0)" }], tempo);
  }, [v, chave, volta]);
  return /* @__PURE__ */ jsx("span", { className: "ob-rola ob-num", children: /* @__PURE__ */ jsx("span", { ref: no, children: children ?? chave }) });
}
export const Abre = ({ aberto, className, children, ...resto }) => /* @__PURE__ */ jsx("div", { ...resto, className: classes("ob-abre", className), "data-abre": aberto || void 0, children: /* @__PURE__ */ jsx("div", { children }) });
export const Redondo = ({ rotulo, tom, className, children, ...resto }) => /* @__PURE__ */ jsx("button", { type: "button", ...resto, className: classes("ob-redondo", className), "data-tom": tom, "aria-label": rotulo, children });
const PRAZO = 6e3, RECOLHE = 280;
function Apagado({ como: E, diz, vai, onDesfaz, onVence }) {
  const eu = useRef(null), relogio = useRef(0), fim = useRef(0), resta = useRef(PRAZO), vence = useRef(onVence), [parado, setParado] = useState(false);
  useEffect(() => {
    vence.current = onVence;
  });
  const anda = () => {
    clearTimeout(relogio.current);
    fim.current = Date.now() + resta.current;
    relogio.current = setTimeout(() => vence.current(), resta.current);
    setParado(false);
  };
  const para = () => {
    clearTimeout(relogio.current);
    resta.current = Math.max(800, fim.current - Date.now());
    setParado(true);
  };
  useEffect(() => {
    anda();
    const b = eu.current.querySelector("button");
    b.focus({ preventScroll: true });
    if (!b.matches(":focus-visible") || document.documentElement.hasAttribute("data-ponteiro")) b.blur();
    return () => clearTimeout(relogio.current);
  }, []);
  useLayoutEffect(() => {
    eu.current.inert = Boolean(vai);
    if (vai) clearTimeout(relogio.current);
  }, [vai]);
  return /* @__PURE__ */ jsxs(E, { ref: eu, className: "ob-apagado", "data-parado": parado || void 0, "data-vai": vai || void 0, onPointerEnter: para, onPointerLeave: anda, onFocus: (e) => {
    if (e.target.matches(":focus-visible")) para();
  }, onBlur: () => {
    if (parado) anda();
  }, children: [
    /* @__PURE__ */ jsx("span", { role: "status", children: diz }),
    /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", onClick: onDesfaz, children: t("aui.ask.undo") }),
    /* @__PURE__ */ jsx("i", { "aria-hidden": "true", style: { animationDuration: PRAZO + "ms" } })
  ] });
}
export function useApaga({ como = "li", aoVoltar } = {}) {
  const [fora, setFora] = useState([]), espera = useRef(/* @__PURE__ */ new Map());
  const some = (id) => setFora((l) => l.filter((x) => x.id !== id));
  const faz = async (id) => {
    const fim = espera.current.get(id);
    espera.current.delete(id);
    try {
      await fim?.();
    } catch {
    }
  };
  useEffect(() => {
    const mapa = espera.current, tudo = () => {
      for (const id of [...mapa.keys()]) faz(id);
    };
    addEventListener("pagehide", tudo);
    return () => {
      removeEventListener("pagehide", tudo);
      tudo();
    };
  }, []);
  return {
    fora: (id) => fora.some((x) => x.id === id),
    apaga(id, diz, fim) {
      espera.current.set(id, fim);
      setFora((l) => [...l.filter((x) => x.id !== id), { id, diz }]);
    },
    linha(id) {
      const x = fora.find((y) => y.id === id);
      return x && /* @__PURE__ */ jsx(
        Apagado,
        {
          como,
          diz: x.diz,
          vai: x.vai,
          onDesfaz: () => {
            espera.current.delete(id);
            some(id);
            aoVoltar?.(id);
          },
          onVence: () => {
            setFora((l) => l.map((y) => y.id === id ? { ...y, vai: true } : y));
            setTimeout(() => faz(id).then(() => some(id)), quieto() ? 0 : RECOLHE);
          }
        },
        "fora" + id
      );
    }
  };
}
