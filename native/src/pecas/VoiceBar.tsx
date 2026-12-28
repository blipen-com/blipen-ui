import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, type AnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { barras } from '../interno/contasDaVoz';
import { Fala } from '../interno/Fala';
import { IconeQueTroca } from '../interno/IconeQueTroca';
import { Relevo, type Quanto } from '../interno/Relevo';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useCorEntre } from '../interno/useCorEntre';
import { useAfunda, useVoz } from '../interno/useVoz';
import { ACOES_DA_VOZ, type VoiceDialProps } from './VoiceDial';

const P = pecas.VoiceBar;
const RAIO = P.botao / 2 + P.cima;

export type VoiceBarProps = VoiceDialProps;

/** O mesmo assistente do `VoiceDial` em uma fita baixa: o botão no começo e o som em barras. */
export function VoiceBar({ state = 'idle', level, text, hint, disabled = false, 'aria-label': nome, onClick, style }: VoiceBarProps) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const { desenho } = useVoz(state, level, barras);
  const { fundo, afunda } = useAfunda();
  const parado = state === 'idle';
  const cor = useCorEntre('borderStrong', 'primary', useAnda(parado ? 0 : 1, P.cor, quieto), 'backgroundColor');
  return (
    <View style={[estilos.base, style]}>
      <Relevo sombra="inset" raio={RAIO} style={[estilos.fita, disabled && { opacity: P.desligado }]}>
        <Toque
          aperta={P.aperta}
          raio={P.botao / 2}
          afasta={pecas.foco.grosso}
          disabled={disabled}
          accessibilityLabel={nome ?? t(ACOES_DA_VOZ[state])}
          accessibilityState={{ disabled }}
          onPress={() => {
            afunda();
            onClick?.();
          }}
          style={estilos.botao}
        >
          {(apertada) => (
            <Afunda apertada={apertada} fundo={fundo}>
              <IconeQueTroca name={parado ? 'mic' : 'square'} size={P.icone} color={parado ? 'muted' : 'accent'} />
            </Afunda>
          )}
        </Toque>
        <View style={estilos.barras} pointerEvents="none">
          {Array.from({ length: P.barras }, (_, i) => (
            <Barra key={i} i={i} altas={desenho} cor={cor} />
          ))}
        </View>
      </Relevo>
      <Fala estado={state} text={text} hint={hint} />
    </View>
  );
}

function Afunda({ apertada, fundo, children }: { apertada: SharedValue<number>; fundo: Quanto; children: ReactNode }) {
  const quanto = useDerivedValue(() => Math.max(apertada.get(), fundo.get()));
  const encolhe = useAnimatedStyle(() => ({ transform: [{ scale: 1 - (1 - P.toque.escala) * fundo.get() }] }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, estilos.meio, encolhe]}>
      <Relevo sombra="raisedSm" outra="insetSm" quanto={quanto} raio={P.botao / 2} style={StyleSheet.absoluteFill} />
      {children}
    </Animated.View>
  );
}

function Barra({ i, altas, cor }: { i: number; altas: SharedValue<number[]>; cor: AnimatedStyle<ViewStyle> }) {
  const alta = useAnimatedStyle(() => ({ transform: [{ scaleY: altas.get()[i] ?? 0 }] }));
  return <Animated.View style={[estilos.barra, cor, alta]} />;
}

const estilos = StyleSheet.create({
  base: { alignItems: 'center', gap: pecas.VoiceDial.vao },
  fita: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: P.vao, paddingVertical: P.cima, paddingStart: P.inicio, paddingEnd: P.fim },
  botao: { width: P.botao, height: P.botao },
  meio: { alignItems: 'center', justifyContent: 'center' },
  barras: { flex: 1, height: P.altura, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden' },
  barra: { width: P.barra.largura, height: P.barra.altura, borderRadius: P.barra.raio },
});
