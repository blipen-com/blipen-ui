import { useEffect, useState } from 'react';
import { useSharedValue } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';

/** Se o campo está em uso, e quanto dele já afundou, de 0 a 1. */
export function useFoco() {
  const { quieto } = useTema();
  const [foco, setFoco] = useState(false);
  const focado = useSharedValue(0);
  useEffect(() => {
    focado.set(anima(foco ? 1 : 0, pecas.TextField.foco, quieto));
  }, [foco, focado, quieto]);
  return { foco, setFoco, focado };
}
