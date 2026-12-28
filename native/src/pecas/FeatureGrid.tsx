import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { pecas } from '../base/pecas';
import { emLinhas } from '../interno/contasDoIncluido';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';

const P = pecas.FeatureGrid;

export type FeatureGridItem = {
  id?: string | number;
  label: string;
  icon?: Desenhavel;
  /** Um dos principais: vai em cima, no azulejo grande. */
  main?: boolean;
};
export type FeatureGridProps = {
  items: readonly FeatureGridItem[];
  /** O nome da lista para o leitor de tela: "O que está incluído". */
  label?: string;
  style?: StyleProp<ViewStyle>;
};

/** Os itens de um plano, de um produto ou de um serviço: os principais em azulejos grandes, o resto em pílulas. Só mostra. */
export function FeatureGrid({ items, label, style }: FeatureGridProps) {
  const { width, fontScale } = useWindowDimensions();
  const [largura, setLargura] = useState(width);
  // Onde três não cabem, cada um ocupa a linha. Com a letra grande, isso chega antes.
  const estreito = largura / Math.max(1, fontScale) <= P.estreito;
  const linhas = (grande: boolean) => {
    const lista = items.filter((x) => !!x.main === grande);
    return (estreito ? lista.map((x) => [x]) : emLinhas(lista, grande ? 3 : 2)).map((linha) => (
      <View key={linha[0]!.id ?? linha[0]!.label} style={estilos.linha}>
        {linha.map((x) => (
          <Item key={x.id ?? x.label} item={x} grande={grande} deitado={estreito} />
        ))}
      </View>
    ));
  };
  return (
    <View accessibilityRole="list" accessibilityLabel={label} onLayout={(e) => setLargura(e.nativeEvent.layout.width)} style={[estilos.base, style]}>
      {linhas(true)}
      {linhas(false)}
    </View>
  );
}

function Item({ item: { icon, label }, grande, deitado }: { item: FeatureGridItem; grande: boolean; deitado: boolean }) {
  const { icone } = grande ? P.grande : P.miudo;
  const deLado = !grande || deitado;
  return (
    <View accessible accessibilityRole="text" accessibilityLabel={label} style={estilos.item}>
      <Relevo sombra="insetSm" raio={grande ? P.grande.raio : P.miudo.raio} style={[estilos.cheio, deLado ? estilos.deLado : estilos.emPe, grande ? (deitado ? estilos.deitado : estilos.grande) : estilos.miudo]}>
        <Desenho nome={icon} size={icone} color={grande ? 'ink' : 'muted'} />
        <Texto medidas={{ ...P.miudo, fontWeight: grande ? P.grande.fontWeight : P.miudo.fontWeight }} android_hyphenationFrequency="full" style={deLado ? estilos.texto : estilos.noMeio}>
          {label}
        </Texto>
      </Relevo>
    </View>
  );
}

const dentro = ({ altura, cima, lados }: { altura: number; cima: number; lados: number }) => ({ minHeight: altura, paddingVertical: cima, paddingHorizontal: lados });
const estilos = StyleSheet.create({
  base: { gap: P.vao },
  linha: { flexDirection: 'row', gap: P.vao },
  // Na mesma linha, todos têm a mesma largura e a altura do maior.
  item: { flex: 1 },
  cheio: { flexGrow: 1, gap: P.miudo.vao },
  deLado: { flexDirection: 'row', alignItems: 'center' },
  emPe: { alignItems: 'center', justifyContent: 'center' },
  miudo: dentro(P.miudo),
  grande: dentro(P.grande),
  deitado: dentro(P.deitado),
  texto: { flex: 1 },
  noMeio: { textAlign: 'center' },
});
