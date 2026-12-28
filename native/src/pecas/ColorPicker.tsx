import { useId, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, GestureStateManager, usePanGesture } from 'react-native-gesture-handler';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import { Base, FLUTUA } from '../base/tema';
import { caminho } from '../base/traco';
import { useTextos } from '../idiomas/i18n';
import { escreveCor, gira, leCor, limita, pedeBranco } from '../interno/contasDosApps';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';
import { useValor } from '../interno/useValor';
import { IconPintado } from './Icon';

const P = pecas.ColorPicker;
const R = P.roda;
/** Em quantas fatias a roda é pintada: o React Native não tem um degradê em círculo. */
const FATIAS = 120;
/** Cada fatia entra um pouco na seguinte, para não sobrar um fio entre elas. */
const SOBRA = 1.35;

export type ColorPickerProps = {
  /** A cor escrita em hexadecimal, com o "#". */
  value?: string;
  defaultValue?: string;
  /** Chamada enquanto se arrasta. */
  onChange?: (color: string) => void;
  /** Para que serve: "Cor da categoria". */
  label?: string;
  /** O que aparece no meio, sobre a cor. */
  icon?: Desenhavel;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Uma roda com todas as cores e uma faixa de claridade. A força da cor é sempre a mesma. */
export function ColorPicker({ value, defaultValue = P.padrao, onChange, label, icon, disabled = false, style }: ColorPickerProps) {
  const { t, formatNumber } = useTextos();
  const [cor, setCor] = useValor(value, defaultValue, onChange);
  const [hl, setHl] = useState(() => leCor(cor) ?? leCor(P.padrao)!);
  const escrita = cor.toUpperCase();
  // O arredondamento da cor escrita perderia o matiz: ela só é lida de novo quando vem de fora.
  const [lida, setLida] = useState(escrita);
  if (lida !== escrita) {
    setLida(escrita);
    if (escreveCor(hl.h, hl.l) !== escrita) setHl(leCor(cor) ?? hl);
  }
  const { h, l } = hl;
  const minha = escreveCor(h, l);
  const poe = (novo: Partial<typeof hl>) => {
    const x = { ...hl, ...novo };
    if (x.h === h && x.l === l) return;
    setHl(x);
    setCor(escreveCor(x.h, x.l));
  };
  const vale = leCor(cor) ? cor : minha;
  const nome = t('aui.color.names').split(',')[Math.round(h / 30) % 12];
  const [toda, setToda] = useState(0);
  const lado = Math.min(toda, R.tamanho);
  return (
    <View accessibilityLabel={label ?? t('aui.color.label')} style={[estilos.base, style, disabled && { opacity: P.desligado }]} onLayout={(e) => setToda(e.nativeEvent.layout.width)}>
      {lado > 0 ? (
        <>
          <Roda lado={lado} h={h} l={l} disabled={disabled} dito={`${nome}, ${escrita}`} onMuda={(novo) => poe({ h: novo })}>
            <Relevo sombra="lid" pinta={{ backgroundColor: vale }} raio={lado / 2} style={[estilos.meio, { top: lado * R.meio, right: lado * R.meio, bottom: lado * R.meio, left: lado * R.meio }]}>
              {typeof icon === 'string' && pedeBranco(vale) ? <IconPintado name={icon as NomeDoIcone} size={R.icone} tinta={P.branco} /> : icon ? <Desenho nome={icon} size={R.icone} color="onPrimary" /> : null}
            </Relevo>
          </Roda>
          <Faixa largura={toda} h={h} l={l} disabled={disabled} dito={formatNumber(l / 100, { style: 'percent' })} onMuda={(novo) => poe({ l: novo })} />
        </>
      ) : null}
      <Texto medidas={P.letra} accessible={false} accessibilityElementsHidden importantForAccessibility="no" style={estilos.algarismos}>
        {escrita}
      </Texto>
    </View>
  );
}

type Arrasto = { disabled: boolean; vai: (x: number, y: number) => void; /** Fora deste círculo o dedo é da tela. */ raio?: number };
function useArrasta({ disabled, vai, raio }: Arrasto) {
  const { aoUsar } = useFuncoes();
  const leva = (x: number, y: number) => {
    aoUsar?.();
    vai(x, y);
  };
  return usePanGesture({
    enabled: !disabled,
    minDistance: 0,
    maxPointers: 1,
    onTouchesDown: ({ handlerTag, allTouches: [dedo] }) => {
      'worklet';
      if (raio && dedo && Math.hypot(dedo.x - raio, dedo.y - raio) > raio) GestureStateManager.fail(handlerTag);
    },
    onBegin: ({ x, y }) => {
      'worklet';
      scheduleOnRN(leva, x, y);
    },
    onUpdate: ({ x, y }) => {
      'worklet';
      scheduleOnRN(leva, x, y);
    },
  });
}

type PropsDaBola = { x: number; y: number; cor: string; nome: string; dito: string; disabled: boolean; onPasso: (lado: 1 | -1) => void };
function Bola({ x, y, cor, nome, dito, disabled, onPasso }: PropsDaBola) {
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={nome}
      accessibilityValue={{ text: dito }}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={({ nativeEvent: { actionName } }) => {
        if (!disabled) onPasso(actionName === 'increment' ? 1 : -1);
      }}
      style={[estilos.bola, { left: x - P.bola.tamanho / 2, top: y - P.bola.tamanho / 2 }]}
    >
      <Base cor={FLUTUA}>
        <Relevo sombra="knob" fundo="overlay" raio={P.bola.tamanho / 2} style={StyleSheet.absoluteFill} />
        <View style={[estilos.tinta, { backgroundColor: cor }]} />
      </Base>
    </View>
  );
}

