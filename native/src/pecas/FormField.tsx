import { cloneElement, type ReactElement, type ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import { pecas } from '../base/pecas';
import { EmVolta } from '../interno/EmVolta';

const P = pecas.FormField;

/** O que o controle recebe do `FormField`. Espalhe na peça que leva o nome. */
export type FormFieldControlProps = { 'aria-label'?: string; disabled?: boolean };

export type FormFieldProps = {
  label?: string;
  /** Uma linha discreta embaixo do controle. O erro toma o lugar dela. */
  hint?: string;
  /** O aviso, que abre a gaveta. `true` só marca o controle como errado. */
  error?: string | boolean | null;
  /** Um asterisco depois do nome. */
  required?: boolean;
  /** Escreve "Opcional" ao lado do nome. */
  optional?: boolean;
  /** No fim da linha de baixo, como "12/40". */
  counter?: string;
  disabled?: boolean;
  /** O canto do controle, para a gaveta acompanhar. Padrão: o de um campo comum. */
  raio?: number;
  /** Um controle só, que recebe o nome e `disabled`; ou uma função que os recebe e desenha um grupo. */
  children: ReactElement | ((control: FormFieldControlProps) => ReactNode);
  style?: StyleProp<ViewStyle>;
};

/** O nome, a dica e o aviso em volta de um controle que não tem os seus, como um `SegmentedControl` ou um grupo de botões. */
export function FormField({ label, hint, error, required, optional, counter, disabled = false, raio = P.raio, children, style }: FormFieldProps) {
  const grupo = typeof children === 'function';
  const controle: FormFieldControlProps = { 'aria-label': label, ...(disabled && { disabled }) };
  const dentro = () => {
    if (grupo) return children(controle);
    const { props } = children as ReactElement<FormFieldControlProps>;
    return cloneElement(children as ReactElement<FormFieldControlProps>, { ...controle, 'aria-label': props['aria-label'] ?? label });
  };
  return (
    // Em um grupo, nada garante que o nome seja dito: aí quem o diz é o próprio texto.
    <EmVolta label={label} nomeNoControle={!grupo} hint={hint} error={error} required={required} optional={optional} conta={counter} raio={raio} disabled={disabled} style={style}>
      {dentro}
    </EmVolta>
  );
}
