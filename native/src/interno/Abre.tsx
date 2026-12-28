import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useAnda } from './useAnda';

const P = pecas.Apps;

/** Abre e fecha para baixo. Fechado, o que está dentro não recebe toque nem é lido. `folga` deixa a sombra das peças de dentro passar pelos lados; `embaixo` é a folga de baixo, que não empurra o que vem depois. */
export function Abre({ aberto, folga = 0, embaixo = 0, style, children }: { aberto: boolean; folga?: number; embaixo?: number; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const { quieto } = useTema();
  const alto = useSharedValue(0);
  const abre = useAnda(aberto ? 1 : 0, P.calmo, quieto);
  const aparece = useAnda(aberto ? 1 : 0, P.padrao, quieto);
  const caixa = useAnimatedStyle(() => ({ height: alto.get() * abre.get(), marginBottom: -embaixo * abre.get(), opacity: aparece.get() }));
  return (
    <Animated.View
      pointerEvents={aberto ? 'auto' : 'none'}
      accessibilityElementsHidden={!aberto}
      importantForAccessibility={aberto ? 'auto' : 'no-hide-descendants'}
      style={[estilos.caixa, { marginHorizontal: -folga }, caixa]}
    >
      <View style={[estilos.dentro, { paddingHorizontal: folga }, style]} onLayout={(e) => alto.set(e.nativeEvent.layout.height)}>
        {children}
      </View>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  caixa: { overflow: 'hidden' },
  dentro: { position: 'absolute', top: 0, left: 0, right: 0 },
});
