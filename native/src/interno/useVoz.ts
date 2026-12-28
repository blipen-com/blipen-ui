import { useCallback, useEffect, useRef, useState } from 'react';
import { useDerivedValue, useFrameCallback, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { avancaVoz, nivelDe, vozParada, vozQuieta, type EstadoDaVoz, type Voz } from './contasDaVoz';

const T = pecas.VoiceDial.toque;
type Nivel = number | (() => number) | undefined;

/**
 * O desenho da voz, um quadro por vez enquanto há voz ou um toque a responder. Cada estado entra e sai aos poucos; parada, a peça
 * não gasta nada. `desenha` é um worklet, sempre o mesmo.
 */
export function useVoz<D>(estado: EstadoDaVoz, level: Nivel, desenha: (e: Voz) => D) {
  const { quieto } = useTema();
  const [inicial] = useState(() => desenha(vozParada()));
  const desenho = useSharedValue<D>(inicial);
  const voz = useSharedValue<Voz | null>(null);
  const pedido = useSharedValue<EstadoDaVoz>('idle');
  const nivel = useSharedValue(-1);
  const tocou = useSharedValue(false);
  const vez = useSharedValue(0);

  const laco = useRef<ReturnType<typeof useFrameCallback>>(null);
  const ultimaVez = useRef(0);
  const para = useCallback((qual: number) => {
    // Um estado novo pode ter começado enquanto este aviso vinha.
    if (qual === ultimaVez.current) laco.current?.setActive(false);
  }, []);
  const cadaQuadro = useCallback(
    ({ timeSincePreviousFrame }: { timeSincePreviousFrame: number | null }) => {
      'worklet';
      const e = voz.get() ?? vozParada();
      if (!voz.get()) voz.set(e);
      const vive = avancaVoz(e, pedido.get(), nivel.get(), (timeSincePreviousFrame ?? 0) / 1000, tocou.get());
      if (tocou.get()) tocou.set(false);
      desenho.set(desenha(e));
      if (!vive) scheduleOnRN(para, vez.get());
    },
    [desenha, desenho, nivel, para, pedido, tocou, vez, voz],
  );
  const anda = useFrameCallback(cadaQuadro, false);
  useEffect(() => {
    laco.current = anda;
  }, [anda]);
  const liga = useCallback(() => {
    ultimaVez.current += 1;
    vez.set(ultimaVez.current);
    laco.current?.setActive(true);
  }, [vez]);

  const primeira = useRef(true);
  useEffect(() => {
    const parada = primeira.current && estado === 'idle';
    primeira.current = false;
    pedido.set(estado);
    if (parada) return;
    if (!quieto) return liga();
    const e = vozQuieta(estado);
    laco.current?.setActive(false);
    voz.set(e);
    desenho.set(desenha(e));
  }, [desenha, desenho, estado, liga, pedido, quieto, voz]);

  // O volume vem do app. Uma função é lida a cada quadro, sem refazer a tela.
  const le = useRef(level);
  useEffect(() => {
    le.current = level;
    if (typeof level !== 'function') nivel.set(nivelDe(level));
  }, [level, nivel]);
  const porQuadro = typeof level === 'function' && estado !== 'idle' && !quieto;
  useEffect(() => {
    if (!porQuadro) return;
    let quadro = 0;
    const olha = () => {
      if (typeof le.current === 'function') nivel.set(nivelDe(le.current()));
      quadro = requestAnimationFrame(olha);
    };
    olha();
    return () => cancelAnimationFrame(quadro);
  }, [nivel, porQuadro]);

  const toca = () => {
    if (quieto) return;
    tocou.set(true);
    liga();
  };
  return { desenho, toca };
}

/** O botão afunda e volta a cada toque, mesmo rápido: só com o tempo do dedo, quase não se veria. Vai de 0 a 1 e volta a 0. */
export function useAfunda() {
  const { quieto } = useTema();
  const corre = useSharedValue(1);
  const fundo = useDerivedValue(() => {
    const x = corre.get();
    return x < T.quando ? x / T.quando : (1 - x) / (1 - T.quando);
  });
  const afunda = () => {
    if (quieto) return;
    corre.set(0);
    corre.set(anima(1, T, false));
  };
  return { fundo, afunda };
}
