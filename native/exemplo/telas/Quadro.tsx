import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { Texto } from '../src/blipen-ui';

/** Uma peça e os estados dela. */
export function Quadro({ nome, lado = false, children }: PropsWithChildren<{ nome: string; /** Um ao lado do outro. */ lado?: boolean }>) {
  return (
    <View style={estilos.quadro}>
      <Texto medidas={{ fontSize: 12, lineHeight: 16, fontWeight: '600' }} cor="muted" accessibilityRole="header">
        {nome}
      </Texto>
      <View style={lado ? estilos.lado : estilos.pilha}>{children}</View>
    </View>
  );
}

const estilos = StyleSheet.create({
  quadro: { gap: 14 },
  lado: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 14 },
  pilha: { gap: 16 },
});
