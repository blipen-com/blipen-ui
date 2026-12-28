import { useEffect, useRef } from 'react';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';

import { anima, type Movimento } from '../base/movimento';

/** Um número que desliza até o valor novo. Na primeira vez, já nasce nele. */
export function useAnda(ate: number, movimento: Movimento, quieto: boolean): SharedValue<number> {
  const valor = useSharedValue(ate);
  const lugar = useRef(ate);
  useEffect(() => {
    if (lugar.current === ate) return;
    lugar.current = ate;
    valor.set(anima(ate, movimento, quieto));
  }, [ate, movimento, quieto, valor]);
  return valor;
}
