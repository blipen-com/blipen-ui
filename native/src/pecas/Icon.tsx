import Animated, { interpolateColor, useAnimatedProps } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { desvio, icones, TRACO_DO_ICONE, type Forma, type NomeDoIcone } from '../base/icones';
import { useTema } from '../base/tema';
import { tokens, type NomeDaCor } from '../base/tokens';

const PathAnimado = Animated.createAnimatedComponent(Path);

export type IconProps = {
  name: NomeDoIcone;
  size?: number;
  /** No lugar da cor herdada do texto, que não existe no React Native. */
  color?: NomeDaCor;
  strokeWidth?: number;
  /** Pinta por dentro também: o coração de quem curtiu, o telefone de atender. */
  filled?: boolean;
};

/** Os desenhos que só uma peça usa por dentro. */
const DE_DENTRO = /^(campo-.*|area-.*|arquivo-.*|sem-nome|aviso)$/;
/** Os nomes que `Icon` aceita, os mesmos da versão React. */
export const iconNames = (Object.keys(icones) as NomeDoIcone[]).filter((nome) => !DE_DENTRO.test(nome));

function Risco({ forma, cor, traco, enche }: { forma: Forma; cor: NomeDaCor; traco: number; enche: boolean }) {
  const { claro } = useTema();
  const de = tokens.cor.dark[cor];
  const para = tokens.cor.light[cor];
  const cheio = enche || forma.cheio === true;
  const riscado = !forma.cheio || forma.risco === true;
  const pintura = useAnimatedProps<{ fill?: string; stroke?: string }>(() => {
    const tinta = interpolateColor(claro.get(), [0, 1], [de, para]);
    return { ...(cheio && { fill: tinta }), ...(riscado && { stroke: tinta }) };
  });
  return <PathAnimado d={forma.d} opacity={forma.opacidade} fill="none" strokeWidth={riscado ? traco : 0} strokeLinecap="round" strokeLinejoin="round" animatedProps={pintura} />;
}

/** Ícone de linha do conjunto do Blipen, pelo nome. Decorativo: o rótulo ao lado diz o que é. */
export function Icon({ name, size = 16, color = 'ink', strokeWidth = TRACO_DO_ICONE, filled = false }: IconProps) {
  const [x, y] = desvio[name] ?? [0, 0];
  return (
    <Svg width={size} height={size} viewBox={`${x} ${y} 24 24`} accessible={false} pointerEvents="none">
      {icones[name].map((forma) => (
        <Risco key={forma.d} forma={forma} cor={color} traco={strokeWidth} enche={filled} />
      ))}
    </Svg>
  );
}

/** O mesmo ícone em uma lista longa: a cor é a do tema, sem um valor animado para cada linha. */
export function IconParado({ color = 'ink', ...resto }: Omit<IconProps, 'filled'>) {
  const { cor } = useTema();
  return <IconPintado {...resto} tinta={cor[color]} />;
}

/** Para a peça que tem uma cor só dela. */
export function IconPintado({ name, size = 16, tinta, strokeWidth = TRACO_DO_ICONE }: Omit<IconProps, 'color' | 'filled'> & { tinta: string }) {
  const [x, y] = desvio[name] ?? [0, 0];
  return (
    <Svg width={size} height={size} viewBox={`${x} ${y} 24 24`} accessible={false} pointerEvents="none">
      {icones[name].map((forma) => {
        const riscado = !forma.cheio || forma.risco;
        return <Path key={forma.d} d={forma.d} opacity={forma.opacidade} fill={forma.cheio ? tinta : 'none'} stroke={riscado ? tinta : undefined} strokeWidth={riscado ? strokeWidth : 0} strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </Svg>
  );
}
