import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { Easing, ReduceMotion, useReducedMotion, withTiming } from 'react-native-reanimated';

export type Movimento = { readonly duracao: number; readonly curva: readonly [number, number, number, number] | readonly number[] };

/**
 * A opção "reduzir movimento" do aparelho, acompanhada ao vivo. A do Reanimated só lê uma vez, na
 * abertura do app, mas na hora: serve de valor inicial, para nada se mexer antes da resposta do sistema.
 */
export function useQuieto(): boolean {
  const [quieto, setQuieto] = useState(useReducedMotion());
  useEffect(() => {
    let vale = true;
    AccessibilityInfo.isReduceMotionEnabled().then((ligado) => {
      if (vale) setQuieto(ligado);
    });
    const escuta = AccessibilityInfo.addEventListener('reduceMotionChanged', setQuieto);
    return () => {
      vale = false;
      escuta.remove();
    };
  }, []);
  return quieto;
}

/** Leva um valor até `fim` no tempo e na curva da biblioteca. Com movimento reduzido, na hora. Serve também dentro de um gesto. */
export function anima(fim: number, movimento: Movimento, quieto: boolean) {
  'worklet';
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = movimento.curva;
  return withTiming(fim, {
    duration: quieto ? 0 : movimento.duracao,
    easing: Easing.bezier(x1, y1, x2, y2),
    reduceMotion: ReduceMotion.Never,
  });
}
