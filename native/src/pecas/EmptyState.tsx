import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { Relevo } from '../interno/Relevo';
import { Texto, TextoEquilibrado } from '../interno/Texto';
import { Icon } from './Icon';

const P = pecas.EmptyState;
const LETRA = { fontSize: P.fontSize, lineHeight: P.lineHeight };

export type EmptyStateProps = {
  title: string;
  text?: string;
  /** Um botão, ou mais de um lado a lado. */
  action?: ReactNode;
  /** Padrão: um arquivo. `null` tira a placa. */
  icon?: NomeDoIcone | null;
  /** Solto na tela, sem o sulco em volta. */
  bare?: boolean;
  /** Ocupa a altura toda, com o conteúdo no meio. */
  tall?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Estado vazio: o que falta, em uma frase, e a ação. Serve também para uma lista que não chegou, com o ícone `alert`. */
export function EmptyState({ title, text, action, icon, bare = false, tall = false, style }: EmptyStateProps) {
  const dentro = (
    <>
      {icon === null ? null : (
        <Relevo sombra="raisedSm" raio={P.placa / 2} style={estilos.placa}>
          {icon === undefined ? <Arquivo /> : <Icon name={icon} size={P.icone} color="muted" />}
        </Relevo>
      )}
      <View accessible accessibilityLabel={text ? `${title}. ${text}` : title} style={[estilos.textos, icon !== null && { marginTop: P.titulo }]}>
        <Texto medidas={{ ...LETRA, fontWeight: P.peso }} style={estilos.meio}>
          {title}
        </Texto>
        {text ? (
          <TextoEquilibrado medidas={LETRA} cor="muted" style={estilos.meio}>
            {text}
          </TextoEquilibrado>
        ) : null}
      </View>
      {action ? <View style={estilos.acao}>{action}</View> : null}
    </>
  );
  const altura = tall && estilos.alto;
  return bare ? (
    <View style={[estilos.solto, altura, style]}>{dentro}</View>
  ) : (
    <Relevo sombra="inset" raio={P.raio} style={[estilos.base, altura, style]}>
      {dentro}
    </Relevo>
  );
}

function Arquivo() {
  const { cor } = useTema();
  return (
    <Svg width={P.icone} height={P.icone} viewBox="0 0 24 24" accessible={false}>
      {P.arquivo.desenhos.map(({ d }) => (
        <Path key={d} d={d} fill="none" stroke={cor.muted} strokeWidth={P.arquivo.traco} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </Svg>
  );
}

const estilos = StyleSheet.create({
  base: { alignItems: 'center', paddingTop: P.cima, paddingHorizontal: P.lados, paddingBottom: P.baixo },
  solto: { alignItems: 'center' },
  alto: { flexGrow: 1, justifyContent: 'center' },
  placa: { width: P.placa, height: P.placa, alignItems: 'center', justifyContent: 'center' },
  textos: { gap: P.texto, maxWidth: P.largura },
  meio: { textAlign: 'center' },
  acao: { marginTop: P.acao, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: P.entreAcoes },
});
