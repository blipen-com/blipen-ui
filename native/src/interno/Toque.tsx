import { useState, type ReactNode, type Ref } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import { anima, type Movimento } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';

type Props = Omit<PressableProps, 'style' | 'children' | 'onPressIn' | 'onPressOut'> & {
  ref?: Ref<ViewInstance>;
  aperta: Movimento;
  raio: number;
  afasta?: number;
  style?: StyleProp<ViewStyle>;
  /** O dedo apertou ou soltou. */
  onAperta?: (sim: boolean) => void;
  /** Recebe quanto a peça está apertada, de 0 a 1. */
  children: (apertada: SharedValue<number>) => ReactNode;
};

/** O que todo botão do Relevo tem em comum: afunda ao toque e mostra o contorno de foco com teclado físico. */
export function Toque({ aperta, raio, afasta = pecas.foco.afasta, style, children, onFocus, onBlur, onPress, onAperta, ...resto }: Props) {
  const { cor, quieto } = useTema();
  const { aoUsar } = useFuncoes();
  const apertada = useSharedValue(0);
  const [foco, setFoco] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      android_disableSound={false}
      // O leitor de tela e o teclado físico acionam sem um toque na tela.
      onPress={(e) => {
        aoUsar?.();
        onPress?.(e);
      }}
      onPressIn={() => {
        apertada.set(anima(1, aperta, quieto));
        onAperta?.(true);
      }}
      onPressOut={() => {
        apertada.set(anima(0, aperta, quieto));
        onAperta?.(false);
      }}
      onFocus={(e) => {
        setFoco(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFoco(false);
        onBlur?.(e);
      }}
      style={[
        { borderRadius: raio },
        foco && { outlineWidth: pecas.foco.grosso, outlineStyle: 'solid', outlineColor: cor.focus, outlineOffset: afasta },
        style,
      ]}
      {...resto}
    >
      {children(apertada)}
    </Pressable>
  );
}
