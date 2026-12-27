import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, ReduceMotion, useAnimatedStyle, useSharedValue, withRepeat } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { Anel } from '../interno/Anel';
import { Relevo } from '../interno/Relevo';

const P = pecas.Spinner;

export type SpinnerProps = {
  size?: number;
  /** O que está em andamento. Sem ele o giro é decorativo: quem fala é o botão ou a frase ao lado. */
  label?: string;
  /** A cor do arco. Só muda em um botão que apaga. */
  color?: NomeDaCor;
};

/** O giro: um arco laranja que corre em um sulco redondo. Com movimento reduzido, o arco fica parado e pulsa devagar. */
export function Spinner({ size = P.tamanho, label, color }: SpinnerProps) {
  const { quieto } = useTema();
  const forca = useSharedValue(1);
  useEffect(() => {
    if (!quieto) return;
    // O pulso é o que fica no lugar do movimento: por isso não obedece à opção.
    forca.set(withRepeat(anima(P.pulsa.ate, P.pulsa, false), -1, true, undefined, ReduceMotion.Never));
    return () => {
      cancelAnimation(forca);
      forca.set(1);
    };
  }, [forca, quieto]);
  const pulsa = useAnimatedStyle(() => ({ opacity: forca.get() }));
  return (
    <View
      style={{ width: size, height: size }}
      accessible={label !== undefined}
      accessibilityLabel={label}
      accessibilityRole={label === undefined ? undefined : 'progressbar'}
      accessibilityLiveRegion={label === undefined ? undefined : 'polite'}
    >
      <Relevo sombra="insetSm" raio={size / 2} style={StyleSheet.absoluteFill} />
      <Animated.View style={[StyleSheet.absoluteFill, pulsa]}>
        <Anel key={size} tinta={color} destino="espera" size={size} raio={size * P.raio} grosso={Math.max(P.grossoMinimo, size * P.grosso)} />
      </Animated.View>
    </View>
  );
}
