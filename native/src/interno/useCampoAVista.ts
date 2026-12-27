import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { Keyboard, Platform, TextInput, useWindowDimensions, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { gavetasAbertas } from './Gaveta';

/** Entre o campo e o teclado. */
const FOLGA = tokens.espaco.cardPadding;
/** Até quanto a tela segue um campo que cresce. */
const SEGUE = pecas.TextArea.linhas.minimo * pecas.TextArea.linha;

/**
 * Em uma tela que rola: a altura do teclado, para o conteúdo terminar acima dele, e o campo em que se escreve sempre à vista,
 * também quando ele cresce ou quando o foco muda com o teclado já aberto. Com um aviso, ele aparece junto. Em um texto maior que o
 * espaço que sobra, quem escreve no começo continua no começo.
 *
 * Na `ScrollView`: `onScroll` chama `rolou`, `onFocus` chama `focou`, `onContentSizeChange` chama `mudou`, e o fim do conteúdo
 * ganha `altura`. `liga` fica `false` na tela sem campos.
 */
export function useCampoAVista(rolagem: RefObject<ScrollViewInstance | null>, liga = true) {
  const { quieto } = useTema();
  const { height } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const [altura, setAltura] = useState(0);
  const y = useRef(0);
  const mostra = useCallback(
    (cresceu = false) => {
      const teclado = Keyboard.metrics();
      const campo = TextInput.State.currentlyFocusedInput();
      if (!liga || !teclado || !campo || !Keyboard.isVisible()) return;
      campo.measureInWindow((_x, cima, _largura, alto) => {
        const rola = (fim: number, sempre: boolean) => {
          const falta = fim + FOLGA - teclado.screenY;
          if (falta <= 0 || (!sempre && alto > teclado.screenY && falta > SEGUE)) return;
          rolagem.current?.scrollTo({ y: y.current + falta, animated: !quieto });
        };
        rola(cima + alto, !cresceu);
        gavetasAbertas.forEach(({ current }) =>
          current?.measureInWindow((_gx, topo, _gl, toda) => {
            if (topo <= cima + 1 && topo + toda > cima + alto) rola(topo + toda, true);
          }),
        );
      });
    },
    [liga, quieto, rolagem],
  );
  const esperas = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => esperas.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (!liga) return;
    const escutas =
      Platform.OS === 'ios'
        ? // O iPhone nem sempre avisa que o teclado saiu: com um teclado físico, ele só muda de lugar, para fora da tela.
          [Keyboard.addListener('keyboardWillChangeFrame', (e) => setAltura(Math.max(0, height - e.endCoordinates.screenY))), Keyboard.addListener('keyboardDidShow', () => mostra())]
        : // O Android conta a altura a partir da barra de navegação, e a tela vai até embaixo dela.
          [Keyboard.addListener('keyboardDidShow', (e) => (setAltura(e.endCoordinates.height + bottom), mostra())), Keyboard.addListener('keyboardDidHide', () => setAltura(0))];
    return () => escutas.forEach((e) => e.remove());
  }, [bottom, height, liga, mostra]);
  return {
    altura,
    rolou: (ate: number) => void (y.current = ate),
    /** O teclado já aberto não avisa de novo quando o foco muda. */
    focou: () => {
      if (!liga) return;
      esperas.current.forEach(clearTimeout);
      // Enquanto a tela rola, a conta sai um pouco atrasada: com a gaveta do aviso já aberta, confere de novo.
      esperas.current = [setTimeout(mostra, 50), setTimeout(() => mostra(true), 2 * pecas.Gaveta.abre.duracao)];
    },
    mudou: () => mostra(true),
  };
}
