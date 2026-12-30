import { Children, createContext, isValidElement, use, useCallback, useEffect, useMemo, useRef, useState, type PropsWithChildren, type ReactElement, type ReactNode } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View, type GestureResponderEvent, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useFuncoes } from '../base/funcoes';
import type { NomeDoIcone } from '../base/icones';
import { anima, animaDepois } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { useParada } from '../interno/Paginas';
import { Relevo } from '../interno/Relevo';
import { LetraFixa, Texto } from '../interno/Texto';
import { Badge } from './Badge';
import { Icon } from './Icon';

const P = pecas.TabItem;

type Estado = {
  /** Em que aba o sulco está. No caminho entre duas, um número quebrado. */
  marca: SharedValue<number>;
  /** 0 inteira, 1 recolhida. */
  recuada: SharedValue<number>;
  recua: (sim: boolean) => void;
};
const AbasContexto = createContext<Estado | null>(null);

function useEstado(inicial: number): Estado {
  const { quieto } = useTema();
  const marca = useSharedValue(inicial);
  const recuada = useSharedValue(0);
  const recolhida = useRef(false);
  const recua = useCallback(
    (sim: boolean) => {
      if (recolhida.current === sim) return;
      recolhida.current = sim;
      recuada.set(anima(sim ? 1 : 0, P.recua, quieto));
    },
    [quieto, recuada],
  );
  return useMemo(() => ({ marca, recuada, recua }), [marca, recua, recuada]);
}

/**
 * O estado da barra de baixo, em volta das telas. Cada tela desenha a sua `TabBar`; como a posição do sulco e o recuo são
 * os mesmos, trocar de tela não faz a barra pular. `current` é o lugar da aba aberta, a partir de 0. Para as telas deslizarem de lado,
 * ponha-as em `Paginas`.
 */
export function Abas({ current, children }: PropsWithChildren<{ current: number }>) {
  return <AbasContexto value={useEstado(current)}>{children}</AbasContexto>;
}
/** Para recolher a barra ao avançar na tela: `useAbas()?.recua(true)`. */
export const useAbas = (): Estado | null => use(AbasContexto);

/** Quanto a tela deixa livre no fim da rolagem para a barra não cobrir a última linha, sem contar a margem do aparelho. */
export const ALTURA_DA_BARRA = P.aba.altura + 2 * P.dentro + P.baixo;

/** O que uma aba sabe da barra em volta dela. Serve também à `DockBar`. */
export const DentroDaBarra = createContext<{ recuada: SharedValue<number>; segurou: () => boolean } | null>(null);

export type TabItemProps = {
  icon: NomeDoIcone;
  label: string;
  /** A aba aberta. */
  current?: boolean;
  /** Um número no canto do ícone. */
  badge?: number | string | null;
  onClick?: () => void;
};
export type TabBarProps = { /** Quatro ou cinco `TabItem`. */ children: ReactNode };

const conta = (badge: TabItemProps['badge']) => (badge === undefined || badge === null || badge === '' ? undefined : Number(badge));

