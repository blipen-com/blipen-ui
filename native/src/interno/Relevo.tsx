import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, type AnimatedStyle, type DerivedValue, type SharedValue } from 'react-native-reanimated';

import { useCorAnimada, useSombrasDaBase, useTema } from '../base/tema';
import { tokens, type NomeDaCor, type NomeDaSombra, type Tema } from '../base/tokens';

/** Uma sombra dos tokens ou, nas peças que têm a sua, uma por tema. */
export type Sombra = NomeDaSombra | Readonly<Record<Tema, string>>;

/** O canto da peça: um número ou, na que tem um diferente, os quatro. */
export type Raio = number | Pick<ViewStyle, 'borderRadius' | 'borderBottomStartRadius' | 'borderBottomEndRadius'>;
export type Quanto = SharedValue<number> | DerivedValue<number>;
const cantos = (raio: Raio) => (typeof raio === 'number' ? { borderRadius: raio } : raio);

type Props = {
  /** Sem ela, a peça fica plana, da cor do fundo. */
  sombra?: Sombra;
  /** Sombra do estado oposto (apertado, com foco) e quanto dele aparece, de 0 a 1. */
  outra?: Sombra;
  quanto?: Quanto;
  fundo?: NomeDaCor;
  /** No lugar de `fundo`, para a peça que tem uma cor só dela. */
  pinta?: AnimatedStyle<ViewStyle>;
  raio: Raio;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

const TEMAS: Tema[] = ['dark', 'light'];

/** Fora ou dentro: as de fora ficam atrás do fundo da peça; as de dentro, na frente. */
function partes(sombra: string) {
  const lista = sombra.split(/,(?![^(]*\))/).map((s) => s.trim());
  return {
    fora: lista.filter((s) => !s.startsWith('inset')).join(', '),
    dentro: lista.filter((s) => s.startsWith('inset')).join(', '),
  };
}

function Camada({ sombra, tema, raio, quanto, avesso }: { sombra: string; tema: Tema; raio: Raio; quanto?: Quanto; avesso: boolean }) {
  const { claro } = useTema();
  const style = useAnimatedStyle(() => {
    const doTema = tema === 'light' ? claro.get() : 1 - claro.get();
    const doEstado = quanto ? (avesso ? quanto.get() : 1 - quanto.get()) : 1;
    return { opacity: doTema * doEstado };
  });
  if (!sombra) return null;
  return <Animated.View style={[StyleSheet.absoluteFill, cantos(raio), { boxShadow: sombra }, style]} />;
}

/**
 * A base do visual Relevo: uma peça da cor do fundo, separada só pela sombra. As sombras dos dois
 * temas e dos dois estados ficam montadas, e o que anima é a opacidade: o React Native não anima
 * `boxShadow` no lado nativo.
 */
export function Relevo({ sombra, outra, quanto, fundo = 'page', pinta, raio, style, children }: Props) {
  const cor = useCorAnimada(fundo, 'backgroundColor');
  const daBase = useSombrasDaBase();
  const valorDa = (qual: Sombra, tema: Tema) => (typeof qual === 'string' ? (daBase[qual]?.[tema] ?? tokens.sombra[tema][qual]) : qual[tema]);
  const camadas = (lado: 'fora' | 'dentro') =>
    TEMAS.flatMap((tema) => [
      <Camada key={tema} tema={tema} raio={raio} quanto={outra ? quanto : undefined} avesso={false} sombra={sombra ? partes(valorDa(sombra, tema))[lado] : ''} />,
      outra ? <Camada key={`${tema}-outra`} tema={tema} raio={raio} quanto={quanto} avesso sombra={partes(valorDa(outra, tema))[lado]} /> : null,
    ]);
  return (
    <View style={style}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {camadas('fora')}
        <Animated.View style={[StyleSheet.absoluteFill, cantos(raio), pinta ?? cor]} />
        {camadas('dentro')}
      </View>
      {children}
    </View>
  );
}
