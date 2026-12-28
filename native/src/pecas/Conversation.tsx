import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from 'react';
import { ScrollView, StyleSheet, TextInput, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance, type StyleProp, type TextInputInstance, type TextInputProps, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withRepeat, type SharedValue } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { useAoAlcance } from '../interno/AtrasDoVeu';
import { Envia } from '../interno/Envia';
import { FundoDoCampo, Gaveta, gavetaDaPeca } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Surge } from '../interno/Surge';
import { cresceAte, Texto } from '../interno/Texto';
import { useAnuncia } from '../interno/useAnuncia';
import { useFoco } from '../interno/useFoco';
import { useValor } from '../interno/useValor';
import { Button } from './Button';
import { LARGURA_MEDIA } from './TextField';

const P = pecas.Conversation;
const PULSA = Easing.bezier(0.42, 0, 0.58, 1).factory();

export type ConversationMessage = {
  /** Diferente em cada uma, e o mesmo enquanto o texto cresce. */
  id: string | number;
  from: 'me' | 'them';
  text: string;
};
export type ConversationProps = Omit<TextInputProps, 'value' | 'defaultValue' | 'onChange' | 'onChangeText' | 'editable' | 'readOnly' | 'style' | 'accessibilityLabel' | 'aria-label'> & {
  ref?: Ref<TextInputInstance>;
  /** Da mais antiga à mais nova. */
  messages: readonly ConversationMessage[];
  /** A pessoa enviou. Se devolver uma promessa, o campo espera por ela; se falhar, o texto volta e a peça avisa. */
  onSend: (text: string) => unknown;
  /** A resposta está sendo escrita: três pontos no lugar dela. */
  waiting?: boolean;
  /** Quem responde, para o leitor de tela. Sem ele, "Resposta". */
  theirName?: string;
  /** O nome da conversa para o leitor de tela. */
  label?: string;
  /** Mensagens prontas, em botões abaixo do campo. */
  suggestions?: readonly string[];
  /** Começa e para o ditado. Com ela, o botão do campo vazio é um microfone. Quem ouve é o app, que escreve em `value`. */
  onDictate?: () => void;
  /** O app está ouvindo: o botão vira o de parar. */
  dictating?: boolean;
  /** O texto do campo. Com ele, passe também `onChange`. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  /** Dê uma altura, ou `flex: 1`, para a lista ocupar o que sobra do campo. */
  style?: StyleProp<ViewStyle>;
};

