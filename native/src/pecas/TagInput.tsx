import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, TextInput, useWindowDimensions, View, type StyleProp, type TextInputInstance, type TextInputProps, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSequence } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { useAoAlcance } from '../interno/AtrasDoVeu';
import { EmVolta } from '../interno/EmVolta';
import { FundoDoCampo } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useFoco } from '../interno/useFoco';
import { useValor } from '../interno/useValor';
import { Icon } from './Icon';

const P = pecas.TagInput;
const F = P.ficha;
const VAZIA: string[] = [];
const apara = (texto: string) => texto.trim();
const identicas = (a: string, b: string) => a === b;

export type TagInputProps = Omit<TextInputProps, 'value' | 'defaultValue' | 'onChange' | 'onChangeText' | 'editable' | 'readOnly' | 'multiline' | 'maxLength' | 'style' | 'accessibilityLabel' | 'aria-label'> & {
  ref?: Ref<TextInputInstance>;
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  label?: string;
  hint?: string;
  /** O aviso, que abre a gaveta. `true` só marca o campo como errado. */
  error?: string | boolean | null;
  /** Escreve "Opcional" ao lado do nome. */
  optional?: boolean;
  placeholder?: string;
  /** Confere um valor antes de virar ficha: `true`, ou a frase que diz o que está errado. */
  validate?: (tag: string) => true | string;
  /** Limpa um valor antes de conferir. Padrão: tira os espaços das pontas. */
  normalize?: (tag: string) => string;
  /** O espaço também separa: certo para e-mails, errado para nomes. */
  splitOnSpace?: boolean;
  /** No máximo tantas fichas. */
  max?: number;
  /** Um círculo com a inicial em cada ficha, para pessoas. */
  avatar?: boolean;
  disabled?: boolean;
  /** O nome para o leitor de tela, quando não há `label`. */
  'aria-label'?: string;
  /** Se duas fichas são a mesma. Padrão: letra por letra. */
  sameTag?: (a: string, b: string) => boolean;
  /** O que está escrito e ainda não virou ficha. Quem salva sem tirar o foco do campo precisa dele. */
  onDraftChange?: (draft: string) => void;
  style?: StyleProp<ViewStyle>;
};

/**
 * Vários valores em um campo, como fichas. Vírgula, ponto e vírgula ou o botão do teclado põem o que foi escrito; uma lista
 * colada vira várias. O que não passa em `validate` fica no campo, com o aviso, e a repetida pisca. Apagar com o campo vazio
 * marca a última ficha e, na segunda vez, tira.
 */
