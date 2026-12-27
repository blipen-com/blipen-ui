import { useEffect, useId } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedProps, useFrameCallback, useSharedValue } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { avanca, caminho, tracoParado, vai, type Destino, type Opcoes } from '../base/traco';

const PathAnimado = Animated.createAnimatedComponent(Path);
const RITMO = [1, 1, 1];
/** O degradê é forte nas duas pontas e fraco no meio. */
const PARADAS = Array.from({ length: 13 }, (_, i) => {
  const x = i / 12;
  return { x, forca: 1 - (1 - pecas.traco.fraco) * (1 - (2 * x - 1) ** 2) };
});

type Props = Partial<Opcoes> & { destino: Destino; size: number; raio: number; grosso: number; tinta?: NomeDaCor };

/** O arco do mostrador, do botão de seguir e do giro. Laranja, fora um giro em botão que apaga. */
export function Anel({ destino, size, raio, grosso, chapado = false, prende = false, ritmo = RITMO, tinta = 'primary' }: Props) {
  const { cor, quieto } = useTema();
  const luz = useId();
  const centro = size / 2;
  const pedido = useSharedValue<Destino>(destino);
  const estado = useSharedValue(tracoParado());
  const ini = useSharedValue(0);
  const comp = useSharedValue(0);
  const brilho = useSharedValue(0);

  const quadro = useFrameCallback(({ timeSincePreviousFrame }) => {
    const e = estado.value;
    const opcoes = { chapado, prende, ritmo };
    vai(e, pedido.value, opcoes, quieto);
    avanca(e, Math.min(0.1, (timeSincePreviousFrame ?? 0) / 1000), opcoes, quieto);
    ini.value = e.ini;
    comp.value = e.comp;
    brilho.value = e.brilho;
  }, false);

  useEffect(() => {
    pedido.set(destino);
    // Movimento reduzido ligado no meio do caminho: o arco volta ao alto, sem parar onde estava.
    if (quieto) estado.set(tracoParado());
    quadro.setActive(true);
    const anda = !quieto && (destino === 'repouso' || destino === 'espera');
    if (anda) return;
    // Fechou ou se recolheu: depois do último movimento, para de pedir quadros.
    const id = setTimeout(() => quadro.setActive(false), 1500);
    return () => clearTimeout(id);
  }, [destino, estado, pedido, quadro, quieto]);

  const arco = useAnimatedProps(() => ({ d: caminho(ini.value, comp.value, centro, raio) }));
  // O traço liso por cima do degradê: juntos dão a mesma opacidade do original em cada ponto.
  const liso = useAnimatedProps(() => ({ d: caminho(ini.value, comp.value, centro, raio), opacity: 1 - brilho.value }));
  const d = raio * Math.SQRT1_2;
  const risco = { fill: 'none', strokeWidth: grosso, strokeLinecap: 'round' } as const;

  return (
    <Svg width={size} height={size} style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
      {chapado ? null : (
        <>
          <Defs>
            <LinearGradient id={luz} gradientUnits="userSpaceOnUse" x1={centro - d} y1={centro + d} x2={centro + d} y2={centro - d}>
              {PARADAS.map(({ x, forca }) => (
                <Stop key={x} offset={x} stopColor={cor[tinta]} stopOpacity={forca} />
              ))}
            </LinearGradient>
          </Defs>
          <PathAnimado {...risco} stroke={`url(#${luz})`} animatedProps={arco} />
        </>
      )}
      <PathAnimado {...risco} stroke={cor[tinta]} animatedProps={liso} />
    </Svg>
  );
}