/** Com a letra grande, os nomes não crescem: segurar uma aba mostra o ícone e o nome dela em tamanho grande. Soltar a abre. */
export function useAbaSegurada(quantas: number, abre: (aba: number) => void) {
  const { aoUsar } = useFuncoes();
  const bate = useBate();
  const grande = useWindowDimensions().fontScale > 1;
  const [vista, setVista] = useState<number | null>(null);
  const segura = useRef<{ x: number; y: number; espera: ReturnType<typeof setTimeout>; aba: number | null; viu: boolean } | null>(null);
  const viuAgora = useRef(false);
  const lugar = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const barra = useRef<ViewInstance>(null);
  const abaEm = (x: number, y: number): number | null => {
    const { x: x0, y: y0, w, h } = lugar.current;
    if (w <= 0 || x < x0 || x >= x0 + w || y < y0 || y > y0 + h) return null;
    return Math.min(quantas - 1, Math.floor(((x - x0) / w) * quantas));
  };
  const larga = () => {
    clearTimeout(segura.current?.espera);
    segura.current = null;
    setVista(null);
  };
  useEffect(() => () => clearTimeout(segura.current?.espera), []);
  const pega = ({ nativeEvent: { pageX: x, pageY: y, touches } }: GestureResponderEvent) => {
    aoUsar?.();
    viuAgora.current = false;
    larga();
    if (!grande || touches.length > 1) return;
    barra.current?.measureInWindow((x0, y0, w, h) => {
      lugar.current = { x: x0, y: y0, w, h };
    });
    const espera = setTimeout(() => {
      if (!segura.current) return;
      segura.current.viu = viuAgora.current = true;
      segura.current.aba = abaEm(x, y);
      setVista(segura.current.aba);
    }, P.segura.espera);
    segura.current = { x, y, espera, aba: null, viu: false };
  };
  const anda = ({ nativeEvent: { pageX: x, pageY: y } }: GestureResponderEvent) => {
    const s = segura.current;
    if (!s) return;
    if (!s.viu) {
      if (Math.hypot(x - s.x, y - s.y) > P.segura.anda) larga();
      return;
    }
    s.aba = abaEm(x, y);
    setVista(s.aba);
  };
  const solta = () => {
    const s = segura.current;
    larga();
    if (!s?.viu || s.aba === null) return;
    bate('linha');
    abre(s.aba);
  };
  const segurou = useCallback(() => viuAgora.current, []);
  return { barra, segurou, vista, onTouchStart: pega, onTouchMove: anda, onTouchEnd: solta, onTouchCancel: larga };
}

/** A barra de abas do celular, solta sobre o conteúdo, no fim da tela. Recolhida, fica só com os ícones. */
export function TabBar({ children }: TabBarProps) {
  const abas = Children.toArray(children).filter((c): c is ReactElement<TabItemProps> => isValidElement(c));
  const atual = Math.max(0, abas.findIndex((a) => a.props.current));
  const daqui = useEstado(atual);
  const { marca, recuada, recua } = useAbas() ?? daqui;
  const { quieto } = useTema();
  useEffect(() => {
    animaDepois(marca, atual, P.desliza, quieto);
  }, [atual, marca, quieto]);

  const { width } = useWindowDimensions();
  const margens = useSafeAreaInsets();
  const R = P.recuada;
  const ladosRecuada = Math.min(R.maior, Math.max(R.menor, width / 2 - R.meio));
  const caixa = useAnimatedStyle(() => ({
    left: interpolate(recuada.get(), [0, 1], [P.lados, ladosRecuada]),
    right: interpolate(recuada.get(), [0, 1], [P.lados, ladosRecuada]),
    paddingVertical: interpolate(recuada.get(), [0, 1], [P.dentro, R.cima]),
    paddingHorizontal: interpolate(recuada.get(), [0, 1], [P.dentro, R.lados]),
  }));
  const deCada = (width - 2 * P.lados - 2 * P.dentro - (abas.length - 1) * P.vao) / Math.max(1, abas.length);
  const sulco = useAnimatedStyle(() => ({ opacity: 1 - recuada.get(), transform: [{ translateX: marca.get() * (deCada + P.vao) }] }));

  const parada = useParada();
  const { barra, segurou, vista, ...toques } = useAbaSegurada(abas.length, (aba) => abas[aba]?.props.onClick?.());
  // Aberta outra aba, a barra volta inteira.
  useEffect(() => recua(false), [atual, recua]);
  const dentro = useMemo(() => ({ recuada, segurou }), [recuada, segurou]);
  const mostrada = vista === null ? undefined : abas[vista]?.props;

  return (
    <>
      <Animated.View style={[estilos.lugar, { bottom: P.baixo + margens.bottom }, caixa, parada]} {...toques}>
        <Relevo sombra="popover" fundo="overlay" raio={P.raio} style={StyleSheet.absoluteFill} />
        <View ref={barra} collapsable={false} style={estilos.abas} accessibilityRole="tablist">
          <Animated.View pointerEvents="none" style={[estilos.sulco, { width: deCada }, sulco]}>
            <Relevo sombra="insetSm" fundo="overlay" raio={P.aba.raio} style={StyleSheet.absoluteFill} />
          </Animated.View>
          <DentroDaBarra value={dentro}>{abas}</DentroDaBarra>
        </View>
      </Animated.View>
      {mostrada ? <NomeGrande {...mostrada} /> : null}
    </>
  );
}

