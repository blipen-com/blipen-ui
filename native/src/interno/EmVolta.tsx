import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useTextos } from '../idiomas/i18n';
import { Gaveta, gavetaDoCampo } from './Gaveta';
import { Texto } from './Texto';

const P = pecas.TextField;

type Props = {
  label?: string;
  /** O nome aparece, mas quem o diz ao leitor de tela é o controle. */
  nomeNoControle?: boolean;
  optional?: boolean;
  required?: boolean;
  hint?: string;
  error?: string | boolean | null;
  /** A conta das letras ou das fichas, no fim da linha de baixo. */
  conta?: string;
  /** A conta passou do limite. */
  passou?: boolean;
  /** O canto do controle: a gaveta acompanha. */
  raio: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  children: (invalido: SharedValue<number>) => ReactNode;
};

/** O que há em volta de todo campo: o nome em cima, a gaveta do aviso e, embaixo, a dica e a conta. */
export function EmVolta({ label, nomeNoControle = true, optional = false, required = false, hint, error, conta, passou = false, raio, disabled = false, style, children }: Props) {
  const { t } = useTextos();
  const comAviso = typeof error === 'string' && error !== '';
  const numero = conta === undefined ? null : (
    <Texto medidas={P.pe} cor={passou ? 'danger' : 'muted'} style={estilos.conta}>
      {conta}
    </Texto>
  );
  return (
    <View style={[estilos.base, style, disabled && { opacity: P.desligado }]}>
      {label ? (
        <View style={estilos.topo} accessibilityElementsHidden={nomeNoControle} importantForAccessibility={nomeNoControle ? 'no-hide-descendants' : 'auto'}>
          <Texto medidas={P.rotulo} style={estilos.rotulo}>
            {label}
            {required ? (
              <Texto medidas={{ ...P.rotulo, fontWeight: '400' }} cor="muted">
                {`${JUNTO}*`}
              </Texto>
            ) : null}
          </Texto>
          {optional && !required ? (
            <Texto medidas={P.opcional} cor="muted">
              {t('aui.optional')}
            </Texto>
          ) : null}
        </View>
      ) : null}
      <Gaveta error={error} medidas={gavetaDoCampo(raio)} aoLado={numero && comAviso ? <View style={estilos.contaNaGaveta}>{numero}</View> : null}>
        {children}
      </Gaveta>
      {!comAviso && (hint || numero) ? (
        <View style={estilos.pe}>
          {hint ? (
            <Texto medidas={P.pe} cor="muted" style={estilos.dica}>
              {hint}
            </Texto>
          ) : (
            <View style={estilos.dica} />
          )}
          {numero}
        </View>
      ) : null}
    </View>
  );
}
/** Um trecho de texto não aceita margem no React Native: um espaço fino, que não quebra a linha, faz os 2 pontos do desenho. */
const JUNTO = '\u202f';

const estilos = StyleSheet.create({
  base: { gap: P.rotulo.vao },
  topo: { flexDirection: 'row', alignItems: 'baseline', gap: P.rotulo.vao },
  rotulo: { flexShrink: 1 },
  pe: { flexDirection: 'row', alignItems: 'flex-start', gap: P.pe.vao },
  dica: { flex: 1 },
  conta: { fontVariant: ['tabular-nums'] },
  contaNaGaveta: { paddingTop: 1 },
});
