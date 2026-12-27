import type { PropsWithChildren } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { LocaleRoot, type LocaleTag } from '../idiomas/i18n';
import { CamadaDeCima } from '../interno/Sobreposta';
import { FuncoesProvider, type FuncoesDoApp } from './funcoes';
import { TemaProvider, type Preferencia } from './tema';

export type BlipenUIProps = PropsWithChildren<{
  /** O tema guardado pelo app. Padrão: o do aparelho. */
  preferencia?: Preferencia;
  /** A pessoa trocou o tema: hora de o app guardar a escolha. */
  aoMudarTema?: (preferencia: Preferencia) => void;
  /** O idioma. Sem ele, segue o aparelho. */
  locale?: LocaleTag;
  /** O que as peças pedem ao app. Crie o objeto fora do componente, ou com `useMemo`. */
  funcoes?: FuncoesDoApp;
}>;

/** Tudo de que as peças precisam em volta do app: tema, idioma, funções do app e a camada onde o `Select` abre. */
export function BlipenUI({ preferencia, aoMudarTema, locale, funcoes, children }: BlipenUIProps) {
  return (
    <LocaleRoot locale={locale}>
      <TemaProvider preferencia={preferencia} aoMudar={aoMudarTema}>
        <FuncoesProvider funcoes={funcoes}>
          {/* A raiz dos gestos fica por fora das telas. Dentro de uma rolagem, no Android, ela não a impediria de levar o dedo de quem gira uma peça. */}
          <GestureHandlerRootView style={estilos.tudo}>
            <CamadaDeCima>{children}</CamadaDeCima>
          </GestureHandlerRootView>
        </FuncoesProvider>
      </TemaProvider>
    </LocaleRoot>
  );
}

const estilos = StyleSheet.create({ tudo: { flex: 1 } });
