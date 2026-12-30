import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type AccessibilityActionEvent, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, type AnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { ligaRegua, parteEm, prende, quantosRiscos, riscoEm, type LigacaoDaRegua, type OndeEsta, type OuvidosDaLista } from '../interno/contasDaRegua';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';

const P = pecas.ScrollRuler;

/** O que liga uma lista à régua dela. */
export type ScrollRulerLink = LigacaoDaRegua & { list: OuvidosDaLista };
/**
 * Liga uma lista à régua: `const regua = useScrollRuler()`, `{...regua.list}` na lista e `link={regua}` na régua. Se a tela já
 * usa um desses avisos, como `onScroll`, chame o de `regua.list` dentro do seu.
 */
export function useScrollRuler(): ScrollRulerLink {
  const [link] = useState(() => ligaRegua(P.telas));
  return link;
}

export type ScrollRulerProps = {
  /** O que `useScrollRuler` devolveu. */
  link: ScrollRulerLink;
  /** Leva a lista até uma posição, na hora: `(y) => lista.current?.scrollToOffset({ offset: y, animated: false })`. */
  onScrollTo: (offset: number) => void;
  /** O que ela rola, para o leitor de tela: "Rolar a lista". */
  label: string;
  /** O que se lê ao lado do dedo, como a letra do item: recebe o ponto da lista, de 0 a 1. */
  tip?: (part: number) => string;
  style?: StyleProp<ViewStyle>;
};

