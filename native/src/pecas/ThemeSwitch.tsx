import { useEffect, useRef } from 'react';
import { StyleSheet, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { tokens, type Tema } from '../base/tokens';
import { IconeQueTroca } from '../interno/IconeQueTroca';
import { Relevo } from '../interno/Relevo';
import { Toque } from '../interno/Toque';

const P = pecas.ThemeSwitch;
/** A peça é mais baixa que a área de toque; o que falta fica em volta. */
const ALCANCE = (tokens.medida.touchTarget - P.altura) / 2;

export type ThemeSwitchProps = {
  /** O tema que ela mostra. Padrão: o que está na tela. */
  theme?: Tema;
  /** O que o leitor de tela diz, como "Tema escuro". */
  label: string;
  /** Depois da troca, com o tema novo: é a hora de guardar a escolha. */
  onChange?: (theme: Tema) => void;
  style?: StyleProp<ViewStyle>;
};

/** Troca entre claro e escuro: a bolinha com o sol ou a lua desliza no sulco. O tema novo cresce em círculo do centro dela. */
export function ThemeSwitch({ theme, label, onChange, style }: ThemeSwitchProps) {
  const { quieto, tema, muda } = useTema();
  const escuro = (theme ?? tema) === 'dark';
  const chave = useRef<ViewInstance>(null);
  const lado = useSharedValue(escuro ? 1 : 0);
  useEffect(() => {
    lado.set(anima(escuro ? 1 : 0, P.movimento, quieto));
  }, [escuro, lado, quieto]);
  const bolinha = useAnimatedStyle(() => ({ transform: [{ translateX: P.desliza * lado.get() }] }));
  const troca = () => {
    const novo = escuro ? 'light' : 'dark';
    chave.current?.measureInWindow((x, y, largura, altura) => {
      muda(novo, { x: x + largura / 2, y: y + altura / 2 });
      onChange?.(novo);
    });
  };
  return (
    <Toque
      ref={chave}
      aperta={P.movimento}
      raio={P.altura / 2}
      accessibilityRole="switch"
      accessibilityState={{ checked: escuro }}
      accessibilityLabel={label}
      hitSlop={{ top: ALCANCE, bottom: ALCANCE }}
      onPress={troca}
      style={[estilos.base, style]}
    >
      {() => (
        <Relevo sombra="insetSm" raio={P.altura / 2} style={StyleSheet.absoluteFill}>
          <Animated.View style={[estilos.bolinha, bolinha]}>
            <Relevo sombra="knob" raio={P.bolinha / 2} style={estilos.meio}>
              <IconeQueTroca name={escuro ? 'moon' : 'sun'} size={P.icone} strokeWidth={P.traco} color="accent" />
            </Relevo>
          </Animated.View>
        </Relevo>
      )}
    </Toque>
  );
}

const estilos = StyleSheet.create({
  base: { width: P.largura, height: P.altura },
  bolinha: { position: 'absolute', top: P.folga, left: P.folga },
  meio: { width: P.bolinha, height: P.bolinha, alignItems: 'center', justifyContent: 'center' },
});
