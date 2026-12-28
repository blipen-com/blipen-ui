import { createContext, use, useEffect, useRef } from 'react';
import { BackHandler } from 'react-native';

type Ouve = () => void;
/** Quem quer saber de cada toque na tela. A `CamadaDeCima` avisa antes de o toque chegar à peça. */
export type Toques = Set<Ouve>;
export const ToquesContexto = createContext<Toques | null>(null);

/**
 * Fecha com um toque em qualquer outro lugar da tela ou com o voltar do Android. O que se tocou lá fora também funciona.
 * Ponha o que ela devolve na caixa da peça: é como ela sabe que o toque foi dentro.
 */
export function useFora(aberto: boolean, fecha: () => void) {
  const toques = use(ToquesContexto);
  const chama = useRef(fecha);
  useEffect(() => {
    chama.current = fecha;
  });
  const dentro = useRef(false);
  useEffect(() => {
    if (!aberto) return;
    let espera: ReturnType<typeof setTimeout> | undefined;
    const ouve = () => {
      dentro.current = false;
      clearTimeout(espera);
      espera = setTimeout(() => {
        if (!dentro.current) chama.current();
      }, 0);
    };
    toques?.add(ouve);
    const volta = BackHandler.addEventListener('hardwareBackPress', () => {
      chama.current();
      return true;
    });
    return () => {
      clearTimeout(espera);
      toques?.delete(ouve);
      volta.remove();
    };
  }, [aberto, toques]);
  return {
    onTouchStartCapture: () => {
      dentro.current = true;
    },
  };
}
