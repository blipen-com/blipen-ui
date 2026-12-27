import Svg, { Path } from 'react-native-svg';

import { simbolo } from '../base/icones';
import { useTema } from '../base/tema';

export type BlipenMarkProps = { /** A altura. */ size?: number };

/** O símbolo do Blipen, sempre na cor principal. */
export function BlipenMark({ size = 16 }: BlipenMarkProps) {
  const { cor } = useTema();
  const [, , largura = 1, altura = 1] = simbolo.caixa;
  return (
    <Svg width={(size * largura) / altura} height={size} viewBox={simbolo.caixa.join(' ')} accessible accessibilityRole="image" accessibilityLabel="Blipen">
      {simbolo.formas.map((f) => (
        <Path key={f.d} d={f.d} fill={cor.primary} opacity={f.opacidade ?? 1} />
      ))}
    </Svg>
  );
}
