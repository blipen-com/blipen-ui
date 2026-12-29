"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho, Espera, Gaveta, junta } from "../interno/miudos.mjs";
import { traco } from "../interno/traco.mjs";
const MENOR = 600, VOLTA = 380;
const TOQUE = 350, DICA = 1800;
const PEDE = 6e3, REPIQUE = 400;
const SALTO = 100;
const inventado = (e) => e.width === 0 && e.height === 0 || e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse";
const tecla = (e) => e.key === " " || e.key === "Enter";
export function HoldButton({ children, icon = "send", onConfirm, duration = 1300, busyLabel, doneLabel, hintLabel, againLabel, errorText, retryLabel, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [fase, setFase] = useState("livre"), [erro, setErro] = useState(null), [dica, setDica] = useState(false), [pede, setPede] = useState(false);
  const no = useRef(null), linha = useRef(null), motor = useRef(null), confirma = useRef(onConfirm);
  const [m] = useState(() => ({ v: 0, quadro: 0, preso: false, ocupado: false, desde: 0, dica: 0, pede: 0, pediu: 0, virtual: false, vivo: true }));
  useEffect(() => {
    confirma.current = onConfirm;
  });
  const pinta = (v) => {
    m.v = v;
    no.current?.style.setProperty("--v", v.toFixed(4));
    motor.current?.vai(v);
  };
  const corre = (ate, ms, fim) => {
    cancelAnimationFrame(m.quadro);
    const de = m.v;
    let antes = 0, foi = 0;
    const anda = (agora) => {
      foi += antes ? Math.min(SALTO, agora - antes) : 0;
      antes = agora;
      const u = Math.min(1, foi / Math.max(1, ms));
      pinta(de + (ate - de) * (ate ? u : 1 - (1 - u) ** 3));
      if (u < 1) m.quadro = requestAnimationFrame(anda);
      else fim?.();
    };
    m.quadro = requestAnimationFrame(anda);
  };
  const esquece = () => {
    clearTimeout(m.pede);
    setPede(false);
  };
  const faz = async () => {
    m.preso = false;
    m.ocupado = true;
    pinta(1);
    esquece();
    setErro(null);
    setDica(false);
    setFase("faz");
    try {
      await confirma.current?.();
      if (m.vivo) setFase("feito");
    } catch (e) {
      m.ocupado = false;
      if (!m.vivo) return;
      setErro((typeof errorText === "function" ? errorText(e) : errorText) ?? t("aui.ask.failed"));
      setFase("livre");
      corre(0, VOLTA);
    }
  };
  const desce = () => {
    if (disabled || m.ocupado || m.preso) return;
    m.preso = true;
    m.desde = performance.now();
    esquece();
    setErro(null);
    setDica(false);
    setFase("segura");
    corre(1, Math.max(MENOR, duration) * (1 - m.v), faz);
  };
  const solta = (explica2) => {
    if (!m.preso) return;
    m.preso = false;
    setFase("livre");
    corre(0, VOLTA);
    if (explica2 !== true || performance.now() - m.desde > TOQUE) return;
    setDica(true);
    clearTimeout(m.dica);
    m.dica = setTimeout(() => setDica(false), DICA);
  };
  const clica = (e) => {
    const semDedo = m.virtual || e.detail === 0;
    m.virtual = false;
    if (!semDedo || disabled || m.ocupado || m.preso) return;
    if (!pede) {
      m.pediu = performance.now();
      setErro(null);
      setPede(true);
      clearTimeout(m.pede);
      m.pede = setTimeout(() => setPede(false), PEDE);
    } else if (performance.now() - m.pediu > REPIQUE) faz();
  };
  useLayoutEffect(() => {
    const el = linha.current, x = motor.current = traco([el], () => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: 2 }), { direto: true, prende: true }), ro = new ResizeObserver(() => x.desenha());
    ro.observe(el);
    return () => {
      ro.disconnect();
      x.fim();
      motor.current = null;
    };
  }, []);
  useEffect(() => {
    m.vivo = true;
    const some = () => {
      if (document.hidden) solta();
    };
    document.addEventListener("visibilitychange", some);
    return () => {
      m.vivo = false;
      m.preso = false;
      document.removeEventListener("visibilitychange", some);
      cancelAnimationFrame(m.quadro);
      clearTimeout(m.dica);
      clearTimeout(m.pede);
    };
  }, []);
  useEffect(() => {
    if (disabled) {
      solta();
      esquece();
    }
  }, [disabled]);
  const pronto = doneLabel ?? t("aui.ask.done"), indo = busyLabel ?? t("aui.hold.busy"), explica = hintLabel ?? t("aui.hold.hint"), denovo = againLabel ?? t("aui.hold.again");
  const texto = fase === "feito" ? pronto : fase === "faz" ? indo : pede ? denovo : dica ? explica : erro ? retryLabel ?? t("aui.hold.retry") : children;
  return /* @__PURE__ */ jsxs("div", { className: ["ob-prende", className].filter(Boolean).join(" "), style, children: [
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: erro ?? (fase === "feito" ? pronto : fase === "faz" ? indo : pede ? denovo : dica ? explica : "") }),
    /* @__PURE__ */ jsx(Gaveta, { erro, children: /* @__PURE__ */ jsx("div", { className: "ob-prende__tampa", children: /* @__PURE__ */ jsxs(
      "button",
      {
        ...rest,
        ref: junta(no, ref),
        type: "button",
        className: "ob-prende__botao",
        "data-fase": fase,
        disabled,
        "aria-busy": fase === "faz" || void 0,
        "aria-disabled": fase === "faz" || fase === "feito" || void 0,
        onPointerDown: (e) => {
          if (e.button) return;
          m.virtual = inventado(e.nativeEvent);
          if (m.virtual) return;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
          }
          desce();
        },
        onPointerUp: () => solta(true),
        onPointerCancel: solta,
        onLostPointerCapture: solta,
        onBlur: () => {
          solta();
          esquece();
        },
        onContextMenu: (e) => e.preventDefault(),
        onKeyDown: (e) => {
          if (!tecla(e)) return;
          e.preventDefault();
          if (!e.repeat) desce();
        },
        onKeyUp: (e) => {
          if (tecla(e)) {
            e.preventDefault();
            solta(true);
          }
        },
        onClick: clica,
        children: [
          /* @__PURE__ */ jsx("span", { className: "ob-prende__texto", children: /* @__PURE__ */ jsxs("span", { children: [
            fase === "feito" && /* @__PURE__ */ jsx(Desenho, { nome: "check" }),
            /* @__PURE__ */ jsx("span", { children: texto })
          ] }, String(fase === "segura" ? "livre" : fase) + pede + dica + Boolean(erro)) }),
          /* @__PURE__ */ jsx("span", { ref: linha, className: "ob-prende__linha", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { className: "ob-prende__disco", "aria-hidden": "true", children: fase === "faz" ? /* @__PURE__ */ jsx(Espera, {}) : /* @__PURE__ */ jsx(Desenho, { nome: icon, size: 20 }) })
        ]
      }
    ) }) })
  ] });
}
