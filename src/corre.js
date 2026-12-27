// O que as peças de painel dividem: o traço laranja preso a um elemento e o número que corre até o valor novo, junto com ele.
import { useLayoutEffect, useRef, useState } from "react";
import { quieto } from "./movimento.js";
import { traco } from "./traco.js";

export const DURA = 700; // ms: o tempo do traço, em traco.js

/** Leva o traço de `ref` até `destino` (de 0 a 1, ou "espera"). `medida` recebe o elemento e roda de novo quando ele muda de tamanho; `opcoes` são as de traco.js. */
export function useLinha(ref, destino, medida, opcoes) {
  const motor = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current, m = (motor.current = traco([el], () => medida(el), { prende: true, ...opcoes })), ro = new ResizeObserver(() => m.desenha());
    ro.observe(el);
    return () => { ro.disconnect(); m.fim(); motor.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { motor.current?.vai(destino); }, [destino]);
}

/** O valor a mostrar agora. Quando `alvo` muda, corre do antigo ao novo; na abertura da página, já é o certo. */
export function useCorre(alvo) {
  const [mostra, setMostra] = useState(alvo), agora = useRef(alvo);
  useLayoutEffect(() => {
    const de = agora.current;
    if (Object.is(de, alvo)) return;
    const chega = () => { agora.current = alvo; setMostra(alvo); };
    if (typeof de !== "number" || typeof alvo !== "number" || quieto() || document.hidden) return chega();
    const casas = Number.isInteger(alvo) ? 1 : 100;
    let quadro = 0, comeco = 0;
    const anda = (t) => {
      comeco ||= t;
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
