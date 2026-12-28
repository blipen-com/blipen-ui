import { createContext, use, useState } from 'react';
import { Platform, StyleSheet, Text, useWindowDimensions, type TextProps, type TextStyle } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';

export type Medidas = { readonly fontSize: number; readonly lineHeight: number; readonly fontWeight?: '400' | '500' | '600' | '700'; readonly letterSpacing?: number };

type PropsDoTexto = TextProps & {
  medidas: Medidas;
  cor?: NomeDaCor;
  /** No lugar de `cor`, uma que passa para outra. */
  tinta?: AnimatedStyle<TextStyle>;
};

/** A letra de um texto: Inter, com a medida da biblioteca e o espaço entre as letras acertado. */
function useLetra(medidas: Medidas, teto: number | null | undefined) {
  const { fontSize, lineHeight, fontWeight = '400' } = medidas;
  const { fontScale } = useWindowDimensions();
  // O Android aumenta o espaço entre as letras com a letra do aparelho, mas sem respeitar o teto: o título ficaria apertado.
  const sobra = Platform.OS === 'android' && teto && fontScale > teto ? teto / fontScale : 1;
  const letterSpacing = (medidas.letterSpacing ?? pecas.entreLetras) * sobra;
  return { fontFamily: 'Inter', fontSize, lineHeight, fontWeight, letterSpacing, includeFontPadding: false } as const;
}

/** Daqui para dentro a letra não cresce com a do aparelho: em uma barra de altura fixa, que mostra o nome grande de outro jeito. */
export const LetraFixa = createContext(false);

/** Texto em Inter, com a medida e a cor da biblioteca. Cresce com o tamanho de letra do aparelho. */
export function Texto({ medidas, cor = 'ink', tinta, style, ...resto }: PropsDoTexto) {
  const fixa = use(LetraFixa);
  return <Animated.Text allowFontScaling={!fixa} style={[useLetra(medidas, resto.maxFontSizeMultiplier), useCorAnimada(cor, 'color'), tinta, style]} {...resto} />;
}

/** O mesmo texto em uma lista longa: a cor é a do tema, sem um valor animado para cada linha. */
export function TextoParado({ medidas, cor = 'ink', style, ...resto }: Omit<PropsDoTexto, 'tinta'>) {
  const { cor: cores } = useTema();
  const fixa = use(LetraFixa);
  return <Text allowFontScaling={!fixa} style={[useLetra(medidas, resto.maxFontSizeMultiplier), { color: cores[cor] }, style as TextProps['style']]} {...resto} />;
}

/** Quanto a letra mais larga da Inter ocupa, em média, em uma palavra só. A folga evita partir no limite exato. */
export const LARGURA_DA_PALAVRA = 0.62;
export const palavraMaisLonga = (texto: string): string => texto.split(/\s+/).reduce((a, b) => (b.length > a.length ? b : a), '');

/**
 * O teto da letra para a palavra mais longa caber inteira na largura. Com a letra comum nada muda. E-mail e endereço não
 * contam: eles quebram em qualquer ponto.
 */
export function tetoDaLetra(texto: string, largura: number, { fontSize }: Pick<Medidas, 'fontSize'>, fontScale: number): number | undefined {
  if (fontScale <= 1 || largura <= 0) return undefined;
  const palavra = palavraMaisLonga(texto);
  if (!palavra || /[@./]/.test(palavra)) return undefined;
  const cabe = cresceAte(largura, fontSize, palavra.length * LARGURA_DA_PALAVRA);
  return cabe >= fontScale ? undefined : Math.max(1, cabe);
}

/**
 * Quantas vezes a letra de um texto de uma linha só pode crescer sem passar da largura que tem.
 * `letras` é a largura dele em relação ao tamanho da letra. Menos de 1: nem no tamanho normal cabe.
 */
export const cresceAte = (largura: number, fontSize: number, letras: number) => largura / (fontSize * letras);

/**
 * Texto com linhas de tamanho parecido, o `text-wrap: balance` da biblioteca. O Android já faz isso. O iPhone não:
 * lá, depois da primeira medida, a largura diminui até onde o texto ainda cabe no mesmo número de linhas.
 */
export function TextoEquilibrado({ children, ...props }: Omit<PropsDoTexto, 'children' | 'onTextLayout'> & { children: string }) {
  const { width, fontScale } = useWindowDimensions();
  if (Platform.OS !== 'ios') return <Texto textBreakStrategy="balanced" {...props}>{children}</Texto>;
  // Outro texto, outra largura ou outro tamanho de letra: mede de novo.
  return <Equilibrado key={`${children}|${width}|${fontScale}`} {...props}>{children}</Equilibrado>;
}

function Equilibrado({ style, ...props }: PropsDoTexto) {
  const lado = StyleSheet.flatten(style as TextProps['style'])?.textAlign === 'center' ? 'center' : 'flex-start';
  const [medida, setMedida] = useState<{ linhas: number; largura?: number }>();
  return (
    <Texto
      {...props}
      style={[style, medida?.largura !== undefined && { maxWidth: medida.largura, alignSelf: lado }]}
      onTextLayout={({ nativeEvent: { lines } }) => {
        if (!medida) setMedida({ linhas: lines.length, largura: larguraEquilibrada(lines) });
        // A conta é aproximada. Se passou a ocupar mais uma linha, vale a quebra comum.
        else if (medida.largura !== undefined && lines.length > medida.linhas) setMedida({ linhas: medida.linhas });
      }}
    />
  );
}

/** A menor largura em que as palavras cabem no mesmo número de linhas, ou `undefined` se não há o que equilibrar. */
export function larguraEquilibrada(linhas: readonly { text: string; width: number }[]): number | undefined {
  if (linhas.length < 2) return undefined;
  // O sistema mede linhas, não palavras: a largura de cada uma sai da letra média da linha.
  const palavras = linhas.flatMap(({ text, width }) => {
    const limpa = text.trim();
    const letra = width / Math.max(1, limpa.length);
    return limpa.split(/\s+/).map((p) => ({ largura: p.length * letra, espaco: letra }));
  });
  const maior = Math.max(...linhas.map((l) => l.width));
  // Uma folga para o erro da conta.
  const comFolga = Math.ceil(menorLargura(palavras, linhas.length, maior) * 1.04);
  return comFolga < maior ? comFolga : undefined;
}

/** A menor largura, até `maior`, em que as palavras cabem em `linhas` linhas. */
export function menorLargura(palavras: readonly { largura: number; espaco: number }[], linhas: number, maior: number): number {
  let largura = Math.max(...palavras.map((p) => p.largura));
  while (largura < maior && contaLinhas(palavras, largura) > linhas) largura += 1;
  return largura;
}

/** Em quantas linhas as palavras cabem. */
export function contaLinhas(palavras: readonly { largura: number; espaco: number }[], largura: number): number {
  let usadas = 1;
  let atual = 0;
  for (const p of palavras) {
    const com = atual === 0 ? p.largura : atual + p.espaco + p.largura;
    if (com <= largura) atual = com;
    else {
      usadas += 1;
      atual = p.largura;
    }
  }
  return usadas;
}
