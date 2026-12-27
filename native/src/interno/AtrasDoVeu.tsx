import { createContext, use, type PropsWithChildren } from 'react';
import { Platform, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { pecas } from '../base/pecas';

/** O React Native só o desenha do Android 12 em diante; antes dele fica só o véu. No iPhone quem borra é a peça da frente. */
const BORRAO = Platform.OS === 'android' ? pecas.Veu.borrao : 0;
/** A intensidade do desfoque do sistema que, no iPhone, dá o mesmo borrão que os 5px da versão React. Não é uma medida em pontos. */
export const BORRAO_DO_IOS = 20;

const Coberta = createContext(false);
/**
 * Se o campo pode receber foco. Atrás de uma folha ou de um diálogo, não: sem nenhum campo em foco, o Android entrega o que se
 * digita em um teclado físico ao primeiro da tela, mesmo coberto.
 */
export const useAoAlcance = (): boolean => !use(Coberta);

export type AtrasDoVeuProps = PropsWithChildren<{
  /** O mesmo valor que a `Folha` ou o `StepDialog` recebe em `veu`. */
  veu: SharedValue<number>;
  /** Há algo aberto por cima. */
  coberta: boolean;
}>;

/** A tela atrás de uma folha ou de um diálogo: borra junto com o véu, some do leitor de tela e não recebe o que se digita. */
export function AtrasDoVeu({ veu, coberta, children }: AtrasDoVeuProps) {
  const borra = useAnimatedStyle(() => ({ filter: veu.get() > 0 ? [{ blur: BORRAO * veu.get() }] : [] }));
  return (
    <Animated.View style={[estilos.tela, BORRAO > 0 && borra]} importantForAccessibility={coberta ? 'no-hide-descendants' : 'auto'} accessibilityElementsHidden={coberta}>
      <Coberta value={coberta}>{children}</Coberta>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({ tela: { flex: 1 } });
