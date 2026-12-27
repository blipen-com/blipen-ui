import { useImperativeHandle, useRef, type ReactNode, type Ref } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { pecas } from '../base/pecas';
import { useCorAnimada } from '../base/tema';
import { tokens } from '../base/tokens';
import { IconButton } from '../pecas/IconButton';
import { Texto } from './Texto';
import { TituloDoTopo, Topo, useTopo } from './Topo';
import { useCampoAVista } from './useCampoAVista';

const P = pecas.Topo;

export type TelaProps = {
  /** A lista que rola: para voltar ao começo quando a tela sai da frente, por exemplo. */
  ref?: Ref<ScrollViewInstance>;
  titulo: string;
  /** Uma linha pequena acima do título. Só com `voltar`: o título grande não tem essa linha. */
  legenda?: string;
  /** O botão de voltar. Sem ele, é uma primeira tela, e o título é grande. `nome` é o que o leitor de tela diz. */
  voltar?: { nome: string; onClick: () => void };
  /** Entre os blocos. */
  vao: number;
  /** Entre o topo e o primeiro bloco. */
  respiro?: number;
  /** O título só aparece no topo depois de rolar isto: até lá, ele está no corpo. */
  passa?: number;
  /** Os botões do fim do topo, e a largura deles. */
  acoes?: ReactNode;
  larguraDasAcoes?: number;
  /** A `TabBar`, por cima da tela. */
  barra?: ReactNode;
  /** A tela tem campos: aquele em que se escreve fica à vista com o teclado aberto. */
  escreve?: boolean;
  children: ReactNode;
};

/** Uma tela que rola, com o topo do celular por cima dela e, se houver, a barra de abas. */
export function Tela({ ref, titulo, legenda: pedida, voltar, vao, respiro = 0, passa, acoes, larguraDasAcoes = 0, barra, escreve = false, children }: TelaProps) {
  const margens = useSafeAreaInsets();
  const maior = useWindowDimensions().fontScale > 1;
  const grande = !voltar;
  const legenda = grande ? undefined : pedida;
  const topo = useTopo({ comum: grande ? P.corpo.grande : P.corpo.cima, passa });
  const { preso } = topo;
  const aVista = passa === undefined || topo.passou;
  const rolagem = useRef<ScrollViewInstance>(null);
  useImperativeHandle(ref, () => rolagem.current!, []);
  const teclado = useCampoAVista(rolagem, escreve);

  const baixo = maior ? P.letra.baixo : grande ? P.grande.baixo : 0;
  const medidas = preso
    ? { paddingTop: margens.top + P.preso.cima, paddingBottom: grande ? P.preso.grande.baixo : P.preso.baixo, minHeight: grande ? 0 : margens.top + P.preso.altura }
    : { paddingTop: margens.top + (grande ? P.grande.cima : 0), paddingBottom: baixo, minHeight: grande ? 0 : margens.top + P.altura };
  const fim = teclado.altura > 0 ? teclado.altura + P.corpo.baixo : (barra ? P.corpo.comBarra : P.corpo.baixo) + margens.bottom;

  return (
    <Animated.View style={[estilos.tela, useCorAnimada('page', 'backgroundColor')]}>
      <ScrollView
        ref={rolagem}
        onScroll={(e) => {
          topo.rola(e);
          teclado.rolou(e.nativeEvent.contentOffset.y);
        }}
        onFocus={teclado.focou}
        onContentSizeChange={teclado.mudou}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[estilos.corpo, { gap: vao, paddingTop: topo.comeca + respiro, paddingBottom: fim }]}
      >
        {children}
      </ScrollView>
      <Topo topo={topo}>
        <View style={[estilos.linha, medidas]} pointerEvents="box-none">
          {voltar ? <IconButton icon="back" label={voltar.nome} onClick={voltar.onClick} /> : null}
          <View style={[estilos.titulo, preso && grande && { paddingStart: P.preso.grande.recuo }]} accessible accessibilityRole="header" accessibilityLabel={legenda ? `${titulo}, ${legenda}` : titulo}>
            {aVista && legenda ? (
              <Texto medidas={tokens.texto.caption} cor="muted" numberOfLines={1}>
                {legenda}
              </Texto>
            ) : null}
            {aVista ? (
              <TituloDoTopo preso={preso} grande={grande} fora={2 * P.lados + (voltar ? tokens.medida.touchTarget + P.vao : 0) + (acoes ? larguraDasAcoes + P.vao : 0)}>
                {titulo}
              </TituloDoTopo>
            ) : null}
          </View>
          {acoes}
        </View>
      </Topo>
      {barra}
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  corpo: { flexGrow: 1, paddingHorizontal: P.corpo.lados },
  linha: { flexDirection: 'row', alignItems: 'center', gap: P.vao, paddingHorizontal: P.lados },
  titulo: { flex: 1, minWidth: 0 },
});
