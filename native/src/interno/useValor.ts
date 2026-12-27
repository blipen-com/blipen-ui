import { useCallback, useState } from 'react';

/** O valor de uma peça: de quem a usa (`value`) ou dela mesma (`defaultValue`), como na versão React. */
export function useValor<V>(deFora: V | undefined, inicial: V | (() => V), avisa?: (valor: V) => void): [V, (valor: V) => void] {
  const [dentro, setDentro] = useState(inicial);
  const muda = useCallback(
    (valor: V) => {
      if (deFora === undefined) setDentro(() => valor);
      avisa?.(valor);
    },
    [avisa, deFora],
  );
  return [deFora === undefined ? dentro : deFora, muda];
}