function Roda({ lado, h, l, disabled, dito, onMuda, children }: { lado: number; h: number; l: number; disabled: boolean; dito: string; onMuda: (h: number) => void; children: ReactNode }) {
  const { t } = useTextos();
  const centro = lado / 2;
  const gesto = useArrasta({ disabled, raio: centro, vai: (x, y) => onMuda(gira(Math.round((Math.atan2(x - centro, centro - y) * 180) / Math.PI), 360)) });
  const grosso = centro * (1 - R.dentro);
  const anel = useMemo(
    () =>
      Array.from({ length: FATIAS }, (_, i) => (
        <Path key={i} d={caminho((i - 0.5) / FATIAS, SOBRA / FATIAS, centro, centro - grosso / 2)} fill="none" stroke={escreveCor((i * 360) / FATIAS, R.claridade)} strokeWidth={grosso} />
      )),
    [centro, grosso],
  );
  const a = (h * Math.PI) / 180;
  return (
    <GestureDetector gesture={gesto}>
      <View collapsable={false} style={[estilos.ltr, { width: lado, height: lado }]}>
        <Relevo sombra="card" raio={centro} style={StyleSheet.absoluteFill} />
        <Svg width={lado} height={lado} style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
          {anel}
        </Svg>
        {children}
        <Bola x={centro + lado * R.longe * Math.sin(a)} y={centro - lado * R.longe * Math.cos(a)} cor={escreveCor(h, l)} nome={t('aui.color.hue')} dito={dito} disabled={disabled} onPasso={(d) => onMuda(gira(h + d * 5, 360))} />
      </View>
    </GestureDetector>
  );
}

function Faixa({ largura, h, l, disabled, dito, onMuda }: { largura: number; h: number; l: number; disabled: boolean; dito: string; onMuda: (l: number) => void }) {
  const { t } = useTextos();
  const id = useId();
  const meia = P.bola.tamanho / 2;
  const corre = largura - P.bola.tamanho;
  const vao = P.clara - P.escura;
  const gesto = useArrasta({ disabled, vai: (x) => onMuda(Math.round(P.escura + limita((x - meia) / corre, 0, 1) * vao)) });
  const alto = P.faixa.altura - 2 * P.faixa.cima;
  return (
    <GestureDetector gesture={gesto}>
      <View collapsable={false} style={[estilos.ltr, { width: largura, height: P.faixa.altura }]}>
        <Relevo sombra="lid" raio={alto / 2} style={estilos.trilho} />
        <Svg width={largura} height={alto} style={estilos.trilho} pointerEvents="none" accessible={false}>
          <Defs>
            <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={escreveCor(h, P.escura)} />
              <Stop offset="1" stopColor={escreveCor(h, P.clara)} />
            </LinearGradient>
          </Defs>
          <Rect width={largura} height={alto} rx={alto / 2} fill={`url(#${id})`} />
        </Svg>
        <Bola x={meia + (corre * (l - P.escura)) / vao} y={P.faixa.altura / 2} cor={escreveCor(h, l)} nome={t('aui.color.light')} dito={dito} disabled={disabled} onPasso={(d) => onMuda(limita(l + d * 2, P.escura, P.clara))} />
      </View>
    </GestureDetector>
  );
}

const estilos = StyleSheet.create({
  base: { alignItems: 'center', gap: P.vao },
  ltr: { direction: 'ltr' },
  meio: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  bola: { position: 'absolute', width: P.bola.tamanho, height: P.bola.tamanho },
  tinta: { position: 'absolute', top: P.bola.beira, right: P.bola.beira, bottom: P.bola.beira, left: P.bola.beira, borderRadius: P.bola.tamanho / 2 },
  trilho: { position: 'absolute', top: P.faixa.cima, left: 0, right: 0, bottom: P.faixa.cima },
  algarismos: { fontVariant: ['tabular-nums'] },
});
