import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { gira } from './contasDosApps';

const P = pecas.Apps.rola;

type Props = {
  /** O número: ao crescer, o texto rola para cima; ao diminuir, para baixo. */
  v: number;
  /** Em um círculo, vale o caminho mais curto. */
  volta?: number;
  /** O que está escrito. Só rola quando isto muda. */
  chave: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** O que muda rola: o antigo sai por cima do novo. Mudando depressa, como em um arrasto, troca sem rolar. */
export function Rola({ v, volta, chave, style, children }: Props) {
  const { quieto } = useTema();
  const [visto, setVisto] = useState<{ v: number; chave: string; agora: ReactNode; antes: ReactNode; vez: number; lado: 1 | -1 }>({ v, chave, agora: children, antes: null, vez: 0, lado: 1 });
  if (visto.chave !== chave) {
    const sobe = volta ? gira(v - visto.v, volta) <= volta / 2 : v > visto.v;
    setVisto({ v, chave, agora: children, antes: visto.agora, vez: visto.vez + 1, lado: sobe ? 1 : -1 });
  }
  const { vez, lado } = visto;
  const altura = useSharedValue(0);
  const chegou = useSharedValue(1);
  const rolou = useRef(0);
  useLayoutEffect(() => {
    if (!vez) return;
    const agora = Date.now();
    if (quieto || agora - rolou.current < P.junto) {
      // O que ainda vinha de antes chega na hora.
      chegou.set(1);
      return;
    }
    rolou.current = agora;
    chegou.set(0);
    chegou.set(anima(1, P, false));
  }, [chegou, quieto, vez]);
  const entra = useAnimatedStyle(() => ({ opacity: chegou.get(), transform: [{ translateY: lado * P.parte * altura.get() * (1 - chegou.get()) }] }));
  const sai = useAnimatedStyle(() => ({ opacity: 1 - chegou.get(), transform: [{ translateY: -lado * P.parte * altura.get() * chegou.get() }] }));
  return (
    <View style={style} onLayout={(e) => altura.set(e.nativeEvent.layout.height)}>
      <Animated.View style={entra}>{children}</Animated.View>
      {visto.antes === null ? null : (
        <Animated.View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[StyleSheet.absoluteFill, sai]}>
          {visto.antes}
        </Animated.View>
      )}
    </View>
  );
}
