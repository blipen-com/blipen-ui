/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Tipos de apoio.mjs: o que uma peça de produto usa para se mexer igual às da Blipen UI. Uma tela não precisa dele.
import type { JSX, RefObject } from "react";
/** Se a pessoa pediu menos movimento. No servidor, false. */
export declare function quieto(): boolean;
/** O texto que muda no lugar entra em foco. Devolve o ref do elemento; `quando` é o que muda. */
export declare function useEntraEmFoco(...quando: unknown[]): RefObject<any>;
export type MedidaDoTraco = { comprimento?: number; alto?: number; raio?: number; grosso?: number; borda?: number; centro?: number; fim?: number };
export type OpcoesDoTraco = { /** Acompanha o dedo, sem atraso */ direto?: boolean; prende?: boolean; chapado?: boolean; /** Onde o anel começa, em graus a partir do alto */ comeco?: number; ritmo?: [number, number, number] };
/** O traço laranja em um ou mais elementos seguidos. */
export declare function traco(partes: Element[], medida: (parte?: unknown) => MedidaDoTraco, opcoes?: OpcoesDoTraco): unknown;
/** Leva o traço de `ref` até `destino`, de 0 a 1. */
export declare function useTraco(ref: RefObject<any>, destino: number, monta: (el: any) => unknown): void;
/** A medida de um traço reto que ocupa o elemento. */
export declare function reta(el: Element): MedidaDoTraco;
/** O anel que enche, como o do código temporário. */
export declare function Anel(props: { destino: number; size: number; raio: number; grosso: number; classe?: string; prende?: boolean; chapado?: boolean; ritmo?: [number, number, number] }): JSX.Element;
