import { useEffect, useState, type ReactNode } from 'react';
import type { StyleProp, ViewProps, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { anima, type Movimento } from '../base/movimento';
import { useTema } from '../base/tema';

type Props = ViewProps & {
  /** Se entra com movimento. Vale o de quando apareceu: o que já estava na tela não se move. */
  mexe: boolean;
  movimento: Movimento;
  /** De quantos pontos abaixo ele vem. Sem isso, só aparece. */
  de?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** O que chega à tela: aparece e, se tiver `de`, sobe até o lugar. */
export function Surge({ mexe, movimento, de = 0, style, children, ...resto }: Props) {
  const { quieto } = useTema();
  const [entra] = useState(mexe && !quieto);
  const chegou = useSharedValue(entra ? 0 : 1);
  useEffect(() => {
    if (entra) chegou.set(anima(1, movimento, false));
  }, [chegou, entra, movimento]);
  const anda = useAnimatedStyle(() => ({ opacity: chegou.get(), transform: [{ translateY: de * (1 - chegou.get()) }] }));
  return (
    <Animated.View {...resto} style={[style, anda]}>
      {children}
    </Animated.View>
  );
}