/** A régua de rolagem de uma lista longa: o risco laranja diz onde a pessoa está, e arrastar a régua leva a lista. */
export function ScrollRuler({ link, onScrollTo, label, tip, style }: ScrollRulerProps) {
  const { quieto } = useTema();
  const { aoUsar } = useFuncoes();
  const bate = useBate();
  const [alto, setAlto] = useState(0);
  const quantos = quantosRiscos(alto, P.passo);
  const [longa, setLonga] = useState(() => link.onde().longa);
  const [parte, setParte] = useState(() => link.onde().parte);
  const aqui = useSharedValue(0);
  const pegada = useSharedValue(0);
  const risco = useRef<number | null>(null);
  const mao = useRef(false);

  /** Põe a marca no risco do ponto `p`. Bate só quando quem a leva é a pessoa. */
  const marca = useCallback(
    (p: number, sente: boolean) => {
      const novo = riscoEm(p, quantos);
      if (novo === risco.current) return;
      const primeira = risco.current === null;
      risco.current = novo;
      aqui.set(novo);
      setParte(p);
      if (sente && !primeira) bate('passo');
    },
    [aqui, bate, quantos],
  );
  useEffect(() => {
    if (!quantos) return;
    const segue = ({ parte: p, longa: cabe, naMao }: OndeEsta) => {
      setLonga(cabe);
      // Com o dedo na régua, quem manda é ele: a lista vem atrás.
      if (!mao.current) marca(p, naMao && cabe);
    };
    segue({ ...link.onde(), naMao: false });
    return link.ouve(segue);
  }, [link, marca, quantos]);

  const vai = (p: number) => {
    marca(p, true);
    setParte(p);
    onScrollTo(link.ate(p));
  };
  const pega = (y: number) => {
    aoUsar?.();
    mao.current = true;
    link.pegou();
    pegada.set(anima(1, P.dica.cresce, quieto));
    vai(parteEm(y, alto, P.folga));
  };
  const leva = (y: number) => {
    if (mao.current) vai(parteEm(y, alto, P.folga));
  };
  const larga = () => {
    if (!mao.current) return;
    mao.current = false;
    pegada.set(anima(0, P.dica.some, quieto));
  };
  // Sem distância mínima: tocar em qualquer altura já leva a lista, e ela não rola com o dedo que começou aqui.
  const gesto = usePanGesture({
    enabled: longa,
    minDistance: 0,
    maxPointers: 1,
    hitSlop: { left: P.toque - P.largura },
    onBegin: ({ y }) => {
      'worklet';
      scheduleOnRN(pega, y);
    },
    // O primeiro movimento chega aqui, e não em `onUpdate`.
    onActivate: ({ y }) => {
      'worklet';
      scheduleOnRN(leva, y);
    },
    onUpdate: ({ y }) => {
      'worklet';
      scheduleOnRN(leva, y);
    },
    onFinalize: () => {
      'worklet';
      scheduleOnRN(larga);
    },
  });
  const peloLeitor = ({ nativeEvent: { actionName } }: AccessibilityActionEvent) => {
    aoUsar?.();
    link.pegou();
    const atual = riscoEm(link.onde().parte, quantos);
    vai(prende((atual + (actionName === 'increment' ? 1 : -1)) / Math.max(1, quantos - 1)));
  };

  const texto = tip?.(parte) ?? '';
  const entre = alto / Math.max(1, quantos - 1);
  return (
    <GestureHandlerRootView style={[estilos.base, style]} pointerEvents={longa ? 'box-none' : 'none'}>
      <GestureDetector gesture={gesto}>
        <View
          collapsable={false}
          accessible={longa}
          accessibilityElementsHidden={!longa}
          importantForAccessibility={longa ? 'yes' : 'no-hide-descendants'}
          accessibilityRole="adjustable"
          accessibilityLabel={label}
          accessibilityValue={{ text: texto || `${Math.round(parte * 100)}%` }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={peloLeitor}
          onLayout={({ nativeEvent: { layout } }) => setAlto(Math.max(0, layout.height - 2 * P.folga))}
          style={StyleSheet.absoluteFill}
        >
          {longa ? (
            <View pointerEvents="none" style={StyleSheet.absoluteFill}>
              <Riscos quantos={quantos} entre={entre} aqui={aqui} />
              {texto ? <Dica texto={texto} entre={entre} aqui={aqui} pegada={pegada} /> : null}
            </View>
          ) : null}
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

const Riscos = memo(function Riscos({ quantos, entre, aqui }: { quantos: number; entre: number; aqui: SharedValue<number> }) {
  const { cor, quieto } = useTema();
  const relevo = useCorAnimada('overlay', 'backgroundColor');
  const laranja = useCorAnimada('primary', 'backgroundColor');
  return Array.from({ length: quantos }, (_, i) => (
    <Risco key={i} i={i} top={P.folga + i * entre - P.risco.altura / 2} aqui={aqui} quieto={quieto} claridade={cor.reliefLight} sombra={cor.reliefShade} relevo={relevo} laranja={laranja} />
  ));
});

type PropsDoRisco = { i: number; top: number; aqui: SharedValue<number>; quieto: boolean; claridade: string; sombra: string; relevo: AnimatedStyle<ViewStyle>; laranja: AnimatedStyle<ViewStyle> };

/** Um sulco à frente da marca, um relevo atrás dela, laranja onde ela está. */
function Risco({ i, top, aqui, quieto, claridade, sombra, relevo, laranja }: PropsDoRisco) {
  const luz = ({ desloca, borrao }: { desloca: number; borrao: number }, lado: 1 | -1, cor: string) => `${lado * desloca}px ${lado * desloca}px ${borrao}px ${cor}`;
  const escura = luz(P.luz.escura, 1, sombra);
  const cheio = useAnimatedStyle(() => ({ opacity: anima(i < aqui.get() ? 1 : 0, P.apaga, quieto) }));
  // Acende na hora e apaga devagar: é o rastro.
  const aceso = useAnimatedStyle(() => ({ opacity: i === aqui.get() ? 1 : anima(0, P.apaga, quieto) }));
  return (
    <View style={[estilos.risco, { top }]}>
      <View style={[StyleSheet.absoluteFill, estilos.redondo, { boxShadow: `inset ${luz(P.luz.sulco, 1, sombra)}, inset ${luz(P.luz.sulco, -1, claridade)}` }]} />
      <Animated.View style={[StyleSheet.absoluteFill, estilos.redondo, { boxShadow: `${luz(P.luz.clara, -1, claridade)}, ${escura}` }, relevo, cheio]} />
      <Animated.View style={[StyleSheet.absoluteFill, estilos.redondo, estilos.aceso, { boxShadow: escura }, laranja, aceso]} />
    </View>
  );
}

function Dica({ texto, entre, aqui, pegada }: { texto: string; entre: number; aqui: SharedValue<number>; pegada: SharedValue<number> }) {
  const lugar = useAnimatedStyle(() => ({
    opacity: pegada.get(),
    transform: [{ translateY: P.folga + aqui.get() * entre - P.dica.altura / 2 }, { scale: P.dica.escala + (1 - P.dica.escala) * pegada.get() }],
  }));
  return (
    <Animated.View style={[estilos.dica, lugar]}>
      <Relevo sombra="popover" fundo="overlay" raio={P.dica.altura / 2} style={estilos.disco}>
        <Texto medidas={P.dica.texto} numberOfLines={1} maxFontSizeMultiplier={P.dica.cresceAte}>
          {texto}
        </Texto>
      </Relevo>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  base: { width: P.largura, flexGrow: 0, flexShrink: 0 },
  risco: { position: 'absolute', end: P.risco.fim, width: P.risco.largura, height: P.risco.altura },
  redondo: { borderRadius: P.risco.altura / 2 },
  aceso: { start: P.risco.passa },
  dica: { position: 'absolute', top: 0, end: P.dica.fim },
  disco: { minWidth: P.dica.altura, height: P.dica.altura, paddingHorizontal: P.dica.lados, alignItems: 'center', justifyContent: 'center' },
});
