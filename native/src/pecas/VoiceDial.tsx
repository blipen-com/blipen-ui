import { useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, useDerivedValue, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { mostrador, RISCOS_PARADOS, TONS, type EstadoDaVoz, type Mostrador } from '../interno/contasDaVoz';
import { Fala } from '../interno/Fala';
import { Relevo, type Quanto } from '../interno/Relevo';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { entre, nosTemas } from '../interno/useCorEntre';
import { useAfunda, useVoz } from '../interno/useVoz';

const P = pecas.VoiceDial;
const PathAnimado = Animated.createAnimatedComponent(Path);
/** O que o botão faz em cada estado. */
export const ACOES_DA_VOZ = { idle: 'aui.voice.start', listening: 'aui.voice.stop', thinking: 'aui.cancel', speaking: 'aui.voice.hush' } as const;

export type VoiceDialState = EstadoDaVoz;
export type VoiceDialProps = {
  /** Em que ponto a conversa está. Quem muda é o app, em `onClick` e quando a voz começa ou acaba. */
  state?: VoiceDialState;
  /** O volume da voz, de 0 a 1, do microfone ou da resposta. Uma função é lida a cada quadro, sem refazer a tela. Sem ele, um balanço calmo. */
  level?: number | (() => number);
  /** O que se ouviu até agora, ou o que o assistente está dizendo. Pode crescer aos poucos: só as palavras novas entram. */
  text?: string;
  /** A frase de quando está parado e sem texto. Sem ela, "Toque e diga o que precisa". */
  hint?: string;
  disabled?: boolean;
  /** O nome para o leitor de tela. Sem ele, o que o toque faz em cada estado. */
  'aria-label'?: string;
  onClick?: () => void;
  style?: StyleProp<ViewStyle>;
};

/** Um botão redondo que mostra se o assistente ouve, pensa ou fala, com as palavras embaixo. Quem ouve e fala é o app. */
export function VoiceDial({ state = 'idle', level, text, hint, disabled = false, 'aria-label': nome, onClick, style }: VoiceDialProps) {
  const { t } = useTextos();
  const { desenho, toca } = useVoz(state, level, mostrador);
  const { fundo, afunda } = useAfunda();
  // Em um lugar mais estreito que o desenho, ele diminui inteiro.
  const [lado, setLado] = useState<number>(P.tamanho);
  return (
    <View style={[estilos.base, style]} onLayout={(e) => setLado(Math.min(P.tamanho, e.nativeEvent.layout.width))}>
      <Toque
        aperta={P.aperta}
        raio={lado / 2}
        disabled={disabled}
        accessibilityLabel={nome ?? t(ACOES_DA_VOZ[state])}
        accessibilityState={{ disabled }}
        onPress={() => {
          afunda();
          toca();
          onClick?.();
        }}
        style={[{ width: lado, height: lado }, disabled && { opacity: P.desligado }]}
      >
        {(apertada) => (
          <Afunda lado={lado} apertada={apertada} fundo={fundo}>
            <Relevo sombra="inset" raio={lado / 2} style={estilos.poco} />
            <Desenho desenho={desenho} parado={state === 'idle'} />
          </Afunda>
        )}
      </Toque>
      <Fala estado={state} text={text} hint={hint} />
    </View>
  );
}

function Afunda({ lado, apertada, fundo, children }: { lado: number; apertada: SharedValue<number>; fundo: Quanto; children: ReactNode }) {
  const quanto = useDerivedValue(() => Math.max(apertada.get(), fundo.get()));
  const encolhe = useAnimatedStyle(() => ({ transform: [{ scale: Math.min(1 - (1 - P.apertado) * apertada.get(), 1 - (1 - P.toque.escala) * fundo.get()) }] }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, encolhe]}>
      <Relevo sombra="dialKnob" outra="raisedSm" quanto={quanto} raio={lado / 2} style={StyleSheet.absoluteFill} />
      {children}
    </Animated.View>
  );
}

function Desenho({ desenho, parado }: { desenho: SharedValue<Mostrador>; parado: boolean }) {
  const { claro, quieto } = useTema();
  const aceso = useAnda(parado ? 0 : 1, P.cor, quieto);
  const [borda, cinza, laranja] = [nosTemas('borderStrong'), nosTemas('muted'), nosTemas('primary')];
  const riscos = useAnimatedProps(() => ({ stroke: entre(borda, borda, 0, claro.get()) }));
  const gota = useAnimatedProps(() => ({ d: desenho.get().gota, fill: entre(cinza, laranja, aceso.get(), claro.get()) }));
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${2 * P.meio} ${2 * P.meio}`} style={estilos.desenho} pointerEvents="none" accessible={false}>
      <PathAnimado d={RISCOS_PARADOS} fill="none" strokeWidth={P.traco} strokeLinecap="round" animatedProps={riscos} />
      {Array.from({ length: TONS }, (_, i) => (
        <Tom key={i} i={i} desenho={desenho} />
      ))}
      <PathAnimado animatedProps={gota} />
    </Svg>
  );
}

/** Os riscos com a mesma força de laranja, em um desenho só. */
function Tom({ i, desenho }: { i: number; desenho: SharedValue<Mostrador> }) {
  const { cor } = useTema();
  // Sem riscos deste tom, um ponto sem tamanho: um caminho vazio não é aceito pelos dois sistemas.
  const riscos = useAnimatedProps(() => ({ d: desenho.get().tons[i] || 'M0 0' }));
  return <PathAnimado fill="none" stroke={cor.primary} strokeOpacity={(i + 1) / TONS} strokeWidth={P.traco} strokeLinecap="round" animatedProps={riscos} />;
}

const estilos = StyleSheet.create({
  base: { alignItems: 'center', gap: P.vao },
  poco: { position: 'absolute', top: `${P.poco * 100}%`, bottom: `${P.poco * 100}%`, left: `${P.poco * 100}%`, right: `${P.poco * 100}%` },
  desenho: { position: 'absolute', overflow: 'visible' },
});