/** Uma aba da barra de baixo: ícone e nome. A aberta afunda inteira, com os dois em laranja. */
export function TabItem({ icon, label, current = false, badge, onClick }: TabItemProps) {
  const { cor: cores } = useTema();
  const barra = use(DentroDaBarra);
  const bate = useBate();
  const inteira = useSharedValue(0);
  const recuada = barra?.recuada ?? inteira;
  const [foco, setFoco] = useState(false);
  const cor = current ? 'accent' : 'muted';
  const selo = conta(badge);
  const aba = useAnimatedStyle(() => ({ minHeight: interpolate(recuada.get(), [0, 1], [P.aba.altura, P.recuada.altura]) }));
  const nome = useAnimatedStyle(() => ({ opacity: 1 - recuada.get(), height: P.aba.lineHeight * (1 - recuada.get()), marginTop: P.aba.vao * (1 - recuada.get()) }));
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: current }}
      accessibilityLabel={selo === undefined ? label : `${label}, ${selo}`}
      // Segurou para ver o nome grande: quem abre é o soltar da barra.
      onPress={() => {
        if (barra?.segurou()) return;
        bate('linha');
        onClick?.();
      }}
      onFocus={() => setFoco(true)}
      onBlur={() => setFoco(false)}
      style={[estilos.umaAba, foco && { outlineWidth: pecas.foco.grosso, outlineStyle: 'solid', outlineColor: cores.focus, outlineOffset: -pecas.foco.grosso }]}
    >
      {current && !barra ? <Relevo sombra="insetSm" raio={P.aba.raio} style={StyleSheet.absoluteFill} /> : null}
      <Animated.View style={[estilos.dentro, aba]}>
        <View style={estilos.icone}>
          <Icon name={icon} size={P.aba.icone} color={cor} />
          {selo === undefined ? null : (
            <LetraFixa value>
              <Badge tone="warning" count={selo} style={estilos.selo} />
            </LetraFixa>
          )}
        </View>
        <Animated.View style={nome}>
          <Texto medidas={{ fontSize: P.aba.fontSize, lineHeight: P.aba.lineHeight, fontWeight: P.aba.fontWeight, letterSpacing: 0 }} cor={cor} numberOfLines={1} allowFontScaling={false}>
            {label}
          </Texto>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

/** O ícone e o nome da aba segurada, no meio da tela. É só para os olhos: o leitor de tela já lê o nome da aba. */
export function NomeGrande({ icon, label, style }: TabItemProps & { style?: StyleProp<ViewStyle> }) {
  const { quieto } = useTema();
  const { width } = useWindowDimensions();
  const entra = useSharedValue(0);
  useEffect(() => {
    entra.set(anima(1, S.entra, quieto));
  }, [entra, quieto]);
  const aparece = useAnimatedStyle(() => ({ opacity: entra.get() }));
  return (
    <View style={style ?? estilos.meioDaTela} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Animated.View style={aparece}>
        <Relevo sombra="popover" fundo="overlay" raio={S.raio} style={[estilos.quadro, { maxWidth: width - S.margem }]}>
          <Icon name={icon} size={S.icone} />
          <Texto medidas={S.nome} allowFontScaling={false} style={estilos.nomeGrande}>
            {label}
          </Texto>
        </Relevo>
      </Animated.View>
    </View>
  );
}

const S = P.segura;
const estilos = StyleSheet.create({
  lugar: { position: 'absolute' },
  abas: { flexDirection: 'row', gap: P.vao },
  sulco: { position: 'absolute', top: 0, bottom: 0, left: 0 },
  umaAba: { flex: 1, minWidth: 0, borderRadius: P.aba.raio },
  dentro: { alignItems: 'center', justifyContent: 'center', paddingVertical: P.aba.cima, paddingHorizontal: P.aba.lados },
  icone: { width: P.aba.caixa.largura, height: P.aba.caixa.altura, alignItems: 'center', justifyContent: 'center' },
  selo: { position: 'absolute', top: P.selo.cima, end: P.selo.direita },
  meioDaTela: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  quadro: { minWidth: S.minimo, alignItems: 'center', gap: S.vao, paddingTop: S.cima, paddingHorizontal: S.lados, paddingBottom: S.baixo },
  nomeGrande: { textAlign: 'center' },
});