/** Uma conversa em balões: o que a pessoa disse fica no fundo, à direita; a resposta, em relevo, à esquerda. */
export function Conversation({
  ref, messages, onSend, waiting = false, theirName, label, suggestions = [], onDictate, dictating = false, value, defaultValue = '', onChange, placeholder, disabled = false, style, onFocus, onBlur, onLayout, ...resto
}: ConversationProps) {
  const { cor, tema, quieto } = useTema();
  const { t } = useTextos();
  const { aoUsar } = useFuncoes();
  const { fontScale } = useWindowDimensions();
  const aoAlcance = useAoAlcance();
  const [texto, muda] = useValor(value, defaultValue, onChange);
  const [ocupado, setOcupado] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [pronta, setPronta] = useState(false);
  const [largura, setLargura] = useState(0);
  const { setFoco, focado } = useFoco();
  const campo = useRef<TextInputInstance>(null);
  useImperativeHandle(ref, () => campo.current!, []);
  const preso = useRef(false);
  const atual = useRef(texto);
  useEffect(() => {
    atual.current = texto;
  }, [texto]);
  const escreve = (novo: string) => {
    atual.current = novo;
    muda(novo);
  };

  const { rola, ...lista } = useNoFim(messages, waiting, quieto);
  useEffect(() => {
    // As que já estavam na abertura não se movem.
    const id = requestAnimationFrame(() => setPronta(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const ultima = messages.at(-1);
  const quem = (de: 'me' | 'them') => (de === 'me' ? t('aui.chat.mine') : theirName ? `${theirName}:` : t('aui.chat.theirs'));
  // Só a resposta é dita: a mensagem da pessoa, ela mesma escreveu.
  useAnuncia(waiting ? t('aui.chat.waiting') : ultima?.from === 'them' ? `${quem('them')} ${ultima.text}` : null);

  // Se o envio falhar, o texto volta para o campo, antes do que já tiver sido escrito depois.
  const envia = async (mensagem: string) => {
    const vai = mensagem.trim();
    if (!vai || preso.current || disabled) return;
    preso.current = true;
    setFalhou(false);
    escreve('');
    try {
      const r = onSend(vai);
      if (typeof (r as Promise<unknown> | undefined)?.then === 'function') {
        setOcupado(true);
        await r;
      }
    } catch {
      escreve([vai, atual.current].filter(Boolean).join(' '));
      setFalhou(true);
    } finally {
      preso.current = false;
      setOcupado(false);
    }
  };
  const vazio = !texto.trim();
  const altura = P.campo.altura + Math.max(0, fontScale - 1) * P.campo.fontSize * pecas.linha;
  const exemplo = placeholder ?? t('aui.chat.placeholder');
  // Vazio, o campo mostra o exemplo inteiro: a letra cresce só até onde ele cabe e, em telas estreitas, diminui o que falta.
  const cabe = !texto && largura ? cresceAte(largura, P.campo.fontSize, exemplo.length * LARGURA_MEDIA) : null;
  return (
    <View style={[estilos.base, style]}>
      <ScrollView ref={rola} {...lista} accessibilityLabel={label ?? t('aui.chat.label')} nestedScrollEnabled keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} style={estilos.rola} contentContainerStyle={estilos.dentro}>
        {messages.map((m) => (
          <Balao key={m.id} de={m.from} mexe={pronta} nome={`${quem(m.from)} ${m.text}`}>
            <Texto medidas={P.balao}>{m.text}</Texto>
          </Balao>
        ))}
        {waiting ? (
          <Balao de="them" mexe={pronta} nome={t('aui.chat.waiting')}>
            <Espera />
          </Balao>
        ) : null}
      </ScrollView>
      <Gaveta error={falhou ? t('aui.chat.failed') : null} medidas={{ ...gavetaDaPeca, raio: altura / 2 }}>
        {(invalido) => (
          <View style={{ height: altura }}>
            <FundoDoCampo invalido={invalido} focado={focado} raio={altura / 2} />
            <View style={estilos.campo}>
              <TextInput
                ref={campo}
                cursorColor={cor.primary}
                selectionColor={cor.primary}
                keyboardAppearance={tema}
                returnKeyType="send"
                submitBehavior="submit"
                {...resto}
                accessibilityLabel={t('aui.chat.message')}
                accessibilityState={{ disabled }}
                value={texto}
                onChangeText={(novo) => {
                  aoUsar?.();
                  setFalhou(false);
                  escreve(novo);
                }}
                onSubmitEditing={() => void envia(texto)}
                placeholder={exemplo}
                placeholderTextColor={cor.placeholder}
                maxFontSizeMultiplier={cabe === null ? undefined : Math.max(1, cabe)}
                editable={aoAlcance && !disabled}
                onLayout={(e) => {
                  setLargura(e.nativeEvent.layout.width);
                  onLayout?.(e);
                }}
                onFocus={(e) => {
                  setFoco(true);
                  onFocus?.(e);
                }}
                onBlur={(e) => {
                  setFoco(false);
                  onBlur?.(e);
                }}
                style={[estilos.texto, { color: cor.ink, fontSize: P.campo.fontSize * Math.min(1, cabe ?? 1) }]}
              />
              <Envia rotulo={t('aui.chat.send')} vazio={vazio} parado={disabled || vazio || ocupado} espera={ocupado} disabled={disabled} onDictate={onDictate} dictating={dictating} onEnvia={() => void envia(texto)} />
            </View>
          </View>
        )}
      </Gaveta>
      {suggestions.length > 0 ? (
        <View style={estilos.ideias}>
          {suggestions.map((s) => (
            <Button key={s} size="sm" variant="secondary" disabled={disabled} onClick={() => void envia(s)}>
              {s}
            </Button>
          ))}
        </View>
      ) : null}
    </View>
  );
}

/** A lista fica no fim enquanto a pessoa estiver no fim. Se ela subiu para reler, só a mensagem dela mesma a traz de volta. */
function useNoFim(messages: readonly ConversationMessage[], waiting: boolean, quieto: boolean) {
  const rola = useRef<ScrollViewInstance>(null);
  const colado = useRef(true);
  const topo = useRef(0);
  const nova = useRef(false);
  const ultima = messages.at(-1);
  const antes = useRef({ conta: messages.length, id: ultima?.id, waiting });
  useLayoutEffect(() => {
    const { conta, id, waiting: esperava } = antes.current;
    antes.current = { conta: messages.length, id: ultima?.id, waiting };
    if (conta === messages.length && id === ultima?.id && esperava === waiting) return;
    nova.current = true;
    if (ultima?.from === 'me' && id !== ultima.id) colado.current = true;
  }, [messages.length, ultima?.from, ultima?.id, waiting]);
  const vaiAoFim = (anda: boolean) => {
    if (colado.current) rola.current?.scrollToEnd({ animated: anda && !quieto });
  };
  return {
    rola,
    scrollEventThrottle: 16,
    onContentSizeChange: () => {
      vaiAoFim(nova.current);
      nova.current = false;
    },
    // O teclado abriu ou a tela mudou de tamanho.
    onLayout: () => vaiAoFim(false),
    onScroll: ({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (contentSize.height - layoutMeasurement.height - contentOffset.y < P.perto) colado.current = true;
      else if (contentOffset.y < topo.current) colado.current = false;
      topo.current = contentOffset.y;
    },
  };
}

const CANTOS = {
  me: { borderRadius: P.balao.raio, borderBottomEndRadius: P.balao.ponta },
  them: { borderRadius: P.balao.raio, borderBottomStartRadius: P.balao.ponta },
} as const;

function Balao({ de, nome, mexe, children }: { de: 'me' | 'them'; nome: string; mexe: boolean; children: React.ReactNode }) {
  return (
    <Surge mexe={mexe} movimento={P.entra} de={P.entra.de} accessible accessibilityRole="text" accessibilityLabel={nome} style={[estilos.balao, de === 'me' && estilos.meu]}>
      <Relevo sombra={de === 'me' ? 'insetSm' : P.balao.sombra} raio={CANTOS[de]} style={StyleSheet.absoluteFill} />
      {children}
    </Surge>
  );
}

/** Três pontos que sobem um depois do outro. Com movimento reduzido, parados. */
function Espera() {
  const { quieto } = useTema();
  const volta = useSharedValue(0);
  useEffect(() => {
    if (quieto) return;
    volta.set(withRepeat(anima(1, { duracao: P.espera.duracao, curva: [0, 0, 1, 1] }, false), -1));
    return () => {
      cancelAnimation(volta);
      volta.set(0);
    };
  }, [quieto, volta]);
  return (
    <View style={estilos.espera}>
      {[0, 1, 2].map((i) => (
        <Ponto key={i} i={i} volta={volta} parado={quieto} />
      ))}
    </View>
  );
}

function Ponto({ i, volta, parado }: { i: number; volta: SharedValue<number>; parado: boolean }) {
  const { cor } = useTema();
  const pulsa = useAnimatedStyle(() => {
    if (parado) return { opacity: 1, transform: [{ translateY: 0 }] };
    const x = (volta.get() - (i * P.espera.atraso) / P.espera.duracao + 1) % 1;
    const k = x < P.espera.meio ? PULSA(x / P.espera.meio) : x < P.espera.fim ? 1 - PULSA((x - P.espera.meio) / (P.espera.fim - P.espera.meio)) : 0;
    return { opacity: P.espera.fraco + (1 - P.espera.fraco) * k, transform: [{ translateY: -P.espera.sobe * k }] };
  });
  return <Animated.View style={[estilos.ponto, { backgroundColor: cor.muted }, pulsa]} />;
}

const estilos = StyleSheet.create({
  base: { gap: P.vao },
  // Sem altura dada, a lista tem a do desenho: é `height` porque, aí, o Yoga não olha `flexBasis`. A folga deixa a sombra dos balões passar.
  rola: { flexGrow: 1, flexShrink: 1, height: P.lista, margin: -P.folga },
  dentro: { flexGrow: 1, justifyContent: 'flex-end', padding: P.folga },
  balao: { alignSelf: 'flex-start', maxWidth: `${P.balao.largura * 100}%`, marginTop: P.balao.longe, paddingVertical: P.balao.cima, paddingHorizontal: P.balao.lados },
  meu: { alignSelf: 'flex-end' },
  espera: { flexDirection: 'row', alignItems: 'center', gap: P.espera.vao, height: P.espera.altura },
  ponto: { width: P.espera.ponto, height: P.espera.ponto, borderRadius: P.espera.ponto / 2 },
  campo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: P.campo.vao, paddingStart: P.campo.inicio, paddingEnd: P.campo.fim },
  texto: { flex: 1, height: '100%', padding: 0, fontFamily: 'Inter', letterSpacing: P.campo.letterSpacing, includeFontPadding: false, textAlignVertical: 'center' },
  ideias: { flexDirection: 'row', flexWrap: 'wrap', gap: P.ideias },
});
