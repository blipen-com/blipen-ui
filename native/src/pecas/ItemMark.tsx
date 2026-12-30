import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';

import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import type { NomeDaCor } from '../base/tokens';
import { useTema } from '../base/tema';
import { Relevo } from '../interno/Relevo';
import { Texto, TextoParado } from '../interno/Texto';
import { Icon, IconParado } from './Icon';

const P = pecas.ItemMark;

export type ItemMarkProps = {
  /** A inicial do nome, quando não há ícone nem imagem. */
  initial?: string;
  icon?: NomeDoIcone;
  /** O endereço da imagem, ou um `require`. */
  src?: string | ImageSourcePropType;
  /** A imagem some no fundo escuro (`dark`) ou no claro (`light`): nesse tema, ganha uma placa. */
  srcTone?: 'dark' | 'light';
  /** A imagem não abriu. */
  onError?: () => void;
  size?: 'sm' | 'md' | 'lg';
  /** A cor do ícone ou da inicial: `accent` no item escolhido. */
  color?: NomeDaCor;
  /** Em uma lista longa, sem cor animada. */
  parada?: boolean;
};

/** A marca de um item: a imagem, o ícone ou a inicial do nome. Só a grande tem relevo. Decorativa: o nome vem ao lado. */
export function ItemMark({ icon, initial, src, srcTone, onError, size = 'md', color, parada = false }: ItemMarkProps) {
  const [Desenho, Letra] = parada ? [IconParado, TextoParado] : [Icon, Texto];
  const { tema, cor } = useTema();
  const { tamanho, icone, inicial, placa } = P[size];
  return (
    <View style={[estilos.base, { width: tamanho, height: tamanho }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {size === 'lg' ? <Relevo sombra="card" raio={tamanho / 2} style={StyleSheet.absoluteFill} /> : null}
      {src ? (
        <View style={srcTone === tema ? { padding: placa, borderRadius: P.raioNaPlaca + placa, backgroundColor: cor.ink } : null}>
          <Image source={typeof src === 'string' ? { uri: src } : src} onError={onError} resizeMode="contain" style={{ width: icone, height: icone, borderRadius: srcTone ? P.raioNaPlaca : P.raioDaImagem }} />
        </View>
      ) : icon ? (
        <Desenho name={icon} size={icone} color={color} />
      ) : (
        <Letra medidas={{ ...inicial, lineHeight: tamanho }} cor={color} maxFontSizeMultiplier={1}>
          {initial}
        </Letra>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({ base: { alignItems: 'center', justifyContent: 'center' } });
