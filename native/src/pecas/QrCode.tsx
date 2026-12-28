import { useMemo } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { pecas } from '../base/pecas';
import { desenhaQr } from '../base/qr';
import { useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { Relevo } from '../interno/Relevo';

const P = pecas.QrCode;

export type QrCodeProps = {
  /** O que a câmera lê. Até 2331 bytes. Não sai do aparelho. */
  value: string;
  /** O nome para o leitor de tela: para que serve o código. Nunca o conteúdo dele. */
  label: string;
  /** O lado do código, sem a margem clara. */
  size?: number;
  style?: StyleProp<ViewStyle>;
};

/** Um código para outra câmera ler: a placa clara, igual nos dois temas, dentro de um sulco. */
export function QrCode({ value, label, size = P.lado, style }: QrCodeProps) {
  const { tema } = useTema();
  const { lado, d } = useMemo(() => desenhaQr(value), [value]);
  const total = lado + 2 * P.margem;
  const inteiro = Math.ceil((size * total) / lado);
  return (
    <Relevo sombra="inset" raio={P.raio} style={[estilos.sulco, style]}>
      <View accessible accessibilityRole="image" accessibilityLabel={label} style={[estilos.placa, { boxShadow: tokens.sombra[tema].knob }]}>
        <Svg width={inteiro} height={inteiro} viewBox={`${-P.margem} ${-P.margem} ${total} ${total}`} accessible={false}>
          <Path d={d} fill={P.tinta} />
        </Svg>
      </View>
    </Relevo>
  );
}

const estilos = StyleSheet.create({
  sulco: { alignSelf: 'center', padding: P.folga },
  placa: { borderRadius: P.placa.raio, backgroundColor: P.placa.cor },
});
