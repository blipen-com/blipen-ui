"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/foco.mjs";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatNumber } from "../interno/idiomas.mjs";
import { quieto } from "../interno/movimento.mjs";
export const ARCO = 270, COMECO = -135;
const SEGUE = 45, VIAJA = 120;
const PAUSA = 200;
const prende = (n, a, b) => Math.min(b, Math.max(a, n));
const casas = (n) => {
  const [m, e = 0] = String(n).split("e");
  return prende((m.split(".")[1] ?? "").length - e, 0, 12);
};
export function useGiro({ value, defaultValue, onChange, min, max, step, format, salta = Infinity, folga = 0, recolhido = false }) {
  const vao = max - min > 0 ? max - min : 0, passo = step > 0 ? step : 1, digitos = Math.max(casas(passo), casas(min));
  const ultimo = Math.floor(vao / passo + 1e-9);
  const ajusta = (v) => +(min + prende(Math.round((v - min) / passo) || 0, 0, ultimo) * passo).toFixed(digitos);
  const escreve = format ?? ((n) => formatNumber(n, { minimumFractionDigits: casas(passo), maximumFractionDigits: digitos }));
  const parte = (v) => vao ? (v - min) / vao : 0;
  const [proprio, setProprio] = useState(defaultValue ?? min);
  const atual = ajusta(value !== void 0 ? value : proprio), destino = recolhido ? 0 : parte(atual);
  const campo = useRef(null), disco = useRef(null), arrasto = useRef(null);
  const escrito = escreve(atual);
  const [g] = useState(() => ({ pos: destino, alvo: destino, quadro: 0, ritmo: VIAJA, dito: atual, recolhido, inicio: { pos: destino, texto: escrito } }));
  Object.assign(g, { campo, disco, atual, passo, escreve, passos: ultimo, pontas: [escreve(min), escreve(ajusta(max))], textoEm: (pos) => escreve(ajusta(min + pos * vao)) });
  const anda = () => {
    if (quieto()) {
      g.pos = g.alvo;
      return g.desenha(Infinity);
    }
    if (g.quadro) return;
    let antes;
    const quadro = (t) => {
      const ms = antes === void 0 ? 16 : Math.min(50, t - antes), falta = g.alvo - g.pos;
      antes = t;
      g.pos = Math.abs(falta) < 8e-4 ? g.alvo : g.pos + falta * (1 - Math.exp(-ms / g.ritmo));
      const ocupado = g.desenha(ms);
      g.quadro = g.pos === g.alvo && !ocupado ? 0 : requestAnimationFrame(quadro);
    };
    g.quadro = requestAnimationFrame(quadro);
  };
  useLayoutEffect(() => {
    if (atual !== g.dito || recolhido !== g.recolhido) {
      g.ritmo = VIAJA;
      g.dito = atual;
      g.recolhido = recolhido;
    }
    g.alvo = destino;
    if (g.pos !== g.alvo) anda();
    else if (!g.quadro) g.desenha(Infinity);
  });
  useEffect(() => () => {
    cancelAnimationFrame(g.quadro);
    g.quadro = 0;
  }, [g]);
  const muda = (v, ritmo) => {
    const novo = ajusta(v);
    g.ritmo = ritmo;
    if (novo === g.dito) return;
    g.dito = novo;
    if (value === void 0) setProprio(novo);
    onChange?.(novo);
  };
  g.gira = (f, ritmo) => muda(min + prende(f, 0, 1) * vao, ritmo);
  const onde = (e) => {
    const r = disco.current.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    return { a: Math.atan2(x, -y) * 180 / Math.PI, d: Math.hypot(x, y) * 2 / r.width };
  };
  const pega = (e) => {
    if (e.button !== 0 || arrasto.current || campo.current.matches(":disabled")) return;
    const p = onde(e);
    campo.current.focus({ preventScroll: true });
    try {
      disco.current.setPointerCapture(e.pointerId);
    } catch {
    }
    arrasto.current = { id: e.pointerId, a: p.a, bruto: parte(atual) };
    disco.current.dataset.pega = "";
    if (p.d > salta && Math.abs(p.a - COMECO - parte(atual) * ARCO) >= folga) g.gira(arrasto.current.bruto = prende((p.a - COMECO) / ARCO, 0, 1), VIAJA);
  };
  const arrasta = (e) => {
    const s = arrasto.current;
    if (!s || s.id !== e.pointerId) return;
    const p = onde(e);
    if (p.d < 0.12) {
      s.a = null;
      return;
    }
    if (s.a !== null) {
      const d = (p.a - s.a + 540) % 360 - 180;
      if (d) g.gira(s.bruto = prende(s.bruto + d / ARCO, -1 / 3, 4 / 3), SEGUE);
    }
    s.a = p.a;
  };
  const larga = (e) => {
    if (arrasto.current?.id !== e.pointerId) return;
    arrasto.current = null;
    delete disco.current.dataset.pega;
  };
  useEffect(() => {
    const no = disco.current, r = { t: -Infinity, meu: false, bruto: 0 };
    const vigia = (e) => {
      if (e.timeStamp - r.t > PAUSA) r.meu = no.contains(e.target) ? null : false;
      r.t = e.timeStamp;
    };
    const rola = (e) => {
      if (r.meu === false || e.ctrlKey || campo.current.matches(":disabled")) return;
      const linha = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1, d = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? -e.deltaY : e.deltaX) * linha;
      if (!d) return;
      if (r.meu === null) {
        r.bruto = g.alvo;
        r.meu = d > 0 ? g.alvo < 1 : g.alvo > 0;
        if (!r.meu) return;
      }
      e.preventDefault();
      r.bruto = prende(r.bruto + d / Math.min(2e3, Math.max(1, g.passos) * 100), 0, 1);
      g.gira(r.bruto, SEGUE);
    };
    window.addEventListener("wheel", vigia, { capture: true, passive: true });
    no.addEventListener("wheel", rola, { passive: false });
    return () => {
      window.removeEventListener("wheel", vigia, { capture: true });
      no.removeEventListener("wheel", rola);
    };
  }, [g]);
  g.noCampo = { type: "range", dir: "ltr", min, max, step: passo, value: atual, onChange: (e) => muda(e.target.valueAsNumber, SEGUE) };
  g.noDisco = { ref: disco, "aria-hidden": "true", onMouseDown: (e) => e.preventDefault(), onPointerDown: pega, onPointerMove: arrasta, onPointerUp: larga, onPointerCancel: larga, onLostPointerCapture: larga };
  return g;
}
export const junta = (minha, dele) => (no) => {
  minha.current = no;
  if (typeof dele === "function") return dele(no);
  if (dele) dele.current = no;
};
