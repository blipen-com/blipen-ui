import { use, useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withRepeat } from 'react-native-reanimated';

import type { NomeDoIcone } from '../base/icones';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { LetraFixa, TextoParado } from '../interno/Texto';
import { IconPintado } from './Icon';

const P = pecas.Badge;
export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'purple';
const TONS: Record<Exclude<BadgeTone, 'neutral' | 'purple'>, { fundo: NomeDaCor; texto: NomeDaCor }> = {
  info: { fundo: 'infoSoft', texto: 'info' },
  success: { fundo: 'successSoft', texto: 'success' },
  warning: { fundo: 'warningSoft', texto: 'warning' },
  danger: { fundo: 'dangerSoft', texto: 'danger' },
};

export type BadgeProps = {
  children?: string | number;
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  /** Um ponto antes do texto. */
  dot?: boolean;
  /** O ponto pulsa: acontece agora. */
  live?: boolean;
  icon?: NomeDoIcone;
  /** Um número no lugar do texto. Passou de `max`, vira "99+". */
  count?: number;
  max?: number;
  style?: StyleProp<ViewStyle>;
};

/** O selo: uma pílula com uma palavra ou um número. Com a letra grande ele cresce e mostra o texto inteiro. */
export function Badge({ children, tone = 'neutral', size = 'sm', dot = false, live = false, icon, count, max = 99, style }: BadgeProps) {
  const { cor, tema } = useTema();
  const { formatNumber } = useTextos();
  const { fontScale } = useWindowDimensions();
  const grande = !use(LetraFixa) && fontScale > 1;
  const M = P[size];
  const conta = typeof count === 'number' && Number.isFinite(count);
  const ponto = !conta && (dot || live);
  if (!conta && !ponto && !icon && (children === undefined || children === '')) return null;

  const nome = tone === 'neutral' || tone === 'purple' ? null : TONS[tone];
  const texto = nome ? cor[nome.texto] : tone === 'purple' ? P.roxo.texto[tema] : P.neutro[tema];
  const fundo = nome ? cor[nome.fundo] : tone === 'purple' ? P.roxo.fundo[tema] : cor.subtle;
  const inteiro = Math.max(0, Math.floor(count ?? 0));
  const teto = Math.max(0, Math.floor(Number.isFinite(max) ? max : 99));
  const escrito = conta ? (inteiro > teto ? `${formatNumber(teto)}+` : formatNumber(inteiro)) : children;
  return (
    <View
      style={[
        estilos.base,
        { gap: M.vao, backgroundColor: fundo },
        grande ? { minHeight: M.altura, paddingVertical: P.grande.respiro } : { height: M.altura },
        conta && { minWidth: M.altura },
        (ponto || (icon && !conta)) && { paddingStart: M.comeco },
        style,
      ]}
    >
      {ponto ? <Ponto cor={tone === 'neutral' ? P.ponto.cor[tema] : texto} vivo={live} /> : icon && !conta ? <IconPintado name={icon} size={M.icone} tinta={texto} /> : null}
      {escrito === undefined || escrito === '' ? null : (
        <TextoParado
          medidas={{ fontSize: M.fontSize, lineHeight: grande ? M.fontSize * P.grande.linha : P.lineHeight, fontWeight: P.fontWeight, letterSpacing: 0 }}
          numberOfLines={grande ? undefined : 1}
          style={[estilos.texto, { color: texto }]}
        >
          {escrito}
        </TextoParado>
      )}
    </View>
  );
}

function Ponto({ cor, vivo }: { cor: string; vivo: boolean }) {
  const { quieto } = useTema();
  const onda = useSharedValue(0);
  const anda = vivo && !quieto;
  useEffect(() => {
    if (!anda) return;
    onda.set(withRepeat(anima(1, { duracao: P.vivo.duracao, curva: [0, 0, 1, 1] }, false), -1));
    return () => {
      cancelAnimation(onda);
      onda.set(0);
    };
  }, [anda, onda]);
  // A curva da onda desacelera; o fim do ciclo é uma pausa.
  const halo = useAnimatedStyle(() => {
    const p = 1 - (1 - Math.min(1, onda.get() / P.vivo.fim)) ** 4;
    return { opacity: interpolate(p, [0, 1], [P.vivo.de, 0]), transform: [{ scale: interpolate(p, [0, 1], [1, P.vivo.ate]) }] };
  });
  return (
    <View style={estilos.ponto}>
      {anda ? <Animated.View style={[StyleSheet.absoluteFill, estilos.redondo, { backgroundColor: cor }, halo]} /> : null}
      <View style={[StyleSheet.absoluteFill, estilos.redondo, { backgroundColor: cor }]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start', flexShrink: 1, maxWidth: '100%', borderRadius: P.raio, paddingHorizontal: P.lados },
  texto: { flexShrink: 1, fontVariant: ['tabular-nums'] },
  ponto: { width: P.ponto.tamanho, height: P.ponto.tamanho, marginHorizontal: P.ponto.margem },
  redondo: { borderRadius: P.ponto.tamanho / 2 },
});
