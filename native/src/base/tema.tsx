import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { interpolateColor, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { anima, useQuieto } from './movimento';
import { pecas } from './pecas';
import { tokens, type NomeDaCor, type Tema } from './tokens';
import { abreCirculo, comoTroca, seguraTela, soltaTela, type Origem, type Passagem } from './trocaTema';

/** O que a pessoa escolheu: um tema fixo ou o do aparelho. */
export type Preferencia = Tema | 'system';

type Contexto = {
  /** O tema que está na tela. */
  tema: Tema;
  preferencia: Preferencia;
  /** Cores do tema atual, para o que não anima. */
  cor: Record<NomeDaCor, string>;
  /** 0 no escuro, 1 no claro. No caminho entre os dois, as cores e as sombras se fundem. */
  claro: SharedValue<number>;
  /** "Reduzir movimento" ligado no aparelho. */
  quieto: boolean;
  /** Passa para outra preferência. `origem` é o centro do controle tocado, de onde o círculo cresce. */
  muda: (preferencia: Preferencia, origem?: Origem | null) => void;
  /** Vai para o outro tema, seja qual for o de agora. */
  troca: (origem?: Origem | null) => void;
};

type Escolha = { preferencia: Preferencia; passagem: Passagem; circulo: { vez: number; origem: Origem } | null };

const CIRCULO = { duracao: tokens.duracao.theme, curva: tokens.curva.theme };
/** Quanto se espera o aparelho dizer o tema dele, depois de deixar de impor o do app. */
const ESPERA_DO_APARELHO = 120;

const TemaContexto = createContext<Contexto | null>(null);

const doSistema = (): Tema => (Appearance.getColorScheme() === 'light' ? 'light' : 'dark');

/** Devolve o app ao tema do aparelho e diz qual é ele. */
function voltaAoSistema(): Promise<Tema> {
  return new Promise((pronto) => {
    const acaba = () => {
      clearTimeout(prazo);
      escuta.remove();
      pronto(doSistema());
    };
    const escuta = Appearance.addChangeListener(acaba);
    const prazo = setTimeout(acaba, ESPERA_DO_APARELHO);
    Appearance.setColorScheme('auto');
  });
}

type Props = PropsWithChildren<{
  /** A escolha guardada pelo app. Padrão: a do aparelho. Se ela mudar depois, a tela acompanha. */
  preferencia?: Preferencia;
  /** A pessoa escolheu outra. Nada é gravado aqui: guardar é do app. */
  aoMudar?: (preferencia: Preferencia) => void;
}>;

/** O tema das peças. Um só, em volta do app inteiro. */
export function TemaProvider({ preferencia: pedida = 'system', aoMudar, children }: Props) {
  const doAparelho: Tema = useColorScheme() === 'light' ? 'light' : 'dark';
  const quieto = useQuieto();
  const [escolha, setEscolha] = useState<Escolha>({ preferencia: pedida, passagem: 'nada', circulo: null });
  const { preferencia } = escolha;
  const tema = preferencia === 'system' ? doAparelho : preferencia;
  const claro = useSharedValue(tema === 'light' ? 1 : 0);

  // Teclado, avisos e barra são do sistema: assim eles nascem no tema escolhido.
  useEffect(() => {
    if (pedida !== 'system') Appearance.setColorScheme(pedida);
    // Só na abertura. Depois, quem muda é `vai`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const feita = useRef(escolha);
  useEffect(() => {
    const fim = tema === 'light' ? 1 : 0;
    // A mesma escolha com outro tema: quem trocou foi o aparelho, e não há de onde o círculo partir.
    const daPessoa = feita.current !== escolha;
    feita.current = escolha;
    const passagem = daPessoa ? escolha.passagem : comoTroca({ muda: true, origem: null, quieto });
    if (passagem === 'funde') claro.set(anima(fim, pecas.Tema.funde, false));
    else claro.set(fim);
    // Depois da cor: o lado nativo espera o tema novo ser desenhado por baixo da imagem.
    if (daPessoa && escolha.circulo) abreCirculo(escolha.circulo.vez, escolha.circulo.origem, CIRCULO);
    // `quieto` fica de fora: ligar ou desligar a opção não é uma troca de tema.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [claro, escolha, tema]);

  // O último pedido, mesmo antes de a tela mudar: dois toques seguidos precisam voltar ao começo.
  const ultimo = useRef<{ preferencia: Preferencia; tema: Tema; vez: number }>({ preferencia, tema, vez: 0 });
  useEffect(() => {
    ultimo.current = { ...ultimo.current, preferencia, tema };
  }, [preferencia, tema]);

  const vai = useCallback(
    async (nova: Preferencia, origem: Origem | null) => {
      if (nova === ultimo.current.preferencia) return;
      const antes = ultimo.current.tema;
      const vez = ultimo.current.vez + 1;
      ultimo.current = { preferencia: nova, tema: nova === 'system' ? antes : nova, vez };
      // De um tema fixo para o do aparelho ainda não se sabe se a tela muda: a imagem é feita antes de perguntar.
      let passagem = comoTroca({ muda: nova === 'system' || nova !== antes, origem, quieto });
      const imagem = passagem === 'circulo' ? await seguraTela() : null;
      if (passagem === 'circulo' && imagem === null) passagem = 'funde';
      const novo = nova === 'system' ? await voltaAoSistema() : nova;
      // Escolheram outra enquanto esta esperava: vale a última.
      if (ultimo.current.vez !== vez) {
        if (imagem !== null) soltaTela(imagem);
        return;
      }
      ultimo.current.tema = novo;
      if (novo === antes) {
        passagem = 'nada';
        if (imagem !== null) soltaTela(imagem);
      }
      setEscolha({ preferencia: nova, passagem, circulo: imagem !== null && origem && novo !== antes ? { vez: imagem, origem } : null });
      if (nova !== 'system') Appearance.setColorScheme(nova);
    },
    [quieto],
  );

  const avisa = useRef(aoMudar);
  useEffect(() => {
    avisa.current = aoMudar;
  }, [aoMudar]);
  const muda = useCallback(
    (nova: Preferencia, origem: Origem | null = null) => {
      if (nova === ultimo.current.preferencia) return;
      void vai(nova, origem);
      avisa.current?.(nova);
    },
    [vai],
  );
  const troca = useCallback((origem: Origem | null = null) => muda(ultimo.current.tema === 'light' ? 'dark' : 'light', origem), [muda]);

  // O app mudou a escolha por fora, por exemplo quando a conta chega com ela.
  const recebida = useRef(pedida);
  useEffect(() => {
    if (recebida.current === pedida) return;
    recebida.current = pedida;
    void vai(pedida, null);
  }, [pedida, vai]);

  const valor = useMemo(() => ({ tema, preferencia, cor: tokens.cor[tema], claro, quieto, muda, troca }), [claro, muda, preferencia, quieto, tema, troca]);
  return <TemaContexto value={valor}>{children}</TemaContexto>;
}

export function useTema(): Contexto {
  const contexto = use(TemaContexto);
  if (!contexto) throw new Error('useTema fora do TemaProvider: ponha o app dentro de <BlipenUI>.');
  return contexto;
}

/** A cor da base em que as peças estão, por tema. */
type CorDaBase = Readonly<Record<Tema, 'page' | 'overlay'>>;
export const TELA: CorDaBase = { dark: 'page', light: 'page' };
const DIALOGO: CorDaBase = { dark: 'overlay', light: 'page' };
const BaseContexto = createContext(TELA);
const SemFundoContexto = createContext(false);

/**
 * Daqui para dentro, a cor `page` é a da superfície em volta: as peças ficam da cor do que está atrás delas.
 * Sem `cor`, é a de um diálogo ou de uma folha: no escuro ela é um degrau mais clara que a tela.
 */
export function Base({ cor = DIALOGO, children }: PropsWithChildren<{ cor?: CorDaBase }>) {
  return (
    <BaseContexto value={cor}>
      <SemFundoContexto value={false}>{children}</SemFundoContexto>
    </BaseContexto>
  );
}

/** Daqui para dentro a cor `page` é transparente: sobre um sulco com cor, o botão fica da cor dele. */
export function SemFundo({ children }: PropsWithChildren) {
  return <SemFundoContexto value={true}>{children}</SemFundoContexto>;
}

export const useSemFundo = (): boolean => use(SemFundoContexto);

export const useBase = (): CorDaBase => use(BaseContexto);
/** Sobre o que flutua por cima do conteúdo: o topo preso. */
export const FLUTUA: CorDaBase = { dark: 'overlay', light: 'overlay' };

/** Uma cor da biblioteca que acompanha a passagem de um tema ao outro. */
export function useCorAnimada(nome: NomeDaCor, propriedade: 'color' | 'backgroundColor') {
  const { claro } = useTema();
  const base = useBase();
  const vazada = useSemFundo() && nome === 'page';
  const de = vazada ? 'transparent' : tokens.cor.dark[nome === 'page' ? base.dark : nome];
  const para = vazada ? 'transparent' : tokens.cor.light[nome === 'page' ? base.light : nome];
  return useAnimatedStyle(() => ({ [propriedade]: interpolateColor(claro.get(), [0, 1], [de, para]) }));
}
