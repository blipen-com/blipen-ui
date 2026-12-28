// Os idiomas das peças, com os mesmos nomes da versão React. Os textos vêm de `textos.ts`; cada app acrescenta os dele,
// com a sua própria chave, por `addMessages`.
import { getLocales as doAparelho, useLocales } from 'expo-localization';
import { createContext, use, useEffect, useMemo, useState, useSyncExternalStore, type PropsWithChildren } from 'react';

import { daDireita, mensagens, reserva, teclas, unidades, zeroNoSingular, type Mensagem } from './textos';

/** Os idiomas que vêm com as peças; `addMessages` acrescenta outros. */
export type LocaleTag = 'pt-BR' | 'en' | 'es' | 'fr' | 'de' | 'it' | (string & {});
type Valores = Record<string, string | number | null | undefined>;

// Cópias: os arquivos gerados não mudam.
const MENSAGENS: Record<string, Record<string, Mensagem>> = { ...mensagens };
const TECLAS: Record<string, Record<string, string>> = { ...teclas };

let escolhido: string | null = null;
let aparelho: string | null = null;
/** Muda a cada texto acrescentado: quem mostra texto é refeito. */
let versao = 0;
const escutas = new Set<() => void>();
const avisa = () => {
  versao += 1;
  escutas.forEach((escuta) => escuta());
};

const lingua = (tag: string) => tag.split(/[-_]/)[0]!.toLowerCase();

/** O idioma disponível mais próximo de um código como "pt", "es-MX" ou "en_GB"; `null` se não houver. */
export function matchLocale(tag: string | null | undefined): string | null {
  if (!tag) return null;
  const quer = tag.replace('_', '-').toLowerCase();
  const todos = Object.keys(MENSAGENS);
  return todos.find((k) => k.toLowerCase() === quer) ?? todos.find((k) => lingua(k) === lingua(quer)) ?? null;
}

/** A primeira língua do aparelho que as peças falam. */
const falada = (lista: readonly { languageTag: string }[]): string => {
  for (const { languageTag } of lista) {
    const achada = matchLocale(languageTag);
    if (achada) return achada;
  }
  return reserva;
};

/** O idioma em uso: o de `setLocale`; senão, o do aparelho; senão, inglês. */
export function getLocale(): string {
  if (escolhido) return escolhido;
  aparelho ??= falada(doAparelho());
  return aparelho;
}

/** Troca o idioma do app. */
export function setLocale(tag: LocaleTag): string {
  const novo = matchLocale(tag);
  if (!novo || novo === escolhido) return getLocale();
  escolhido = novo;
  avisa();
  return novo;
}

/** Os idiomas disponíveis. */
export const getLocales = (): string[] => Object.keys(MENSAGENS);

/** Acrescenta ou corrige textos de um idioma; um idioma novo passa a existir. `keys` traduz nomes de tecla. */
export function addMessages(tag: string, messages: Record<string, Mensagem>, keys?: Record<string, string>) {
  MENSAGENS[tag] = { ...MENSAGENS[tag], ...messages };
  if (keys) TECLAS[tag] = { ...TECLAS[tag], ...keys };
  // O aparelho pode falar o idioma que acabou de chegar.
  aparelho = null;
  avisa();
}

/** `true` quando o idioma se escreve da direita para a esquerda. */
export const isRtl = (tag: string = getLocale()): boolean => daDireita.includes(lingua(tag));

/** O motor do React Native não tem `Intl.PluralRules`: sem ele, vale a regra das línguas que vêm com as peças. */
function formaDoPlural(idioma: string, n: number): string {
  if (typeof Intl.PluralRules === 'function') {
    try {
      return new Intl.PluralRules(idioma).select(n);
    } catch {
      // Segue com a regra simples.
    }
  }
  return n === 1 || (n === 0 && zeroNoSingular.includes(lingua(idioma))) ? 'one' : 'other';
}

