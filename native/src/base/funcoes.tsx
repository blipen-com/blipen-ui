import { createContext, use, type PropsWithChildren } from 'react';

/** O que as peças pedem ao app. Tudo é opcional. */
export type FuncoesDoApp = {
  /** Chamada a cada toque, letra digitada ou arrasto em uma peça. Serve a quem conta o tempo parado. */
  aoUsar?: () => void;
  /** Copia um texto. As peças não copiam sozinhas: cada app decide por onde e por quanto tempo. Sem ela, `copyable` não mostra o botão. */
  copiar?: (texto: string) => void | Promise<void>;
};

const NENHUMA: FuncoesDoApp = {};
const Contexto = createContext(NENHUMA);

export function FuncoesProvider({ funcoes = NENHUMA, children }: PropsWithChildren<{ funcoes?: FuncoesDoApp }>) {
  return <Contexto value={funcoes}>{children}</Contexto>;
}

export const useFuncoes = (): FuncoesDoApp => use(Contexto);
