import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { anima, type Movimento } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { Relevo, type Quanto } from './Relevo';

const P = pecas.Apps;
export type Lugar = { x: number; y: number; width: number; height: number };

/** O lugar de cada opção dentro da caixa delas. `mede(id)` vai no `onLayout` da opção. */
export function useLugares() {
  const [lugares, setLugares] = useState<Readonly<Record<string, Lugar>>>({});
  const mede = useCallback(
    (id: string) =>
      ({ nativeEvent: { layout } }: LayoutChangeEvent) =>
        setLugares((l) => {
          const antes = l[id];
          const igual = antes && antes.x === layout.x && antes.y === layout.y && antes.width === layout.width && antes.height === layout.height;
          return igual ? l : { ...l, [id]: layout };
        }),
    [],
  );
  return { lugares, mede };
}

type Props = {
  /** Onde está a opção em uso. Sem ele, o sulco some. */
  alvo?: Lugar;
  raio: number;
  /** Quanto dele afundou, de 0 a 1. Sem isso, ele é sempre fundo. */
  fundo?: Quanto;
  cor?: NomeDaCor;
  movimento?: Movimento;
  /** A sombra do sulco sempre fundo. */
  sombra?: 'insetSm' | 'inset';
};

/** A escolha desliza: um sulco só, que vai da opção antiga à nova. Fica antes das opções, na mesma caixa. */
export function Sulco({ alvo, raio, fundo, cor = 'page', movimento = P.sulco, sombra = 'insetSm' }: Props) {
  const { quieto } = useTema();
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const largura = useSharedValue(0);
  const altura = useSharedValue(0);
  const ve = useSharedValue(0);
  const visto = useRef(false);
  useLayoutEffect(() => {
    if (!alvo) {
      visto.current = false;
      ve.set(anima(0, P.rapido, quieto));
      return;
    }
    // Aparecendo agora, ele já nasce no lugar.
    const parado = quieto || !visto.current;
    visto.current = true;
    x.set(anima(alvo.x, movimento, parado));
    y.set(anima(alvo.y, movimento, parado));
    largura.set(anima(alvo.width, movimento, parado));
    altura.set(anima(alvo.height, movimento, parado));
    ve.set(anima(1, P.rapido, quieto));
  }, [alvo, altura, largura, movimento, quieto, ve, x, y]);
  const corre = useAnimatedStyle(() => ({ opacity: ve.get(), width: largura.get(), height: altura.get(), transform: [{ translateX: x.get() }, { translateY: y.get() }] }));
  return (
    <Animated.View pointerEvents="none" style={[estilos.sulco, corre]}>
      <Relevo sombra={fundo ? 'raisedSm' : sombra} outra={fundo ? 'insetSm' : undefined} quanto={fundo} fundo={cor} raio={raio} style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

const estilos = StyleSheet.create({ sulco: { position: 'absolute', top: 0, left: 0 } });
