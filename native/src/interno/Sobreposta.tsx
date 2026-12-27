import { createContext, use, useCallback, useState, type PropsWithChildren, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

type Mostra = (peca: ReactNode) => void;
const Contexto = createContext<Mostra | null>(null);

/** A camada de cima, onde uma peça aberta não é cortada pelo que está em volta. Uma por vez. */
export function CamadaDeCima({ children }: PropsWithChildren) {
  const [peca, setPeca] = useState<ReactNode>(null);
  const mostra = useCallback<Mostra>((nova) => setPeca(nova), []);
  return (
    <Contexto value={mostra}>
      <View style={estilos.tela} accessibilityElementsHidden={peca !== null} importantForAccessibility={peca ? 'no-hide-descendants' : 'auto'}>
        {children}
      </View>
      {peca ? (
        <View style={StyleSheet.absoluteFill} accessibilityViewIsModal>
          {peca}
        </View>
      ) : null}
    </Contexto>
  );
}

const estilos = StyleSheet.create({ tela: { flex: 1 } });

export function useCamadaDeCima(): Mostra {
  const mostra = use(Contexto);
  if (!mostra) throw new Error('useCamadaDeCima fora da CamadaDeCima');
  return mostra;
}