function formata(idioma: string, n: number, opcoes?: Intl.NumberFormatOptions): string {
  try {
    return new Intl.NumberFormat(idioma, opcoes).format(n);
  } catch {
    return String(n);
  }
}

function traduz(idioma: string, chave: string, valores?: Valores): string {
  const mensagem = MENSAGENS[idioma]?.[chave] ?? MENSAGENS[reserva]?.[chave];
  if (mensagem === undefined) return chave;
  const texto = typeof mensagem === 'string' ? mensagem : ((mensagem as Record<string, string>)[formaDoPlural(idioma, Number(valores?.count))] ?? mensagem.other);
  if (!valores) return texto;
  return texto.replace(/\{(\w+)\}/g, (inteiro, nome: string) => {
    const v = valores[nome];
    return v === null || v === undefined ? inteiro : nome === 'count' && typeof v === 'number' ? formata(idioma, v) : String(v);
  });
}

/** O texto de uma chave no idioma em uso. `vars.count` escolhe a forma de plural; `{nome}` é trocado pelo valor. */
export const t = (key: string, vars?: Valores): string => traduz(getLocale(), key, vars);

/** O nome de uma tecla, pelo texto dela em inglês. */
export const keyName = (source: string): string => TECLAS[getLocale()]?.[source] ?? source;

/** Um número no formato do idioma em uso. */
export const formatNumber = (n: number, options?: Intl.NumberFormatOptions): string => formata(getLocale(), n, options);

/** "2 h" ou "50 min", na forma curta do idioma. Um idioma que o app acrescentou usa as do inglês. */
export function escreveUnidade(idioma: string, n: number, unidade: 'hour' | 'minute'): string {
  const formas = (unidades[idioma] ?? unidades[Object.keys(unidades).find((k) => lingua(k) === lingua(idioma)) ?? reserva]!)[unidade];
  return (formaDoPlural(idioma, n) === 'one' ? formas.one : formas.other).replace('{count}', formata(idioma, n));
}

const assina = (escuta: () => void) => {
  escutas.add(escuta);
  return () => void escutas.delete(escuta);
};
const IdiomaContexto = createContext<string | null>(null);

/** O idioma em uso, como estado: o componente é refeito quando ele muda. */
export function useLocale(): string {
  const doStore = useSyncExternalStore(assina, getLocale, getLocale);
  return use(IdiomaContexto) ?? doStore;
}

type Textos = { locale: string; t: (key: string, vars?: Valores) => string; formatNumber: (n: number, options?: Intl.NumberFormatOptions) => string };
/** Os textos dentro de um componente. As funções mudam junto com o idioma, e a tela é refeita com elas. */
export function useTextos(): Textos {
  const locale = useLocale();
  const vez = useSyncExternalStore(assina, () => versao, () => versao);
  return useMemo(
    () => ({ locale, t: (key, vars) => traduz(locale, key, vars), formatNumber: (n, options) => formata(locale, n, options) }),
    // `vez`: um texto acrescentado também refaz a tela.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, vez],
  );
}

export type LocaleRootProps = PropsWithChildren<{
  /** "pt-BR", "en", "es", "fr", "de", "it" ou um código regional como "es-MX". Sem ele, segue o aparelho. */
  locale?: LocaleTag;
}>;

/** Fixa o idioma do app. Um só: dois com idiomas diferentes ao mesmo tempo não são suportados. */
export function LocaleRoot({ locale, children }: LocaleRootProps) {
  const quer = matchLocale(locale);
  // Já na primeira pintura, `t` fora de componente responde no idioma certo.
  useState(() => {
    if (quer) escolhido = quer;
  });
  useEffect(() => {
    if (quer === escolhido) return;
    escolhido = quer;
    avisa();
  }, [quer]);
  // O aparelho trocou de idioma com o app aberto.
  const lista = useLocales();
  useEffect(() => {
    const agora = falada(lista);
    if (agora === aparelho) return;
    aparelho = agora;
    if (!escolhido) avisa();
  }, [lista]);
  return <IdiomaContexto value={quer}>{children}</IdiomaContexto>;
}
