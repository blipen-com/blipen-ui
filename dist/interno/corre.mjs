"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { useLayoutEffect, useRef, useState } from "react";
import { quieto } from "../interno/movimento.mjs";
import { traco } from "../interno/traco.mjs";
export const DURA = 700;
export function useLinha(ref, destino, medida, opcoes) {
  const motor = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current, m = motor.current = traco([el], () => medida(el), { prende: true, ...opcoes }), ro = new ResizeObserver(() => m.desenha());
    ro.observe(el);
    return () => {
      ro.disconnect();
      m.fim();
      motor.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    motor.current?.vai(destino);
  }, [destino]);
}
export function useCorre(alvo) {
  const [mostra, setMostra] = useState(alvo), agora = useRef(alvo);
  useLayoutEffect(() => {
    const de = agora.current;
    if (Object.is(de, alvo)) return;
    const chega = () => {
      agora.current = alvo;
      setMostra(alvo);
    };
    if (typeof de !== "number" || typeof alvo !== "number" || quieto() || document.hidden) return chega();
    const casas = Number.isInteger(alvo) ? 1 : 100;
    let quadro = 0, comeco = 0;
    const anda = (t) => {
      comeco || (comeco = t);
      const u = Math.min(1, (t - comeco) / DURA);
      if (u >= 1) return chega();
      agora.current = Math.round((de + (alvo - de) * (1 - (1 - u) ** 3)) * casas) / casas;
      setMostra(agora.current);
      quadro = requestAnimationFrame(anda);
    };
    quadro = requestAnimationFrame(anda);
    return () => cancelAnimationFrame(quadro);
  }, [alvo]);
  return mostra;
}
