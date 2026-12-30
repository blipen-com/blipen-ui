import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import { anima, type Movimento } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useToque, type Papel } from '../base/toque';

/** Rolar a tela começa com o dedo em um botão: a batida espera este tempo (ms) e desiste se o dedo andar (pontos). */
const ESPERA = 40;
const ANDOU = 3;
const agora = () => Date.now();

type Props = Omit<PressableProps, 'style' | 'children' | 'onPressIn' | 'onPressOut'> & {
  ref?: Ref<ViewInstance>;
  aperta: Movimento;
  raio: number;
  afasta?: number;
  style?: StyleProp<ViewStyle>;
  /** O que a peça é para a mão. Sem ele, a que tem estado (marcada, escolhida) é uma escolha, e as outras são botões. */
  papel?: Papel;
  /** O dedo apertou ou soltou. */
  onAperta?: (sim: boolean) => void;
  /** Recebe quanto a peça está apertada, de 0 a 1. */
  children: (apertada: SharedValue<number>) => ReactNode;
};

/** O que todo botão do Relevo tem em comum: afunda ao toque e mostra o contorno de foco com teclado físico. */
export function Toque({ aperta, raio, afasta = pecas.foco.afasta, style, children, onFocus, onBlur, onPress, onAperta, papel, ...resto }: Props) {
  const { cor, quieto } = useTema();
  const { aoUsar } = useFuncoes();
  const apertada = useSharedValue(0);
  const [foco, setFoco] = useState(false);

  const { bate, prepara } = useToque();
  // Uma tecla sente a descida e a subida. O resto bate uma vez, quando o toque vale.
  const { checked, selected } = resto.accessibilityState ?? {};
  const sou = papel ?? (checked === undefined && selected === undefined ? 'botao' : 'escolha');
  const tecla = sou === 'botao' || sou === 'firme';
  const dedo = useRef<{ espera?: ReturnType<typeof setTimeout>; noDedo: boolean; desceu: number; x: number; y: number }>({ noDedo: false, desceu: 0, x: 0, y: 0 });
  const desiste = () => clearTimeout(dedo.current.espera);
  const desce = () => {
    desiste();
    if (dedo.current.desceu) return;
    dedo.current.desceu = agora();
    bate(sou === 'firme' ? 'afundaFirme' : 'afunda');
  };
  useEffect(() => {
    const d = dedo.current;
    return () => clearTimeout(d.espera);
  }, []);
  return (
    <Pressable
      accessibilityRole="button"
      android_disableSound={false}
      // O leitor de tela e o teclado físico acionam sem um toque na tela.
      onPress={(e) => {
        aoUsar?.();
        // Acionada sem o dedo, a descida anterior já passou.
        if (!dedo.current.noDedo) dedo.current.desceu = 0;
        dedo.current.noDedo = false;
        // Um toque mais curto que a espera também desce.
        if (tecla) desce();
        else if (sou !== 'nenhum') bate(sou === 'linha' ? 'linha' : 'escolhe');
        onPress?.(e);
      }}
      // O React Native demora até 130 ms para avisar que o toque virou rolagem: quem diz que o dedo andou é o próprio dedo.
      onTouchStart={({ nativeEvent: { pageX, pageY } }) => {
        dedo.current.x = pageX;
        dedo.current.y = pageY;
      }}
      onTouchMove={({ nativeEvent: { pageX, pageY } }) => {
        if (Math.hypot(pageX - dedo.current.x, pageY - dedo.current.y) > ANDOU) desiste();
      }}
      onTouchCancel={desiste}
      onPressIn={() => {
        if (sou !== 'nenhum') prepara();
        dedo.current.noDedo = true;
        dedo.current.desceu = 0;
        if (tecla) {
          desiste();
          dedo.current.espera = setTimeout(desce, ESPERA);
        }
        apertada.set(anima(1, aperta, quieto));
        onAperta?.(true);
      }}
      onPressOut={() => {
        desiste();
        // Colada na descida, a subida seria uma batida só, mais forte.
        if (tecla && dedo.current.desceu && agora() - dedo.current.desceu >= ESPERA) bate('sobe');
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
