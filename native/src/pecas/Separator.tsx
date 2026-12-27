import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { pecas } from '../base/pecas';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';

const P = pecas.Separator;

export type SeparatorProps = {
  orientation?: 'horizontal' | 'vertical';
  /** Uma palavra no meio da linha, só na horizontal. */
  label?: string;
  style?: StyleProp<ViewStyle>;
};

/** Uma linha afundada entre dois assuntos. O leitor de tela não para nela, só na palavra. */
export function Separator({ orientation = 'horizontal', label, style }: SeparatorProps) {
  if (orientation === 'vertical') return <Relevo sombra="insetSm" raio={P.emPe.largura / 2} style={[estilos.emPe, style]} />;
  if (!label) return <Relevo sombra="insetSm" raio={P.altura / 2} style={[estilos.deitada, style]} />;
  return (
    <View style={[estilos.linha, style]}>
      <Relevo sombra="insetSm" raio={P.altura / 2} style={estilos.risco} />
      <Texto medidas={P} cor="muted" style={estilos.texto}>
        {label}
      </Texto>
      <Relevo sombra="insetSm" raio={P.altura / 2} style={estilos.risco} />
    </View>
  );
}

const estilos = StyleSheet.create({
  emPe: { width: P.emPe.largura, height: P.emPe.altura },
  deitada: { height: P.altura, alignSelf: 'stretch' },
  linha: { flexDirection: 'row', alignItems: 'center', gap: P.vao },
  risco: { flex: 1, minWidth: P.minimo, height: P.altura },
  texto: { maxWidth: `${P.nome * 100}%`, textAlign: 'center' },
});
