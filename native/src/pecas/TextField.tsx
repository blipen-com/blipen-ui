import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react';
import { AppState, Platform, StyleSheet, TextInput, useWindowDimensions, View, type StyleProp, type TextInputInstance, type TextInputProps, type ViewStyle } from 'react-native';

import { useFuncoes } from '../base/funcoes';
import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { useAoAlcance } from '../interno/AtrasDoVeu';
import { EmVolta } from '../interno/EmVolta';
import { FundoDoCampo } from '../interno/Gaveta';
import { IconeQueTroca } from '../interno/IconeQueTroca';
import { Relevo } from '../interno/Relevo';
import { cresceAte, Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useFoco } from '../interno/useFoco';
import { useValor } from '../interno/useValor';
import { Icon } from './Icon';

const P = pecas.TextField;
/** Largura média de uma letra da Inter, em relação ao tamanho dela, com folga: no limite exato o Android corta o fim. */
export const LARGURA_MEDIA = 0.57;

/** O que cada tipo pede ao teclado. Tudo pode ser mudado pelas propriedades do `TextInput`. */
const TIPOS = {
  text: {},
  password: { autoCapitalize: 'none', autoCorrect: false, spellCheck: false, autoComplete: 'off', textContentType: 'none', importantForAutofill: 'no' },
  email: { autoCapitalize: 'none', autoCorrect: false, spellCheck: false, autoComplete: 'email', textContentType: 'emailAddress', keyboardType: 'email-address' },
  search: { autoCapitalize: 'none', autoCorrect: false, returnKeyType: 'search' },
  tel: { keyboardType: 'phone-pad', autoComplete: 'tel', textContentType: 'telephoneNumber' },
  url: { autoCapitalize: 'none', autoCorrect: false, spellCheck: false, keyboardType: 'url' },
  number: { keyboardType: 'decimal-pad' },
} as const satisfies Record<string, TextInputProps>;

export type TextFieldProps = Omit<TextInputProps, 'value' | 'defaultValue' | 'onChange' | 'onChangeText' | 'editable' | 'readOnly' | 'style' | 'secureTextEntry' | 'accessibilityLabel' | 'aria-label'> & {
  ref?: Ref<TextInputInstance>;
  label?: string;
  hint?: string;
  /** O aviso, que abre a gaveta. `true` só marca o campo como errado. */
  error?: string | boolean | null;
  /** Um texto fixo antes ou depois do que se digita, ou um elemento. */
  prefix?: ReactNode;
  suffix?: ReactNode;
  prefixIcon?: NomeDoIcone;
  suffixIcon?: NomeDoIcone;
  /** No celular os três tamanhos têm a mesma altura, como na versão React em tela de toque. */
  size?: 'sm' | 'md' | 'lg';
  /** Escreve "Opcional" ao lado do nome. */
  optional?: boolean;
  /** Um botão que limpa o campo. */
  clearable?: boolean;
  /** Um botão que copia. Só aparece se o app entregar a função `copiar`. */
  copyable?: boolean;
  /** A conta das letras. Pede `maxLength`. */
  counter?: boolean;
  onClear?: () => void;
  /** `password` nasce oculto, com um botão para mostrar, e volta a ocultar ao perder o foco ou sair do app. */
  type?: keyof typeof TIPOS;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
  /** O nome para o leitor de tela, quando não há `label`. */
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};

/** Sem foco, o Android mostraria o fim de um texto que não cabe, e não o começo. */
const COMECO = { start: 0, end: 0 };
/** A altura do campo, que cresce com a letra do aparelho. */
export const alturaDoCampo = (letra: number): number => P.altura + Math.max(0, letra - 1) * P.fonte * pecas.linha;

