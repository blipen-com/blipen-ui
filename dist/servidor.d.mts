/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Tipos de servidor.mjs: o idioma e o tema do pedido, para página do servidor, proxy.ts e rota.
/** Os idiomas que vêm com as peças. */
export declare function getLocales(): string[];
/** O idioma disponível mais próximo de um código; null se não houver. `locales` troca a lista. */
export declare function matchLocale(tag: string | null | undefined, locales?: readonly string[]): string | null;
export type RequestLocaleOptions = {
  /** O que a pessoa escolheu antes, por exemplo o valor de um cookie */
  chosen?: string | null;
  /** O cabeçalho accept-language */
  acceptLanguage?: string | null;
  /** Quando nada serve. Padrão: "en" */
  fallback?: string;
  /** Os idiomas do produto, quando não são os das peças */
  locales?: readonly string[];
};
/** O idioma do pedido: o escolhido, senão o do navegador, senão `fallback`. */
export declare function requestLocale(options?: RequestLocaleOptions): string;
/** O tema do pedido: "light" só quando a pessoa escolheu o claro. O escuro é o padrão. */
export declare function requestTheme(chosen?: string | null): "light" | "dark";
/** true quando o idioma se escreve da direita para a esquerda. */
export declare function isRtl(tag: string): boolean;
