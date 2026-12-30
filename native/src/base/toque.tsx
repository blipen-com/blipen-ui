// O retorno tátil: o que a mão sente quando uma peça afunda. O botão é uma tecla, com uma batida ao descer e outra, mais leve, ao
// subir. O que fica selecionado depois do toque bate uma vez só.
// O lado nativo é o módulo `blipen-toque`. Sem ele, nada vibra.
import { requireOptionalNativeModule } from 'expo';
import { createContext, use, type PropsWithChildren } from 'react';

export type Batida =
  /** O botão desceu. */
  | 'afunda'
  /** O botão principal, ou o que apaga, desceu. */
  | 'afundaFirme'
  /** O botão subiu. */
  | 'sobe'
  /** Ligou, desligou ou escolheu: uma batida só. */
  | 'escolhe'
  /** Abriu uma linha, uma aba ou um item de menu. */
  | 'linha'
  /** Mais um passo, com o dedo arrastando. */
  | 'passo'
  /** Segurando: cresce com o quanto já foi, de 0 a 1. */
  | 'segura'
  | 'certo'
  | 'erro';

/** O que a peça é para a mão. */
export type Papel = 'botao' | 'firme' | 'escolha' | 'linha' | 'nenhum';

type Modulo = { toca(qual: Batida, quanto: number): void; prepara(): void };
const nativo = requireOptionalNativeModule<Modulo>('BlipenToque');

/** Arrastando depressa, os passos mais juntos que isto virariam um zumbido. */
const ENTRE_PASSOS = 30;
let ultimoPasso = 0;

function bate(qual: Batida, quanto = 1) {
  if (qual === 'passo') {
    const agora = Date.now();
    if (agora - ultimoPasso < ENTRE_PASSOS) return;
    ultimoPasso = agora;
  }
  nativo?.toca(qual, quanto);
}
/** O dedo encostou: o motor acorda antes da batida, para ela não atrasar. */
const prepara = () => nativo?.prepara();
const LIGADO = { bate, prepara };
const CALADO: typeof LIGADO = { bate: () => {}, prepara: () => {} };

const Contexto = createContext(LIGADO);
export function RetornoTatil({ ligado, children }: PropsWithChildren<{ ligado: boolean }>) {
  return <Contexto value={ligado ? LIGADO : CALADO}>{children}</Contexto>;
}

export const useToque = () => use(Contexto);
/** Dá a batida, se o app não a desligou. */
export const useBate = () => useToque().bate;
