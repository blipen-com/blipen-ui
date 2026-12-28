import { Children, createContext, use, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Easing, I18nManager, StyleSheet, useWindowDimensions, type Animated as DoReactNative } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { animaDepois } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';

/** O mesmo tempo e a mesma curva do sulco da barra: os dois andam juntos. */
const DESLIZA = pecas.TabItem.desliza;

/** As páginas ficam em uma fita, uma por casa, e a tela olha para uma casa. Trocar de aba é levar o olhar até a casa ao lado. */
type Fita = { olho: SharedValue<number>; largura: SharedValue<number> };
const DentroDaPagina = createContext<(Fita & { casa: number; sai: boolean }) | null>(null);

/**
 * O estilo que deixa a barra parada quando ela é desenhada dentro da página: anda o contrário da página. A barra da página
 * que sai se esconde, porque a da nova já está no mesmo lugar. Fora de `Paginas`, não muda nada.
 */
export function useParada() {
  const pagina = use(DentroDaPagina);
  const parada = useSharedValue(0);
  const casa = pagina?.casa ?? 0;
  const olho = pagina?.olho ?? parada;
  const largura = pagina?.largura ?? parada;
  const opacity = pagina?.sai ? 0 : 1;
  return useAnimatedStyle(() => ({ opacity, transform: [{ translateX: (olho.get() - casa) * largura.get() }] }));
}

export type PaginasProps = {
  /** O lugar da aba aberta, a partir de 0. */
  current: number;
  /** Uma página por aba, na ordem das abas. Só a aberta fica montada, e a que sai enquanto sai. */
  children: ReactNode;
};
type Lugar = { aba: number; casa: number };

/**
 * As páginas das abas. Ao mudar `current`, a nova entra pelo lado da aba tocada e a anterior sai pelo outro, enquanto a
 * barra fica parada. Tocar em outra aba no meio do caminho continua de onde a página está.
 */
export function Paginas({ current, children }: PaginasProps) {
  const { quieto } = useTema();
  const { width } = useWindowDimensions();
  const paginas = Children.toArray(children);
  const [fita, setFita] = useState<{ aqui: Lugar; lugares: readonly Lugar[] }>(() => {
    const aqui = { aba: current, casa: 0 };
    return { aqui, lugares: [aqui] };
  });
  const { aqui, lugares } = fita;
  if (aqui.aba !== current) {
    const ao = aqui.casa + Math.sign(current - aqui.aba) * (I18nManager.isRTL ? -1 : 1);
    // Voltou no meio do caminho: a página ainda está na casa dela. Outra que estivesse ali dá o lugar à nova.
    const volta = lugares.find((l) => l.casa === ao && l.aba === current);
    const nova = volta ?? { aba: current, casa: ao };
    setFita({ aqui: nova, lugares: volta ? lugares : [...lugares.filter((l) => l.casa !== ao), nova] });
  }

  const { casa } = aqui;
  const olho = useSharedValue(0);
  const largura = useSharedValue(width);
  useEffect(() => {
    if (lugares.length < 2) return;
    // Quem saiu só deixa a tela quando o movimento chega ao fim, e não se outra troca entrou no meio.
    animaDepois(olho, casa, DESLIZA, quieto, () => setFita((f) => (f.aqui.casa === casa ? { aqui: f.aqui, lugares: [f.aqui] } : f)));
  }, [casa, lugares.length, olho, quieto]);

  return (
    <Animated.View style={estilos.fita} onLayout={(e) => largura.set(e.nativeEvent.layout.width)}>
      {lugares.map((l) => (
        <Pagina key={`${l.casa}:${l.aba}`} casa={l.casa} sai={l !== aqui} olho={olho} largura={largura}>
          {paginas[l.aba]}
        </Pagina>
      ))}
    </Animated.View>
  );
}

function Pagina({ casa, sai, olho, largura, children }: Fita & { casa: number; sai: boolean; children: ReactNode }) {
  const anda = useAnimatedStyle(() => ({ transform: [{ translateX: (casa - olho.get()) * largura.get() }] }));
  const daqui = useMemo(() => ({ casa, sai, olho, largura }), [casa, largura, olho, sai]);
  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, sai ? estilos.sai : estilos.entra, anda]}
      pointerEvents={sai ? 'none' : 'auto'}
      accessibilityElementsHidden={sai}
      importantForAccessibility={sai ? 'no-hide-descendants' : 'auto'}
    >
      <DentroDaPagina value={daqui}>{children}</DentroDaPagina>
    </Animated.View>
  );
}

/**
 * O mesmo movimento nas abas do `expo-router/js-tabs`, que já guardam as telas: ponha o que ela devolve em `screenOptions`.
 * A barra vai em `tabBar`, e não dentro de cada tela: dentro, ela andaria junto.
 */
export function useAbasDeLado() {
  const { quieto } = useTema();
  const { width } = useWindowDimensions();
  return useMemo(() => {
    if (quieto) return { animation: 'none' as const };
    const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = DESLIZA.curva;
    const lado = I18nManager.isRTL ? -width : width;
    return {
      transitionSpec: { animation: 'timing' as const, config: { duration: DESLIZA.duracao, easing: Easing.bezier(x1, y1, x2, y2) } },
      // `progress` vai de -1, nas abas de antes, a 1, nas de depois, com 0 na aberta.
      sceneStyleInterpolator: ({ current }: { current: { progress: DoReactNative.Value } }) => ({
        sceneStyle: { transform: [{ translateX: current.progress.interpolate({ inputRange: [-1, 0, 1], outputRange: [-lado, 0, lado] }) }] },
      }),
    };
  }, [quieto, width]);
}

/**
 * Abrir uma tela por cima e voltar, na pilha nativa (`Stack` do expo-router ou do React Navigation): ponha o que ela devolve em
 * `screenOptions`. A nova vem da direita e cobre a anterior, que recua; voltar faz o contrário. No iPhone o movimento é o do
 * sistema, com o gesto de voltar pela borda; no Android é o mesmo desenho, e não o da versão do aparelho.
 */
export function useTelasDeLado() {
  const { quieto } = useTema();
  return useMemo(() => ({ animation: quieto ? ('none' as const) : I18nManager.isRTL ? ('ios_from_left' as const) : ('ios_from_right' as const) }), [quieto]);
}

const estilos = StyleSheet.create({
  fita: { flex: 1, overflow: 'hidden' },
  // A nova por cima: a barra dela cobre a da que sai.
  entra: { zIndex: 1 },
  sai: { zIndex: 0 },
});
