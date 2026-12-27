import { useEffect, useRef, useState, type Ref } from 'react';
import { StyleSheet, TextInput, useWindowDimensions, type StyleProp, type TextInputInstance, type TextInputProps, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { useAoAlcance } from '../interno/AtrasDoVeu';
import { EmVolta } from '../interno/EmVolta';
import { FundoDoCampo } from '../interno/Gaveta';
import { IconeQueTroca } from '../interno/IconeQueTroca';
import { Toque } from '../interno/Toque';
import { useFoco } from '../interno/useFoco';
import { useValor } from '../interno/useValor';

const P = pecas.TextArea;
const E = P.espaco;

export type TextAreaProps = Omit<TextInputProps, 'value' | 'defaultValue' | 'onChange' | 'onChangeText' | 'editable' | 'readOnly' | 'multiline' | 'numberOfLines' | 'rows' | 'scrollEnabled' | 'style' | 'accessibilityLabel' | 'aria-label'> & {
  ref?: Ref<TextInputInstance>;
  label?: string;
  hint?: string;
  /** O aviso, que abre a gaveta. `true` só marca o campo como errado. */
  error?: string | boolean | null;
  /** Escreve "Opcional" ao lado do nome. */
  optional?: boolean;
  /** A conta das letras. Pede `maxLength`. */
  counter?: boolean;
  /** Quantas linhas aparecem com o campo vazio, e até quantas ele cresce antes de rolar. */
  minRows?: number;
  maxRows?: number;
  /** Um botão no canto que dá mais espaço para escrever: o campo passa a ter `expandedRows` linhas. */
  expandable?: boolean;
  expandedRows?: number;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
  /** O nome para o leitor de tela, quando não há `label`. */
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};

/** Texto de várias linhas. Cresce com o que se escreve, até `maxRows`; daí em diante, rola. */
export function TextArea({
  ref, label, hint, error, optional = false, counter = false, minRows = P.linhas.minimo, maxRows = P.linhas.maximo, expandable = false, expandedRows = P.linhas.aberto, expanded, onExpandedChange,
  value, defaultValue = '', onChange, disabled = false, readOnly = false, maxLength, placeholder, onFocus, onBlur, onContentSizeChange, style, 'aria-label': rotulo, ...resto
}: TextAreaProps) {
  const { cor, quieto, tema } = useTema();
  const aoAlcance = useAoAlcance();
  const { t, formatNumber } = useTextos();
  const { aoUsar } = useFuncoes();
  const { fontScale } = useWindowDimensions();
  const [texto, muda] = useValor(value, defaultValue, onChange);
  const [pedido, abre] = useValor(expanded, false, onExpandedChange);
  const aberto = expandable && pedido;
  const { setFoco, focado } = useFoco();
  const [conteudo, setConteudo] = useState(0);

  const linha = P.linha * fontScale;
  const deLinhas = (quantas: number) => quantas * linha + 2 * P.cima;
  const menor = deLinhas(aberto ? Math.max(expandedRows, minRows) : minRows);
  const maior = deLinhas(aberto ? Math.max(expandedRows, maxRows) : Math.max(maxRows, minRows));
  // A altura só desliza quando se pede mais espaço, nunca enquanto se escreve.
  const minimo = useSharedValue(menor);
  const maximo = useSharedValue(maior);
  const antes = useRef(aberto);
  useEffect(() => {
    const ja = quieto || antes.current === aberto;
    antes.current = aberto;
    minimo.set(anima(menor, P.desliza, ja));
    maximo.set(anima(maior, P.desliza, ja));
  }, [aberto, maior, maximo, menor, minimo, quieto]);
  const altura = useAnimatedStyle(() => ({ minHeight: minimo.get(), maxHeight: maximo.get() }));

  return (
    <EmVolta
      label={label} optional={optional} hint={hint} error={error} raio={P.raio} disabled={disabled} style={style}
      conta={counter && maxLength !== undefined ? `${formatNumber(texto.length)}/${formatNumber(maxLength)}` : undefined} passou={texto.length > (maxLength ?? Infinity)}
    >
      {(invalido) => (
        <Animated.View style={altura}>
          <FundoDoCampo invalido={invalido} focado={focado} raio={P.raio} />
          <TextInput
            ref={ref}
            cursorColor={cor.primary}
            selectionColor={cor.primary}
            keyboardAppearance={tema}
            {...resto}
            multiline
            scrollEnabled={conteudo > maior + 1}
            accessibilityLabel={[rotulo ?? label ?? placeholder, optional && t('aui.optional')].filter(Boolean).join(', ')}
            accessibilityHint={hint}
            accessibilityState={{ disabled }}
            value={texto}
            onChangeText={(novo) => {
              aoUsar?.();
              muda(novo);
            }}
            placeholder={placeholder}
            placeholderTextColor={cor.placeholder}
            maxLength={maxLength}
            editable={aoAlcance && !disabled && !readOnly}
            onContentSizeChange={(e) => {
              setConteudo(e.nativeEvent.contentSize.height);
              onContentSizeChange?.(e);
            }}
            onFocus={(e) => {
              setFoco(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFoco(false);
              onBlur?.(e);
            }}
            style={[estilos.campo, expandable && estilos.comBotao, { color: cor.ink }]}
          />
          {expandable && !disabled ? (
            <Toque aperta={pecas.TextField.foco} raio={E.tamanho / 2} hitSlop={E.alcance} accessibilityLabel={t(aberto ? 'aui.lessRoom' : 'aui.moreRoom')} accessibilityState={{ expanded: aberto }} onPress={() => abre(!aberto)} style={estilos.espaco}>
              {() => <IconeQueTroca name={aberto ? 'area-fecha' : 'area-abre'} size={E.icone} strokeWidth={E.traco} color="muted" />}
            </Toque>
          ) : null}
        </Animated.View>
      )}
    </EmVolta>
  );
}

const estilos = StyleSheet.create({
  campo: { flexGrow: 1, flexShrink: 1, paddingVertical: P.cima, paddingHorizontal: P.lados, fontFamily: 'Inter', fontSize: P.fonte, lineHeight: P.linha, includeFontPadding: false, textAlignVertical: 'top' },
  comBotao: { paddingEnd: E.recuo },
  espaco: { position: 'absolute', top: E.canto, end: E.canto, width: E.tamanho, height: E.tamanho, alignItems: 'center', justifyContent: 'center' },
});