/** Campo de texto de uma linha: um sulco, com o nome em cima e a dica ou o erro embaixo. */
export function TextField({
  ref, label, hint, error, prefix, suffix, prefixIcon, suffixIcon, size: _size, optional = false, clearable = false, copyable = false, counter = false, onClear,
  type = 'text', value, defaultValue = '', onChange, disabled = false, readOnly = false, maxLength, placeholder, onFocus, onBlur, onPressIn, onLayout, selection, style, 'aria-label': rotulo, ...resto
}: TextFieldProps) {
  const { cor, tema } = useTema();
  const aoAlcance = useAoAlcance();
  const { t } = useTextos();
  const { aoUsar, copiar } = useFuncoes();
  const { fontScale } = useWindowDimensions();
  const [texto, muda] = useValor(value, defaultValue, onChange);
  const { foco, setFoco, focado } = useFoco();
  const [aberto, setAberto] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [largura, setLargura] = useState(0);
  const campo = useRef<TextInputInstance>(null);
  useImperativeHandle(ref, () => campo.current!, []);
  const senha = type === 'password';
  const doComeco = Platform.OS === 'android' && !senha;
  const tocado = useRef(false);

  // O valor volta a ficar oculto quando o app sai da frente.
  useEffect(() => {
    if (!senha) return;
    const escuta = AppState.addEventListener('change', (estado) => {
      if (estado !== 'active') setAberto(false);
    });
    return () => escuta.remove();
  }, [senha]);
  useEffect(() => {
    if (!copiado) return;
    const id = setTimeout(() => setCopiado(false), P.copiado);
    return () => clearTimeout(id);
  }, [copiado]);

  const altura = alturaDoCampo(fontScale);
  const raio = altura / 2;
  // Vazio, o campo mostra o exemplo: a letra cresce só até ele caber inteiro e, em telas estreitas, diminui o que falta.
  const cabe = placeholder && !texto && largura ? cresceAte(largura, P.fonte, placeholder.length * LARGURA_MEDIA) : null;

  const limpa = () => {
    // O que está na tela sai na hora, também no campo que guarda o próprio valor.
    campo.current?.clear();
    muda('');
    campo.current?.focus();
    onClear?.();
  };
  const copia = async () => {
    await copiar?.(texto);
    setCopiado(true);
  };
  const botoes = [
    clearable && !disabled && !readOnly && texto.length > 0 ? <Botao key="limpar" icon="campo-limpar" label={t('aui.clear')} onClick={limpa} /> : null,
    senha && !disabled ? <Botao key="mostrar" icon={aberto ? 'campo-ocultar' : 'campo-mostrar'} label={t(aberto ? 'aui.hidePassword' : 'aui.showPassword')} onClick={() => setAberto((x) => !x)} /> : null,
    copyable && copiar ? (
      <Botao key="copiar" icon={copiado ? 'campo-copiado' : 'campo-copiar'} color={copiado ? 'success' : 'muted'} label={t(copiado ? 'aui.copied' : 'aui.copy')} disabled={disabled || !texto} onClick={copia} />
    ) : null,
  ].filter(Boolean);
  const afixo = (oque: ReactNode, icone: NomeDoIcone | undefined, lado: 'comeco' | 'fim') =>
    icone ? (
      <Icon name={icone} size={P.icone} color={foco ? 'accent' : 'muted'} />
    ) : typeof oque === 'string' ? (
      <Texto medidas={{ fontSize: P.fonte, lineHeight: P.fonte * pecas.linha }} cor="muted" numberOfLines={1} ellipsizeMode={lado === 'comeco' ? 'head' : 'tail'} style={[estilos.afixo, estilos[lado]]}>
        {oque}
      </Texto>
    ) : (
      oque
    );
  return (
    <EmVolta
      label={label} optional={optional} hint={hint} error={error} raio={raio} disabled={disabled} style={style}
      conta={counter && maxLength !== undefined ? `${texto.length}/${maxLength}` : undefined} passou={texto.length > (maxLength ?? Infinity)}
    >
      {(invalido) => (
        <View style={{ height: altura }}>
          <FundoDoCampo invalido={invalido} focado={focado} raio={raio} />
          <View style={[estilos.linha, { paddingEnd: botoes.length > 0 ? P.fim : P.inicio }]}>
            {afixo(prefix, prefixIcon, 'comeco')}
            <TextInput
              ref={campo}
              cursorColor={cor.primary}
              selectionColor={cor.primary}
              keyboardAppearance={tema}
              {...TIPOS[type]}
              {...resto}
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
              maxFontSizeMultiplier={cabe === null ? undefined : Math.max(1, cabe)}
              maxLength={maxLength}
              editable={aoAlcance && !disabled && !readOnly}
              selection={selection ?? (doComeco && !foco ? COMECO : undefined)}
              secureTextEntry={senha && !aberto}
              onLayout={(e) => {
                setLargura(e.nativeEvent.layout.width);
                onLayout?.(e);
              }}
              onPressIn={(e) => {
                tocado.current = true;
                onPressIn?.(e);
              }}
              onFocus={(e) => {
                setFoco(true);
                // Quem toca põe o cursor onde tocou. Quem chega pela tecla do teclado continua do fim.
                if (doComeco && !tocado.current) campo.current?.setSelection(texto.length, texto.length);
                onFocus?.(e);
              }}
              onBlur={(e) => {
                tocado.current = false;
                setFoco(false);
                setAberto(false);
                onBlur?.(e);
              }}
              style={[estilos.campo, { color: cor.ink, fontSize: P.fonte * Math.min(1, cabe ?? 1) }]}
            />
            {afixo(suffix, suffixIcon, 'fim')}
            {botoes.length > 0 ? <View style={estilos.botoes}>{botoes}</View> : null}
          </View>
        </View>
      )}
    </EmVolta>
  );
}

function Botao({ icon, label, color = 'muted', disabled = false, onClick }: { icon: NomeDoIcone; label: string; color?: NomeDaCor; disabled?: boolean; onClick: () => void }) {
  return (
    <Toque aperta={P.foco} raio={P.botao / 2} accessibilityLabel={label} accessibilityLiveRegion="polite" accessibilityState={{ disabled }} disabled={disabled} hitSlop={P.alcance} onPress={onClick} style={[estilos.botao, disabled && { opacity: pecas.Button.desligado }]}>
      {(apertada) => (
        <>
          <Relevo sombra="raisedSm" outra="insetSm" quanto={apertada} raio={P.botao / 2} style={StyleSheet.absoluteFill} />
          <IconeQueTroca name={icon} size={P.olho.tamanho} strokeWidth={P.olho.traco} color={color} />
        </>
      )}
    </Toque>
  );
}

const estilos = StyleSheet.create({
  linha: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: P.vao, paddingStart: P.inicio },
  campo: { flex: 1, minWidth: P.fonte * P.afixo.minimo, height: '100%', padding: 0, fontFamily: 'Inter', includeFontPadding: false, textAlignVertical: 'center' },
  // O texto fixo encosta no valor, como se fosse parte dele.
  afixo: { flexShrink: 1 },
  comeco: { maxWidth: `${P.afixo.comeco * 100}%`, marginEnd: -P.vao },
  fim: { maxWidth: `${P.afixo.fim * 100}%`, marginStart: -P.vao },
  botoes: { flexDirection: 'row', gap: P.vao + P.entreBotoes },
  botao: { width: P.botao, height: P.botao, alignItems: 'center', justifyContent: 'center' },
});
