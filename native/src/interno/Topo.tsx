// O topo de uma tela do celular (`.ob-topo`): solto no começo, prende no alto quando a tela rola, e o conteúdo passa por baixo.
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, FLUTUA, TELA, useTema } from '../base/tema';
import { useAbas } from '../pecas/TabItem';
import { Relevo } from './Relevo';
import { cresceAte, palavraMaisLonga, Texto, TextoEquilibrado } from './Texto';

const P = pecas.Topo;
// O CSS desenha os dois estados, mas quem diz quando um vira o outro é o app. Estes são os números do primeiro app que usou o topo.
/** Quanto a tela rola antes de o topo prender. */
const PRENDE = 8;
/** Quanto ela volta para ele se soltar: no limite exato, ele piscaria. */
const SOLTA = 4;
/** Quanto a tela precisa andar de uma vez para a barra de abas recolher ou voltar. */
const PASSO = 3;
/** Até onde a letra do título preso cresce: ele fica em uma linha. */
const LETRA_DO_PRESO = 1.2;
/** A largura média de uma letra do título, que é mais junto que o resto dos textos. */
const LARGURA_NO_TITULO = 0.6;

type Medidas = {
  /** A altura do topo solto com a letra comum, sem a margem do aparelho. */
  comum: number;
  prende?: number;
  /** Quanto rolar até o nome grande, no corpo, sair da tela. */
  passa?: number;
};

/** O estado do topo. `rola` vai no `onScroll` da tela, `comeca` é onde o conteúdo começa, e o resto vai para o `Topo`. */
export function useTopo({ comum, prende: daMedida = PRENDE, passa = 0 }: Medidas) {
  const { quieto } = useTema();
  const { fontScale } = useWindowDimensions();
  const margens = useSafeAreaInsets();
  const recua = useAbas()?.recua;
  const [preso, setPreso] = useState(false);
  const [passou, setPassou] = useState(false);
  const antes = useRef({ preso: false, y: 0 });
  const rolado = useSharedValue(0);
  const entra = useSharedValue(1);
  const [altura, setAltura] = useState(0);
  const grande = fontScale > 1;
  // Com a letra grande o topo é mais alto: ele só prende quando já subiu o que passa da medida comum.
  const limite = daMedida + (grande ? Math.max(0, altura - comum - margens.top) : 0);

  const rola = useCallback(
    ({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }: NativeSyntheticEvent<NativeScrollEvent>) => {
      // O que o iPhone estica nas pontas não conta: a barra voltaria sozinha no fim da lista.
      const y = Math.min(Math.max(0, contentOffset.y), Math.max(0, contentSize.height - layoutMeasurement.height));
      const { preso: estava, y: de } = antes.current;
      const prende = y > (estava ? limite - SOLTA : limite);
      antes.current = { preso: prende, y };
      setPassou(prende && y > passa);
      if (!prende) rolado.set(y);
      if (!prende || y - de < -PASSO) recua?.(false);
      else if (y - de > PASSO) recua?.(true);
      if (prende === estava) return;
      if (prende) {
        entra.set(0);
        entra.set(anima(1, P.preso.entra, quieto));
      }
      setPreso(prende);
    },
    [entra, limite, passa, quieto, recua, rolado],
  );
  // Solto, sobe junto com o conteúdo até prender. Preso, entra de cima.
  const lugar = useAnimatedStyle(() => ({
    transform: [{ translateY: preso ? -P.preso.entra.desce * (1 - entra.get()) : -rolado.get() }],
    opacity: preso ? P.preso.entra.some + (1 - P.preso.entra.some) * entra.get() : 1,
  }));
  return {
    preso,
    passou,
    rola,
    lugar,
    mede: setAltura,
    /** Onde o conteúdo começa. */
    comeca: grande ? Math.max(margens.top + comum, altura) + P.letra.corpo : margens.top + comum,
  };
}
export type EstadoDoTopo = ReturnType<typeof useTopo>;

/** A caixa do topo. Preso, ganha fundo e sombra, e as peças dele ficam da cor desse fundo. */
export function Topo({ topo: { preso, lugar, mede }, children }: { topo: EstadoDoTopo; children: ReactNode }) {
  return (
    <Animated.View style={[estilos.topo, lugar]} pointerEvents="box-none" onLayout={(e) => (preso ? undefined : mede(e.nativeEvent.layout.height))}>
      {preso ? <Relevo sombra="popover" fundo="overlay" raio={P.preso.raio} style={estilos.fundo} /> : null}
      <Base cor={preso ? FLUTUA : TELA}>{children}</Base>
    </Animated.View>
  );
}

type Titulo = { children: string; preso: boolean; /** É o da primeira tela. */ grande: boolean; /** Quanto da largura da tela não é dele. */ fora: number };

/**
 * O título do alto. Com a letra grande ele quebra em linhas parecidas, e uma palavra que não cabe diminui. Preso, fica em uma
 * linha e quase não cresce.
 */
export function TituloDoTopo({ children, preso, grande, fora }: Titulo) {
  const { width, fontScale } = useWindowDimensions();
  const maior = fontScale > 1;
  const solta = grande ? P.grande.titulo : P.titulo;
  const parte = P.preso.grande.fontSize / P.grande.titulo.fontSize;
  const medidas = preso && grande ? { ...solta, fontSize: P.preso.grande.fontSize, lineHeight: solta.lineHeight * parte, letterSpacing: solta.letterSpacing * parte } : solta;
  if (preso || !maior) {
    return (
      <Texto medidas={medidas} numberOfLines={1} maxFontSizeMultiplier={maior ? LETRA_DO_PRESO : undefined}>
        {children}
      </Texto>
    );
  }
  const cabe = cresceAte(width - fora, medidas.fontSize, palavraMaisLonga(children).length * LARGURA_NO_TITULO);
  const tamanho = medidas.fontSize * Math.min(1, cabe);
  return (
    <TextoEquilibrado medidas={{ ...medidas, fontSize: tamanho, lineHeight: tamanho * P.letra.linha }} maxFontSizeMultiplier={Math.max(1, cabe)}>
      {children}
    </TextoEquilibrado>
  );
}

const estilos = StyleSheet.create({
  topo: { position: 'absolute', top: 0, left: 0, right: 0 },
  // Só os cantos de baixo são redondos: a peça passa do alto da tela o tanto do canto.
  fundo: { position: 'absolute', top: -P.preso.raio, left: 0, right: 0, bottom: 0 },
});
