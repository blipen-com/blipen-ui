import type { ReactNode } from 'react';

import type { NomeDoIcone } from '../base/icones';
import type { NomeDaCor } from '../base/tokens';
import { Icon } from '../pecas/Icon';

/** Um ícone da biblioteca, pelo nome, ou o que o app desenhou. */
export type Desenhavel = NomeDoIcone | ReactNode;

export function Desenho({ nome, size, color }: { nome: Desenhavel; size: number; color: NomeDaCor }) {
  return typeof nome === 'string' ? <Icon name={nome as NomeDoIcone} size={size} color={color} /> : nome;
}
