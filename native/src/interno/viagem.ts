import { createContext, type RefObject } from 'react';
import type { ViewInstance } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

/** O que o SendFlight divide com as peças de dentro dele: as duas pontas do fio, o quanto o valor já saiu e o pulso de quem recebe. */
export type Viagem = {
  de: RefObject<ViewInstance | null>;
  para: RefObject<ViewInstance | null>;
  /** 0: o valor está no lugar. 1: já saiu. */
  saiu: SharedValue<number>;
  /** A escala de quem recebe. */
  pulso: SharedValue<number>;
};

export const ViagemContexto = createContext<Viagem | null>(null);

/** A caixa da peça na janela, ou nada, se ela não está na tela. */
export const caixaDe = (ref: RefObject<ViewInstance | null>) => ref.current?.getBoundingClientRect?.() ?? null;
