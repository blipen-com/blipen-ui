"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho, Espera, Gaveta, junta } from "../interno/miudos.mjs";
import { traco } from "../interno/traco.mjs";
const VOLTA = 380;
const TOQUE = 8, FOLGA = 4;
const DICA = 1800;
const PEDE = 6e3, REPIQUE = 400;
const inventado = (e) => e.width === 0 && e.height === 0 || e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse";
const tecla = (e) => e.key === " " || e.key === "Enter";
export function HoldButton({ children, icon = "send", onConfirm, busyLabel, doneLabel, hintLabel, againLabel, errorText, retryLabel, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [fase, setFase] = useState("livre"), [erro, setErro] = useState(null), [dica, setDica] = useState(false), [pede, setPede] = useState(false);
  const no = useRef(null), linha = useRef(null), disco = useRef(null), motor = useRef(null), confirma = useRef(onConfirm);
  const [m] = useState(() => ({ v: 0, quadro: 0, preso: false, ocupado: false, dedo: null, dica: 0, pede: 0, pediu: 0, virtual: false, vivo: true }));
  useEffect(() => {
    confirma.current = onConfirm;
  });
  const pinta = (v) => {
    m.v = v;
    no.current?.style.setProperty("--v", v.toFixed(4));
    motor.current?.vai(v);
  };
  const volta = () => {
    cancelAnimationFrame(m.quadro);
    const de = m.v;
    let desde = 0;
    const anda = (agora) => {
      desde || (desde = agora);
      const u = Math.min(1, (agora - desde) / VOLTA);
      pinta(de * (1 - u) ** 3);
      if (u < 1) m.quadro = requestAnimationFrame(anda);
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
      volta();
    }
  };
  const desce = (e) => {
    if (disabled || m.ocupado || m.preso) return;
    const b = no.current.getBoundingClientRect(), d = disco.current.getBoundingClientRect(), margem = d.top - b.top;
    m.dedo = { id: e.pointerId, x: e.clientX, de: m.v, curso: Math.max(1, b.width - d.width - 2 * margem), lado: getComputedStyle(no.current).direction === "rtl" ? -1 : 1, foi: 0 };
    if (Math.abs(e.clientX - d.left - d.width / 2) > d.width / 2 + margem) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
    }
    cancelAnimationFrame(m.quadro);
    m.preso = true;
    esquece();
    setErro(null);
    setDica(false);
    setFase("arrasta");
  };
  const leva = (e) => {
    const q = m.dedo;
    if (q?.id !== e.pointerId) return;
    const foi = (e.clientX - q.x) * q.lado, x = q.de * q.curso + foi;
    q.foi = Math.max(q.foi, Math.abs(foi));
    if (!m.preso) return;
    if (x >= q.curso - FOLGA) faz();
    else pinta(Math.max(0, x / q.curso));
  };
  const solta = (e) => {
    const q = m.dedo;
    if (e?.pointerId !== void 0 && q?.id !== e.pointerId) return;
    m.dedo = null;
    if (m.preso) {
      m.preso = false;
      setFase("livre");
      volta();
    }
    if (e?.type !== "pointerup" || disabled || m.ocupado || q.foi > TOQUE) return;
    esquece();
    setErro(null);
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
          if (!m.virtual) desce(e);
        },
        onPointerMove: leva,
        onPointerUp: solta,
        onPointerCancel: solta,
        onLostPointerCapture: solta,
        onBlur: () => {
          solta();
          esquece();
        },
        onContextMenu: (e) => e.preventDefault(),
        onKeyDown: (e) => {
          if (e.repeat && tecla(e)) e.preventDefault();
        },
        onClick: clica,
        children: [
          /* @__PURE__ */ jsx("span", { className: "ob-prende__texto", children: /* @__PURE__ */ jsxs("span", { children: [
            fase === "feito" && /* @__PURE__ */ jsx(Desenho, { nome: "check" }),
            /* @__PURE__ */ jsx("span", { children: texto })
          ] }, String(fase === "arrasta" ? "livre" : fase) + pede + dica + Boolean(erro)) }),
          /* @__PURE__ */ jsx("span", { ref: linha, className: "ob-prende__linha", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { ref: disco, className: "ob-prende__disco", "aria-hidden": "true", children: fase === "faz" ? /* @__PURE__ */ jsx(Espera, {}) : /* @__PURE__ */ jsx(Desenho, { nome: icon, size: 20 }) })
        ]
      }
    ) }) })
  ] });
}
