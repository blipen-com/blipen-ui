import { useEffect, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { pecas } from '../base/pecas';
import { SemFundo } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';

const P = pecas.Notice;
export type NoticeTone = 'neutral' | 'success' | 'warning' | 'danger';
const TONS: Record<NoticeTone, { fundo: NomeDaCor; texto: NomeDaCor; tinta: NomeDaCor; icone: Desenhavel; diz: 'assertive' | 'polite' | 'off' }> = {
  neutral: { fundo: 'page', texto: 'ink', tinta: 'muted', icone: null, diz: 'off' },
  success: { fundo: 'successSoft', texto: 'success', tinta: 'success', icone: 'check', diz: 'polite' },
  warning: { fundo: 'warningSoft', texto: 'warning', tinta: 'warning', icone: 'alert', diz: 'off' },
  danger: { fundo: 'dangerSoft', texto: 'danger', tinta: 'danger', icone: 'alert', diz: 'assertive' },
};

/**
 * O Android só usa o hífen opcional (U+00AD) com esta propriedade, que também o deixa partir qualquer outra palavra.
 * Por isso ela só entra no texto que traz um, e em `normal`: `full` parte muito mais.
 */
const hifen = (texto: string) => (texto.includes('\u00AD') ? 'normal' : 'none');

export type NoticeProps = {
  /** A frase: o que houve e o que fazer. */
  children: string;
  /** Neutro conta, sucesso confirma, atenção pede cuidado, perigo é o que não deu certo. */
  tone?: NoticeTone;
  /** Sem ele, o do tom: certo ou alerta. No neutro, nenhum. `null` tira o ícone. */
  icon?: Desenhavel;
  /** Um botão ou mais, embaixo da frase. */
  action?: ReactNode;
  /** Uma frase pequena, depois dos botões. */
  note?: string;
  /** Como o leitor de tela recebe a frase quando ela aparece: na hora, na vez dela ou só ao chegar nela. */
  live?: 'assertive' | 'polite' | 'off';
  style?: StyleProp<ViewStyle>;
};

/** Um aviso dentro da página: um sulco, porque só se lê. O que se toca são os botões dele. */
export function Notice({ children, tone = 'neutral', icon, action, note, live, style }: NoticeProps) {
  const { fontScale } = useWindowDimensions();
  const T = TONS[tone];
  const diz = live ?? T.diz;
  const desenho = icon === undefined ? T.icone : icon;
  // O Android lê a região sozinho; no iPhone é preciso avisar.
  useEffect(() => {
    if (Platform.OS === 'ios' && diz !== 'off') AccessibilityInfo.announceForAccessibilityWithOptions(children, { queue: diz === 'polite' });
  }, [children, diz]);
  return (
    <Relevo sombra="insetSm" fundo={T.fundo} raio={P.raio} style={[estilos.base, style]}>
      {desenho ? (
        <View style={[estilos.icone, { height: P.lineHeight * fontScale }]}>
          <Desenho nome={desenho} size={P.icone} color={T.tinta} />
        </View>
      ) : null}
      <View style={estilos.corpo}>
        {/* Só a frase é lida como aviso: os botões continuam ao alcance do leitor de tela. */}
        <View accessible accessibilityLabel={children} accessibilityRole={diz === 'assertive' ? 'alert' : 'text'} accessibilityLiveRegion={diz === 'off' ? 'none' : diz}>
          <Texto medidas={P} cor={T.texto} android_hyphenationFrequency={hifen(children)}>
            {children}
          </Texto>
        </View>
        {action ? (
          <SemFundo>
            <View style={estilos.acao}>{action}</View>
          </SemFundo>
        ) : null}
        {note ? (
          <Texto medidas={P.nota} cor={T.texto} android_hyphenationFrequency={hifen(note)}>
            {note}
          </Texto>
        ) : null}
      </View>
    </Relevo>
  );
}

const estilos = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'flex-start', gap: P.vao, paddingVertical: P.cima, paddingHorizontal: P.lados },
  // No meio da primeira linha, com a letra de qualquer tamanho.
  icone: { justifyContent: 'center' },
  corpo: { flex: 1, gap: P.entre },
  acao: { flexDirection: 'row', flexWrap: 'wrap', gap: P.entreBotoes },
});