export function TagInput({
  ref, value, defaultValue = VAZIA, onChange, label, hint, error, optional = false, placeholder, validate, normalize = apara, splitOnSpace = false, max, avatar = false, disabled = false,
  sameTag = identicas, onDraftChange, onFocus, onBlur, onKeyPress, onSubmitEditing, style, 'aria-label': rotulo, ...resto
}: TagInputProps) {
  const { cor, tema } = useTema();
  const aoAlcance = useAoAlcance();
  const { t, formatNumber } = useTextos();
  const { aoUsar } = useFuncoes();
  const [fichas, muda] = useValor(value, defaultValue, onChange);
  const [escrita, setEscrita] = useState('');
  const [problema, setProblema] = useState('');
  const [marcada, setMarcada] = useState(false);
  const [repetida, setRepetida] = useState<{ tag: string; vez: number } | null>(null);
  const { setFoco, focado } = useFoco();
  const campo = useRef<TextInputInstance>(null);
  useImperativeHandle(ref, () => campo.current!, []);

  const separa = splitOnSpace ? /[\s,;]+/ : /[,;\n]+/;
  const junta = splitOnSpace ? ' ' : ', ';
  const cheio = max !== undefined && fichas.length >= max;
  const escreve = (texto: string) => {
    setEscrita(texto);
    if (texto !== escrita) onDraftChange?.(texto);
  };
  /** Põe tudo o que passa. O que não passa fica no campo, antes de `resto_`. */
  const poe = (texto: string, resto_ = '') => {
    const novas: string[] = [];
    const ficam: string[] = [];
    let porque = '';
    for (const parte of texto.split(separa).map(normalize).filter(Boolean)) {
      const certo = validate ? validate(parte) : true;
      const igual = [...fichas, ...novas].find((f) => sameTag(f, parte));
      if (certo !== true) {
        ficam.push(parte);
        porque ||= certo;
      } else if (igual !== undefined) setRepetida((antes) => ({ tag: igual, vez: (antes?.vez ?? 0) + 1 }));
      else if (max !== undefined && fichas.length + novas.length >= max) {
        ficam.push(parte);
        porque ||= t('aui.tag.upTo', { max: formatNumber(max) });
      } else novas.push(parte);
    }
    if (novas.length > 0) {
      muda([...fichas, ...novas]);
      AccessibilityInfo.announceForAccessibility(novas.length === 1 ? t('aui.tag.added', { tag: novas[0] }) : t('aui.tag.addedMany', { count: novas.length }));
    }
    escreve([ficam.join(junta), resto_].filter(Boolean).join(junta));
    setProblema(porque);
  };
  const tira = (tag: string) => {
    muda(fichas.filter((f) => f !== tag));
    setMarcada(false);
    AccessibilityInfo.announceForAccessibility(t('aui.tag.removed', { tag }));
  };

  return (
    <EmVolta
      label={label} optional={optional} hint={hint} error={error || problema || null} raio={P.raio} disabled={disabled} style={style}
      conta={max === undefined ? undefined : `${formatNumber(fichas.length)}/${formatNumber(max)}`}
    >
      {(invalido) => (
        // Tocar no espaço vazio da caixa põe o cursor no campo.
        <Pressable accessible={false} importantForAccessibility="no" disabled={disabled} onPress={() => campo.current?.focus()}>
          <View style={estilos.caixa}>
            <FundoDoCampo invalido={invalido} focado={focado} raio={P.raio} />
            {fichas.map((tag, i) => (
              <Ficha
                key={tag} avatar={avatar} marcada={marcada && i === fichas.length - 1} pisca={repetida?.tag === tag ? repetida.vez : 0}
                tirar={t('aui.tag.remove', { tag })} onTira={disabled ? undefined : () => tira(tag)}
              >
                {tag}
              </Ficha>
            ))}
            <TextInput
              ref={campo}
              autoCorrect={false}
              spellCheck={false}
              autoCapitalize="none"
              autoComplete="off"
              textContentType="none"
              importantForAutofill="no"
              returnKeyType="done"
              cursorColor={cor.primary}
              selectionColor={cor.primary}
              keyboardAppearance={tema}
              {...resto}
              accessibilityLabel={[rotulo ?? label ?? placeholder, optional && t('aui.optional')].filter(Boolean).join(', ')}
              accessibilityHint={hint}
              accessibilityState={{ disabled }}
              value={escrita}
              placeholder={cheio ? undefined : fichas.length > 0 ? t('aui.tag.addMore') : (placeholder ?? t('aui.tag.add'))}
              placeholderTextColor={cor.placeholder}
              editable={aoAlcance && !disabled && !cheio}
              onChangeText={(texto) => {
                aoUsar?.();
                setMarcada(false);
                if (problema) setProblema('');
                const partes = texto.split(separa);
                if (partes.length > 1) poe(partes.slice(0, -1).join(','), partes.at(-1));
                else escreve(texto);
              }}
              // O botão do teclado põe a ficha e deixa o teclado aberto, para a próxima.
              submitBehavior="submit"
              onSubmitEditing={(e) => {
                // O texto vem do teclado: o do estado pode estar uma tecla atrás de quem escreve rápido.
                poe(e.nativeEvent.text);
                onSubmitEditing?.(e);
              }}
              onKeyPress={(e) => {
                const ultima = fichas.at(-1);
                if (e.nativeEvent.key === 'Backspace' && escrita === '' && ultima !== undefined) {
                  if (marcada) tira(ultima);
                  else setMarcada(true);
                }
                onKeyPress?.(e);
              }}
              onFocus={(e) => {
                setFoco(true);
                onFocus?.(e);
              }}
              onBlur={(e) => {
                setFoco(false);
                setMarcada(false);
                if (escrita.trim()) poe(escrita);
                onBlur?.(e);
              }}
              style={[estilos.entrada, { color: cor.ink }]}
            />
          </View>
        </Pressable>
      )}
    </EmVolta>
  );
}

