import type { ReactNode } from 'react';
import { StyleSheet, type AccessibilityState, type StyleProp, type ViewStyle } from 'react-native';
import { useDerivedValue } from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { Papel } from '../base/toque';
import { Relevo, type Sombra } from './Relevo';
import { Toque } from './Toque';
import { useAnda } from './useAnda';

const P = pecas.Apps;

type Props = {
  rotulo: string;
  tamanho?: number;
  sombra?: Sombra;
  /** A sombra de quando está apertado. */
  funda?: Sombra;
  /** Continua afundado depois do toque: ligado, ou esperando a resposta. */
  afundado?: boolean;
  /** Para um botão que liga e desliga. */
  ligado?: boolean;
  estado?: AccessibilityState;
  papel?: Papel;
  disabled?: boolean;
  onClick?: () => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** O botão redondo das peças de app, só com o ícone. */
export function Redondo({ rotulo, tamanho = P.redondo.tamanho, sombra = 'raisedSm', funda = 'inset', afundado = false, ligado, estado, papel, disabled = false, onClick, style, children }: Props) {
  const { quieto } = useTema();
  const preso = useAnda(afundado ? 1 : 0, P.aperta, quieto);
  return (
    <Toque
      papel={papel}
      aperta={P.aperta}
      raio={tamanho / 2}
      disabled={disabled}
      accessibilityLabel={rotulo}
      accessibilityRole={ligado === undefined ? 'button' : 'togglebutton'}
      accessibilityState={{ disabled, ...(ligado !== undefined && { checked: ligado }), ...estado }}
      onPress={onClick}
      style={[{ width: tamanho, height: tamanho }, estilos.meio, style]}
    >
      {(apertada) => (
        <>
          <Fundo apertada={apertada} preso={preso} sombra={sombra} funda={funda} raio={tamanho / 2} />
          {children}
        </>
      )}
    </Toque>
  );
}

type PropsDoFundo = { apertada: ReturnType<typeof useAnda>; preso: ReturnType<typeof useAnda>; sombra: Sombra; funda: Sombra; raio: number };
function Fundo({ apertada, preso, sombra, funda, raio }: PropsDoFundo) {
  const quanto = useDerivedValue(() => Math.max(apertada.get(), preso.get()));
  return <Relevo sombra={sombra} outra={funda} quanto={quanto} raio={raio} style={StyleSheet.absoluteFill} />;
}

const estilos = StyleSheet.create({ meio: { alignItems: 'center', justifyContent: 'center' } });
