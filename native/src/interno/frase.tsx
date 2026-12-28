import { Fragment, type ReactNode } from 'react';

/** A frase inteira de uma chave, com partes em destaque no lugar de {nome}: cada idioma põe as partes na sua ordem. */
export const frase = (texto: string, partes: Record<string, ReactNode>) => texto.split(/\{(\w+)\}/).map((p, i) => <Fragment key={i}>{i % 2 ? partes[p] : p}</Fragment>);
