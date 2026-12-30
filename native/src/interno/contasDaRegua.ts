// As contas da régua de rolagem, sem tela: onde a lista está, quem a move e em que risco isso cai.
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

export const prende = (n: number) => Math.min(1, Math.max(0, n));
export const quantosRiscos = (alto: number, passo: number) => (alto > 0 ? Math.floor(alto / passo) + 1 : 0);
export const riscoEm = (parte: number, quantos: number) => Math.round(prende(parte) * Math.max(0, quantos - 1));
/** O ponto da lista na altura `y` da régua. O dedo pega um pouco além das pontas. */
export const parteEm = (y: number, alto: number, folga: number) => (alto > 0 ? prende((y - folga) / alto) : 0);

type Rolou = NativeSyntheticEvent<NativeScrollEvent>;
/** O que a régua precisa ouvir da lista. */
export type OuvidosDaLista = {
  onScroll: (e: Rolou) => void;
  onLayout: (e: LayoutChangeEvent) => void;
  onContentSizeChange: (largura: number, altura: number) => void;
  onScrollBeginDrag: () => void;
  onScrollEndDrag: () => void;
  onMomentumScrollBegin: () => void;
  onMomentumScrollEnd: () => void;
};
export type OndeEsta = {
  /** De 0 a 1. */
  parte: number;
  /** Tem o bastante para rolar. */
  longa: boolean;
  /** Quem move a lista é o dedo, ou o embalo que ele deixou. */
  naMao: boolean;
};

/** Depois de soltar, quanto o embalo pode demorar para começar. */
const EMBALA = 120;

/** Liga uma lista a uma régua. Vive fora do desenho: rolar não refaz a tela do app. */
export function ligaRegua(telas: number) {
  let conteudo = 0;
  let janela = 0;
  let y = 0;
  let naMao = false;
  let solta: ReturnType<typeof setTimeout> | undefined;
  const escutas = new Set<(onde: OndeEsta) => void>();
  const sobra = () => Math.max(0, conteudo - janela);
  const onde = (): OndeEsta => ({ parte: sobra() > 0 ? prende(y / sobra()) : 0, longa: janela > 0 && conteudo >= telas * janela, naMao });
  const avisa = () => {
    const agora = onde();
    escutas.forEach((escuta) => escuta(agora));
  };
  const list: OuvidosDaLista = {
    onScroll: ({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }) => {
      y = contentOffset.y;
      conteudo = contentSize.height;
      janela = layoutMeasurement.height;
      avisa();
    },
    onLayout: ({ nativeEvent: { layout } }) => {
      janela = layout.height;
      avisa();
    },
    onContentSizeChange: (_largura, altura) => {
      conteudo = altura;
      avisa();
    },
    onScrollBeginDrag: () => {
      clearTimeout(solta);
      naMao = true;
    },
    onScrollEndDrag: () => {
      clearTimeout(solta);
      solta = setTimeout(() => (naMao = false), EMBALA);
    },
    onMomentumScrollBegin: () => clearTimeout(solta),
    onMomentumScrollEnd: () => {
      clearTimeout(solta);
      naMao = false;
    },
  };
  return {
    list,
    onde,
    /** A posição da lista, em pontos, para uma parte dela. */
    ate: (parte: number) => prende(parte) * sobra(),
    /** A régua pegou a lista: o que ela rolar daqui em diante não é o dedo na lista. */
    pegou: () => {
      clearTimeout(solta);
      naMao = false;
    },
    ouve: (escuta: (onde: OndeEsta) => void) => {
      escutas.add(escuta);
      return () => void escutas.delete(escuta);
    },
  };
}
export type LigacaoDaRegua = ReturnType<typeof ligaRegua>;
