import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { CamadaDoEstado } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useValor } from '../interno/useValor';

const P = pecas.Switch;

export type SwitchProps = {
  label?: string;
  description?: string;
  /** Onde fica a chave: antes do texto, ou no fim da linha. */
  placement?: 'start' | 'end';
  size?: 'sm' | 'md';
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  /** O nome para o leitor de tela, quando não há `label`. */
  'aria-label'?: string;
  onChange?: (checked: boolean) => void;
  style?: StyleProp<ViewStyle>;
};

/** Liga e desliga na hora. O toque alcança a linha toda. */
export function Switch({ label, description, placement = 'start', size = 'md', checked, defaultChecked = false, disabled = false, 'aria-label': rotulo, onChange, style }: SwitchProps) {
  const { quieto } = useTema();
  const { fontScale } = useWindowDimensions();
  const [ligada, muda] = useValor(checked, defaultChecked, onChange);
  const lado = useSharedValue(ligada ? 1 : 0);
  const cor = useSharedValue(ligada ? 1 : 0);
  useEffect(() => {
    lado.set(anima(ligada ? 1 : 0, P.desliza, quieto));
    cor.set(anima(ligada ? 1 : 0, P.cor, quieto));
  }, [cor, lado, ligada, quieto]);
  const { largura, altura } = P[size];
  const nome = rotulo ?? label;
  // A primeira linha do texto fica na altura do meio da chave.
  const desce = Math.max(0, (altura - P.nome.lineHeight * fontScale) / 2);
  // Com a letra grande é a chave que desce, para o meio da primeira linha.
  const chaveDesce = label ? Math.max(0, (P.nome.lineHeight * fontScale - altura) / 2) : 0;
  const texto =
    label || description ? (
      <View key="texto" style={[estilos.texto, { paddingTop: desce }]}>
        {label ? <Texto medidas={P.nome}>{label}</Texto> : null}
        {description ? (
          <Texto medidas={P.descricao} cor="muted">
            {description}
          </Texto>
        ) : null}
      </View>
    ) : null;
  return (
    <Toque
      aperta={P.aperta}
      raio={altura / 2}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={description ? [nome, description].filter(Boolean).join('. ') : nome}
      accessibilityState={{ checked: ligada, disabled }}
      onPress={() => muda(!ligada)}
      style={[estilos.linha, { gap: placement === 'end' ? P.vaoNoFim : P.vao }, !texto && estilos.sozinha, style, disabled && { opacity: P.desligado }]}
    >
      {(apertada) => {
        const chave = (
          <View key="chave" style={{ width: largura, height: altura, marginTop: chaveDesce }}>
            <CamadaDoEstado aparece={cor} avesso>
              <Relevo sombra="insetSm" raio={altura / 2} style={StyleSheet.absoluteFill} />
            </CamadaDoEstado>
            <CamadaDoEstado aparece={cor}>
              <Relevo sombra="insetPrimary" fundo="primary" raio={altura / 2} style={StyleSheet.absoluteFill} />
            </CamadaDoEstado>
            <Bolinha lado={lado} apertada={apertada} tamanho={altura - 2 * P.folga} desliza={largura - altura} />
          </View>
        );
        return placement === 'end' ? [texto, chave] : [chave, texto];
      }}
    </Toque>
  );
}

/** Apertada, ela estica para o lado aonde vai: ligada, a ponta da direita não sai do lugar. */
function Bolinha({ lado, apertada, tamanho, desliza }: { lado: SharedValue<number>; apertada: SharedValue<number>; tamanho: number; desliza: number }) {
  const lugar = useAnimatedStyle(() => ({
    width: tamanho + P.estica * apertada.get(),
    transform: [{ translateX: interpolate(lado.get(), [0, 1], [0, desliza - P.estica * apertada.get()]) }],
  }));
  return (
    <Animated.View style={[estilos.bolinha, { height: tamanho }, lugar]}>
      <Relevo sombra="knob" raio={tamanho / 2} style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'flex-start' },
  sozinha: { alignSelf: 'flex-start' },
  texto: { flex: 1, minWidth: 0 },
  bolinha: { position: 'absolute', top: P.folga, left: P.folga },
});
