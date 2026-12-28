import { interpolateColor, useAnimatedStyle } from 'react-native-reanimated';

import { useTema } from '../base/tema';
import { tokens, type NomeDaCor } from '../base/tokens';
import type { Quanto } from './Relevo';

type Par = readonly [string, string];
/** Uma cor nos dois temas: escuro e claro. */
export const nosTemas = (nome: NomeDaCor): Par => [tokens.cor.dark[nome], tokens.cor.light[nome]];

/** A cor no caminho entre duas, com o tema também no caminho entre os dois. */
export const entre = (de: Par, para: Par, quanto: number, claro: number): string => {
  'worklet';
  return interpolateColor(quanto, [0, 1], [interpolateColor(claro, [0, 1], [de[0], de[1]]), interpolateColor(claro, [0, 1], [para[0], para[1]])]) as string;
};

/** Uma cor que passa para outra: `quanto` vai de 0 a 1. */
export function useCorEntre(de: NomeDaCor, para: NomeDaCor, quanto: Quanto, propriedade: 'color' | 'backgroundColor') {
  const { claro } = useTema();
  const [a, b] = [nosTemas(de), nosTemas(para)];
  return useAnimatedStyle(() => ({ [propriedade]: entre(a, b, quanto.get(), claro.get()) }));
}
