import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { cancelAnimation, useAnimatedReaction, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { lugar, naFileira, paradas, paraMostrar, proximas, sentida, type Lugar } from './contasDaFileira';
import { Conteudo, larguraDoNome, nomeDa, paraOLeitor, TETO, useLeitorDeTela, type Opcao, type PropsDasOpcoes } from './opcoes';
import { Relevo } from './Relevo';

const P = pecas.SegmentedControl;
/** Antes da primeira medida, a largura média de uma letra da Inter em relação ao tamanho dela. */
const LETRA = 0.57;
/** Com muitas opções, só existem na tela as que estão perto de onde a fileira está. */
const PERTO = 14;
const LONGE = 5;
const faixaDe = (centro: number, quantas: number) => ({ de: Math.max(0, centro - PERTO), ate: centro + PERTO >= quantas - 1 ? Infinity : centro + PERTO });

/** O nome tem lugar de sobra dos dois lados: antes da primeira medida, um palpite curto o cortaria com reticências. */
const SOBRA_DO_NOME = 120;

/** Tudo o que muda a largura de uma opção. */
const chaveDa = (o: Opcao, letra: number) => [letra, nomeDa(o), o.icon, o.count, o.badge].join('|');
const palpite = (o: Opcao, letra: number, teto: number) => {
  const nome = nomeDa(o);
  const partes = [
    o.icon ? P.icone : 0,
    nome === undefined ? 0 : Math.min(teto, nome.length * LETRA * P.texto.fontSize * letra),
    o.count === undefined || o.count === '' ? 0 : String(o.count).length * LETRA * P.conta.fontSize * letra,
    o.badge ? o.badge.length * LETRA * P.selo.fontSize * letra + 2 * P.selo.lados : 0,
  ].filter((x) => x > 0);
  return partes.reduce((a, b) => a + b, 0) + Math.max(0, partes.length - 1) * P.vaoDoConteudo;
};

/**
 * As opções soltas, uma ao lado da outra. Quando passam da largura, a fileira rola de lado sem cortar ninguém: quem não cabe
 * vira uma bolinha na ponta e cresce até ser botão ao arrastar.
 */
export function Fileira({ nome, opcoes, valor, aoEscolher, abas, desligado }: PropsDasOpcoes) {
  const { quieto } = useTema();
  const { aoUsar } = useFuncoes();
  const janela = useWindowDimensions();
  const leitor = useLeitorDeTela();
  const letra = Math.min(janela.fontScale, TETO);
  const tetoDoNome = larguraDoNome(janela.fontScale);

  const [largura, setLargura] = useState(0);
  const W = largura || janela.width - 2 * P.lados;
  // A largura de cada opção, medida uma vez por tamanho de letra. As medidas chegam uma a uma e entram juntas.
  const [medidas, setMedidas] = useState<ReadonlyMap<string, number>>(new Map());
  const chegando = useRef(new Map<string, number>());
  const aviso = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(aviso.current), []);
  const mediu = (chave: string, quanto: number) => {
    if (quanto <= 0) return;
    chegando.current.set(chave, quanto);
    aviso.current ??= setTimeout(() => {
      aviso.current = undefined;
      const novas = chegando.current;
      chegando.current = new Map();
      setMedidas((antes) => new Map([...antes, ...novas]));
    }, 0);
  };
  const textos = useMemo(() => opcoes.map((o) => medidas.get(chaveDa(o, letra)) ?? palpite(o, letra, tetoDoNome)), [letra, medidas, opcoes, tetoDoNome]);
  const todas = useMemo(() => paradas(textos, W), [textos, W]);
  const ultima = todas.length - 1;
  const ativa = opcoes.findIndex((o) => o.value === valor);

  const [comeco] = useState(() => paraMostrar(ativa, 0, todas));
  const p = useSharedValue(comeco);
  const alvo = useRef(comeco);
  // Quem move a fileira é a mão: o dedo, ou o embalo que ele deixou. Andando sozinha, depois de um toque, ela não bate.
  const naMao = useSharedValue(false);
  const bateu = useSharedValue(comeco);
  // Só muda quando outras opções precisam existir na tela.
  const [faixa, setFaixa] = useState(() => faixaDe(comeco, opcoes.length));
  const quantas = opcoes.length;
  const setCentro = useCallback((i: number) => setFaixa((atual) => {
    const nova = faixaDe(i, quantas);
    return nova.de === atual.de && nova.ate === atual.ate ? atual : nova;
  }), [quantas]);
  const vai = useCallback(
    (i: number, ja = false) => {
      alvo.current = Math.min(ultima, Math.max(0, i));
      setCentro(alvo.current);
      naMao.set(false);
      p.set(anima(alvo.current, P.anda, quieto || ja));
    },
    [naMao, p, quieto, setCentro, ultima],
  );
  // Escolheu outra: ela fica à vista. Mudou só a medida: a fileira continua onde está; antes de a pessoa mexer, onde a escolhida estiver.
  const antes = useRef({ valor, todas });
  const mexida = useRef(false);
  useEffect(() => {
    const mudou = antes.current.valor !== valor;
    if (!mudou && antes.current.todas === todas) return;
    antes.current = { valor, todas };
    if (mudou) mexida.current = true;
    vai(mudou || !mexida.current ? paraMostrar(ativa, alvo.current, todas) : alvo.current, !mudou);
  }, [ativa, todas, vai, valor]);

  // O dedo: a fileira gruda nele. Quanto andar para sair de uma parada é a largura do botão que sai.
  const passos = useMemo(() => todas.map(({ i, sobra }) => naFileira(textos[i] ?? 0) + sobra + P.folga), [textos, todas]);
  const de = useSharedValue(0);
  const perto = useSharedValue(comeco);
  const bate = useBate();
  const pegou = useCallback(() => {
    mexida.current = true;
    aoUsar?.();
  }, [aoUsar]);
  const parou = useCallback((i: number) => {
    alvo.current = i;
    setCentro(i);
  }, [setCentro]);
  const gesto = usePanGesture({
    enabled: ultima > 0 && !desligado,
    activeOffsetX: [-P.arrasta, P.arrasta],
    failOffsetY: [-2 * P.arrasta, 2 * P.arrasta],
    maxPointers: 1,
    onActivate: ({ absoluteX }) => {
      'worklet';
      cancelAnimation(p);
      de.set(absoluteX);
      perto.set(Math.round(p.get()));
      bateu.set(Math.min(ultima, Math.max(0, Math.round(p.get()))));
      naMao.set(true);
      scheduleOnRN(pegou);
    },
    onUpdate: ({ absoluteX }) => {
      'worklet';
      const passo = passos[Math.min(ultima, Math.max(0, Math.floor(p.get())))] ?? 1;
      const fora = p.get() < 0 || p.get() > ultima;
      p.set(Math.min(ultima + P.sobra, Math.max(-P.sobra, p.get() - (absoluteX - de.get()) / passo / (fora ? P.cede : 1))));
      de.set(absoluteX);
      const aqui = Math.round(p.get());
      if (Math.abs(aqui - perto.get()) < LONGE) return;
      perto.set(aqui);
      scheduleOnRN(setCentro, aqui);
    },
    onDeactivate: ({ canceled, velocityX }) => {
      'worklet';
      const fim = Math.min(ultima, Math.max(0, Math.round(p.get() - (canceled ? 0 : (velocityX / 1000) * P.embala))));
      p.set(anima(fim, P.anda, quieto));
      scheduleOnRN(parou, fim);
    },
  });

  // Uma batida pequena a cada opção que avança, com o dedo e no embalo.
  useAnimatedReaction(
    () => p.get(),
    (valor) => {
      if (!naMao.get()) return;
      const agora = sentida(valor, bateu.get(), ultima);
      if (agora === bateu.get()) return;
      bateu.set(agora);
      scheduleOnRN(bate, 'passo');
    },
  );

  const toca = (j: number) => {
    aoUsar?.();
    mexida.current = true;
    const { i, n } = todas[Math.min(ultima, Math.max(0, Math.round(alvo.current)))]!;
    // Tocar na bolinha traz as próximas; não escolhe uma opção que ainda não se leu.
    const traz = !leitor && (j < i || j >= i + n);
    const opcao = opcoes[j]!;
    if (traz || !opcao.disabled) bate('escolhe');
    if (traz) return vai(proximas(j, alvo.current, todas));
    if (opcao.disabled) return;
    if (opcao.value === valor) vai(paraMostrar(j, alvo.current, todas));
    else aoEscolher(opcao.value);
  };

  return (
    <GestureHandlerRootView style={[estilos.fileira, desligado && { opacity: P.desligado }]} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      <View style={estilos.mede} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {opcoes.map((o) => {
          const chave = chaveDa(o, letra);
          return medidas.has(chave) ? null : (
            <View key={chave} style={estilos.umaMedida} onLayout={(e) => mediu(chave, Math.ceil(e.nativeEvent.layout.width))}>
              <Conteudo opcao={o} cor="muted" fontScale={janela.fontScale} />
            </View>
          );
        })}
      </View>
      <GestureDetector gesture={gesto}>
        <View style={estilos.fileira} collapsable={false} accessibilityRole={abas ? 'tablist' : 'radiogroup'} accessibilityLabel={nome}>
          {opcoes.map((opcao, j) =>
            (j < faixa.de || j > faixa.ate) && j !== ativa ? null : (
              <Botao
                key={opcao.value}
                opcao={opcao}
                ativa={j === ativa}
                abas={abas}
                desligado={desligado}
                p={p}
                ultima={ultima}
                natural={naFileira(textos[j]!)}
                cabe={W - 2 * (P.bolinha + P.folga)}
                lugares={todas.map((parada) => lugar(parada, j, textos, W))}
                fontScale={janela.fontScale}
                onPress={() => toca(j)}
              />
            ),
          )}
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

/**
 * Onde um botão está agora, entre duas paradas. `u`: quanto do tamanho natural ele tem. `aberto`: quanto do maior tamanho que ele
 * pode ter aqui; um nome maior que a fileira encolhe, mas não apaga. Quem chama lê o valor animado: dentro de uma função chamada
 * pelo estilo, o Reanimated não o acompanha.
 */
function onde(valor: number, lugares: readonly Lugar[], ultima: number, natural: number, cabe: number): Lugar & { u: number; aberto: number } {
  'worklet';
  const q = Math.min(ultima, Math.max(0, valor));
  const a = Math.floor(q);
  const t = q - a;
  const c = lugares[a] ?? lugares[lugares.length - 1]!;
  const d = lugares[Math.min(ultima, a + 1)] ?? c;
  const meio = (de: number, ate: number) => de + (ate - de) * t;
  const puxa = valor < 0 ? -valor * P.puxa : valor > ultima ? (ultima - valor) * P.puxa : 0;
  const w = meio(c.w, d.w);
  const limita = (v: number) => Math.min(1, Math.max(0, v));
  return { x: meio(c.x, d.x) + puxa, w, h: meio(c.h, d.h), s: meio(c.s, d.s), u: limita(w / natural), aberto: limita(w / Math.min(natural, cabe)) };
}

type PropsDoBotao = { opcao: Opcao; ativa: boolean; abas: boolean; desligado: boolean; p: SharedValue<number>; ultima: number; natural: number; cabe: number; lugares: readonly Lugar[]; fontScale: number; onPress: () => void };

function Botao({ opcao, ativa, abas, desligado, p, ultima, natural, cabe, lugares, fontScale, onPress }: PropsDoBotao) {
  const { quieto, cor } = useTema();
  const [foco, setFoco] = useState(false);
  const afunda = useSharedValue(ativa ? 1 : 0);
  useEffect(() => {
    afunda.set(anima(ativa ? 1 : 0, P.afunda, quieto));
  }, [afunda, ativa, quieto]);

  const caixa = useAnimatedStyle(() => {
    const { x, w, h, s } = onde(p.get(), lugares, ultima, natural, cabe);
    // Quase invisível não recebe toque: a opção que está por cima é que vale.
    return { width: w, height: h, opacity: s < 0.02 ? 0 : 1, zIndex: s < 0.5 ? 0 : 1, transform: [{ translateX: x }, { translateY: (P.altura - h) / 2 }, { scale: Math.max(0.001, s) }] };
  });
  const apagada = opcao.disabled ? P.desligado : 1;
  const texto = useAnimatedStyle(() => {
    const { u, aberto } = onde(p.get(), lugares, ultima, natural, cabe);
    return { opacity: apagada * Math.min(1, Math.max(0, (aberto - 0.5) / 0.4)), transform: [{ scale: Math.max(0.001, u) }] };
  });
  // A escolhida, quando é bolinha, fica da cor de destaque.
  const cheia = useAnimatedStyle(() => ({ opacity: ativa && onde(p.get(), lugares, ultima, natural, cabe).aberto < 0.5 ? 1 : 0 }));
  return (
    <Animated.View style={[estilos.opcao, caixa]}>
      <Pressable
        {...paraOLeitor(opcao, ativa, abas, desligado)}
        disabled={desligado}
        hitSlop={P.folga / 2}
        onPress={onPress}
        onFocus={() => setFoco(true)}
        onBlur={() => setFoco(false)}
        style={[estilos.toque, foco && { outlineWidth: pecas.foco.grosso, outlineStyle: 'solid', outlineColor: cor.focus, outlineOffset: pecas.foco.afasta }]}
      >
        <Relevo sombra="raisedSm" outra="insetSm" quanto={afunda} raio={P.altura / 2} style={StyleSheet.absoluteFill} />
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, cheia]}>
          <Relevo sombra="insetPrimary" fundo="primary" raio={P.bolinha / 2} style={StyleSheet.absoluteFill} />
        </Animated.View>
        <Animated.View pointerEvents="none" style={[estilos.nome, { width: natural + SOBRA_DO_NOME }, texto]}>
          <Conteudo opcao={opcao} cor={ativa ? 'accent' : 'muted'} fontScale={fontScale} />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  fileira: { height: P.altura },
  opcao: { position: 'absolute', top: 0, left: 0 },
  toque: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: P.altura / 2 },
  nome: { position: 'absolute', alignItems: 'center' },
  mede: { position: 'absolute', opacity: 0, width: 0, height: 0, overflow: 'hidden' },
  umaMedida: { position: 'absolute', left: 0, top: 0, width: 'auto', maxWidth: 2000 },
});
