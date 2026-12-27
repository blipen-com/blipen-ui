import { useEffect, useId, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withRepeat } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { Relevo } from '../interno/Relevo';
import { Reta } from '../interno/Reta';
import { Texto } from '../interno/Texto';

const P = pecas.ProgressBar;
const E = P.espera;
const ALTURA_DO_TRECHO = P.altura - 2 * E.margem;

export type ProgressBarProps = {
  /** Quanto já foi. Sem ele, a barra espera: um trecho corre pelo sulco. */
  value?: number | null;
  max?: number;
  label?: string;
  /** O que se lê no lugar da porcentagem, como "3 de 8". */
  valueText?: string;
  showValue?: boolean;
  hint?: string;
  /** O nome para o leitor de tela, quando não há `label`. */
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};

/** Quanto já foi de uma tarefa. */
export function ProgressBar({ value, max = 100, label, valueText, showValue = true, hint, 'aria-label': nome, style }: ProgressBarProps) {
  const { formatNumber } = useTextos();
  const teto = max > 0 ? max : 100;
  const espera = value === undefined || value === null || Number.isNaN(value);
  const parte = espera ? 0 : Math.max(0, Math.min(1, value / teto));
  const diz = valueText ?? formatNumber(parte, { style: 'percent', maximumFractionDigits: 0 });
  return (
    <View
      style={[estilos.base, style]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? nome}
      accessibilityHint={hint}
      accessibilityState={{ busy: espera }}
      accessibilityValue={espera ? undefined : { text: diz }}
    >
      {label ? (
        <View style={estilos.topo}>
          <Texto medidas={P.topo} style={estilos.nome}>
            {label}
          </Texto>
          {showValue && !espera ? (
            <Texto medidas={P.topo} cor="muted" style={estilos.valor}>
              {diz}
            </Texto>
          ) : null}
        </View>
      ) : null}
      {espera ? <Espera /> : <Reta valor={parte} altura={P.altura} />}
      {hint ? (
        <Texto medidas={P.dica} cor="muted">
          {hint}
        </Texto>
      ) : null}
    </View>
  );
}

/** Sem valor ainda: um trecho atravessa o sulco sem parar. Com movimento reduzido, a linha inteira fica apagada. */
function Espera() {
  const { cor, quieto } = useTema();
  const luz = useId();
  const [largura, setLargura] = useState(0);
  const corre = useSharedValue(0);
  useEffect(() => {
    if (quieto) return;
    corre.set(withRepeat(anima(1, E.corre, false), -1));
    return () => {
      cancelAnimation(corre);
      corre.set(0);
    };
  }, [corre, quieto]);
  const trecho = quieto ? Math.max(0, largura - 2 * E.margem) : largura * E.largura;
  const lugar = useAnimatedStyle(() => ({
    opacity: quieto ? E.parada : 1,
    transform: [{ translateX: quieto ? E.margem : interpolate(corre.get(), [0, 1], [E.de, E.ate]) * trecho }],
  }));
  return (
    <View style={estilos.sulco} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      <Relevo sombra="insetSm" raio={P.altura / 2} style={StyleSheet.absoluteFill} />
      {trecho > 0 ? (
        <Animated.View style={[estilos.trecho, { width: trecho }, lugar]}>
          <Svg width={trecho} height={ALTURA_DO_TRECHO} accessible={false}>
            <Defs>
              <LinearGradient id={luz} x1="0" y1="0" x2="1" y2="0">
                <Stop offset={0} stopColor={cor.primary} stopOpacity={E.fraco} />
                <Stop offset={1} stopColor={cor.primary} stopOpacity={1} />
              </LinearGradient>
            </Defs>
            <Rect width={trecho} height={ALTURA_DO_TRECHO} rx={ALTURA_DO_TRECHO / 2} fill={`url(#${luz})`} />
          </Svg>
        </Animated.View>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { gap: P.vao, minWidth: 0 },
  topo: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: P.topo.vao },
  nome: { flexShrink: 1 },
  valor: { fontVariant: ['tabular-nums'] },
  sulco: { height: P.altura, borderRadius: P.altura / 2, overflow: 'hidden' },
  trecho: { position: 'absolute', top: E.margem, left: 0 },
});