type PropsDaFicha = { tirar: string; onTira?: () => void; avatar: boolean; marcada: boolean; /** Quantas vezes ela já foi repetida: a cada uma, pisca. */ pisca: number; children: string };

function Ficha({ tirar, onTira, avatar, marcada, pisca, children }: PropsDaFicha) {
  const { quieto, tema } = useTema();
  const maior = useWindowDimensions().fontScale > 1;
  const entra = useSharedValue(0);
  useEffect(() => {
    entra.set(anima(1, F.entra, quieto));
  }, [entra, quieto]);
  const chega = useAnimatedStyle(() => ({ opacity: entra.get(), transform: [{ scale: F.entra.de + (1 - F.entra.de) * entra.get() }] }));
  const acende = useSharedValue(0);
  useEffect(() => {
    if (!pisca || quieto) return;
    // Os quadros do desenho: chega em 20% do tempo, fica até 60% e sai.
    const parte = (quanto: number) => ({ ...F.pisca, duracao: F.pisca.duracao * quanto });
    acende.set(withSequence(anima(1, parte(0.2), false), withDelay(F.pisca.duracao * 0.4, anima(0, parte(0.4), false))));
  }, [acende, pisca, quieto]);
  const brilho = useAnimatedStyle(() => ({ opacity: acende.get() }));
  const raio = F.altura / 2;
  return (
    <Animated.View style={[estilos.posta, chega]}>
      <Relevo sombra="raisedSm" raio={raio} style={estilos.ficha}>
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: raio, backgroundColor: F.repetida[tema] }, brilho]} />
        {marcada ? <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: raio, backgroundColor: F.marcada[tema] }]} /> : null}
        {avatar ? (
          <View style={estilos.inicial} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Relevo sombra={P.inicial.sombra} raio={P.inicial.tamanho / 2} style={StyleSheet.absoluteFill} />
            <Texto medidas={{ ...P.inicial, lineHeight: P.inicial.tamanho }} maxFontSizeMultiplier={1}>
              {(Array.from(children)[0] ?? '').toUpperCase()}
            </Texto>
          </View>
        ) : null}
        <Texto medidas={F} numberOfLines={maior ? undefined : 1} style={estilos.nome}>
          {children}
        </Texto>
        {onTira ? (
          <Toque aperta={pecas.Button.aperta} raio={P.remove.tamanho / 2} hitSlop={P.remove.alcance} accessibilityLabel={tirar} onPress={onTira} style={estilos.remove}>
            {() => <Icon name="x" size={P.remove.icone} strokeWidth={P.remove.traco} color="muted" />}
          </Toque>
        ) : null}
      </Relevo>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  caixa: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: P.vao, minHeight: P.altura, paddingVertical: P.cima, paddingHorizontal: P.lados },
  posta: { maxWidth: '100%' },
  ficha: { flexDirection: 'row', alignItems: 'center', gap: F.vao, minHeight: F.altura, paddingStart: F.inicio, paddingEnd: F.fim },
  inicial: { width: P.inicial.tamanho, height: P.inicial.tamanho, alignItems: 'center', justifyContent: 'center' },
  nome: { flexShrink: 1 },
  remove: { width: P.remove.tamanho, height: P.remove.tamanho, alignItems: 'center', justifyContent: 'center' },
  entrada: { flexGrow: 1, flexShrink: 1, minWidth: P.entrada.minimo, minHeight: P.entrada.altura, paddingVertical: 0, paddingHorizontal: P.entrada.lados, fontFamily: 'Inter', fontSize: P.fonte, includeFontPadding: false },
});
