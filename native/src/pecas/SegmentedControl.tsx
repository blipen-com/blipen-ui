import { useMemo } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { Fileira } from '../interno/Fileira';
import type { Opcao, SegmentedOption } from '../interno/opcoes';
import { Trilho } from '../interno/Trilho';
import { useValor } from '../interno/useValor';

export type { SegmentedOption };
export type SegmentedControlProps<V extends string | number = string> = {
  options: readonly SegmentedOption<V>[];
  value?: V;
  /** Padrão: a primeira opção livre. */
  defaultValue?: V;
  onChange?: (value: V) => void;
  /** No celular os três tamanhos têm a mesma altura, como na versão React em tela de toque. */
  size?: 'sm' | 'md' | 'lg';
  /** `buttons`: opções soltas, que rolam quando não cabem. `tray`: um sulco com uma peça que desliza. `underline`: abas sobre uma linha. */
  variant?: 'buttons' | 'tray' | 'underline';
  /** Dividem a largura toda, em partes iguais. */
  fullWidth?: boolean;
  /** `tabs` quando cada opção mostra outra tela. */
  kind?: 'radio' | 'tabs';
  disabled?: boolean;
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};

/** Alternar entre poucas visões ou filtros que se excluem. */
export function SegmentedControl<V extends string | number = string>({ options, value, defaultValue, onChange, variant = 'buttons', fullWidth = false, kind = 'radio', disabled = false, 'aria-label': nome, style }: SegmentedControlProps<V>) {
  // Um valor repetido conta uma vez.
  const opcoes = useMemo(() => options.filter((o, i) => options.findIndex((x) => x.value === o.value) === i), [options]);
  const [valor, muda] = useValor<V | undefined>(value, () => defaultValue ?? opcoes.find((o) => !o.disabled)?.value, (v) => v !== undefined && onChange?.(v));
  const props = {
    nome, opcoes: opcoes as readonly Opcao[], valor, abas: kind === 'tabs', desligado: disabled,
    aoEscolher: (novo: string | number) => {
      if (novo !== valor) muda(novo as V);
    },
  };
  return <View style={style}>{variant === 'buttons' && !fullWidth ? <Fileira {...props} /> : <Trilho {...props} forma={variant} inteiro={fullWidth} />}</View>;
}
