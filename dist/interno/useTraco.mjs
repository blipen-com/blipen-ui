"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { useLayoutEffect, useRef } from "react";
function useTraco(ref, destino, monta) {
  const motor = useRef(null);
  useLayoutEffect(() => {
    const m = motor.current = monta(ref.current);
    const ro = new ResizeObserver(() => m.desenha());
    ro.observe(ref.current);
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
export { useTraco };
