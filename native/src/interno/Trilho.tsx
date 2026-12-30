import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { Conteudo, paraOLeitor, type PropsDasOpcoes } from './opcoes';
import { Relevo } from './Relevo';
import { Toque } from './Toque';

const P = pecas.SegmentedControl;
const B = P.bandeja;
const S = P.sublinhado;

/** A peça estica ao andar: a borda da frente chega antes da de trás. São os tempos da versão React. */
const FRENTE = { duracao: 160, curva: B.desliza.curva };
const ATRAS = { duracao: 220, curva: B.desliza.curva };

type Forma = 'tray' | 'underline' | 'buttons';
type Caixa = { x: number; largura: number };

/**
 * As opções em sequência: na bandeja, um sulco com uma peça que desliza até a escolhida; no sublinhado, uma linha embaixo dela;
 * e os botões, quando dividem a largura toda. Se não couberem, rolam de lado.
 */
export function Trilho({ nome, opcoes, valor, aoEscolher, abas, desligado, forma, inteiro }: PropsDasOpcoes & { forma: Forma; inteiro: boolean }) {
  const { quieto, cor } = useTema();
  const { fontScale } = useWindowDimensions();
  const ativa = opcoes.findIndex((o) => o.value === valor);
  const [caixas, setCaixas] = useState<Record<string, Caixa>>({});
  const [conteudos, setConteudos] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);
  const [visivel, setVisivel] = useState(0);
  const passa = total > visivel + 1 && visivel > 0;
  const bandeja = forma === 'tray';
  const sublinhado = forma === 'underline';
  const dentro = bandeja ? B.dentro : 0;
  const altura = P.altura - 2 * dentro;
  const { lados } = P;
  // Iguais, cada uma com a largura que a maior pede.
  const minimo = inteiro ? Math.max(0, ...Object.values(conteudos)) + 2 * lados : undefined;

  const daEscolhida = caixas[String(valor)];
  const texto = conteudos[String(valor)];
  // A linha do sublinhado tem a largura do que está escrito; a peça da bandeja, a da opção.
  const pronta = daEscolhida !== undefined && (!sublinhado || texto !== undefined);
  const larguraDaPeca = !pronta ? 0 : sublinhado ? texto! : daEscolhida.largura;
  const lugarDaPeca = !pronta ? 0 : daEscolhida.x + (daEscolhida.largura - larguraDaPeca) / 2;
  const inicio = useSharedValue(0);
  const fim = useSharedValue(0);
  const nasceu = useRef(false);
  const lugar = useRef(0);
  useEffect(() => {
    if (!pronta) return;
    // A primeira vez, a peça já nasce no lugar.
    const ja = quieto || !nasceu.current;
    const frente = lugarDaPeca > lugar.current;
    lugar.current = lugarDaPeca;
    inicio.set(anima(lugarDaPeca, frente ? ATRAS : FRENTE, ja));
    fim.set(anima(lugarDaPeca + larguraDaPeca, frente ? FRENTE : ATRAS, ja));
    nasceu.current = true;
  }, [fim, inicio, larguraDaPeca, lugarDaPeca, pronta, quieto]);

  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    if (daEscolhida && passa) rolagem.current?.scrollTo({ x: daEscolhida.x + daEscolhida.largura / 2 - visivel / 2, animated: !quieto });
  }, [daEscolhida, passa, quieto, visivel]);

  // A peça pode ser arrastada de uma opção a outra. Quando a fileira rola, o dedo rola.
  const pressa = useSharedValue(0);
  const agarrou = useRef(false);
  const bate = useBate();
  const naPosicao = useCallback((px: number) => opcoes.find((o) => {
    const c = caixas[String(o.value)];
    return c !== undefined && px >= c.x && px < c.x + c.largura;
  }), [caixas, opcoes]);
  const pega = useCallback((px: number) => {
    agarrou.current = naPosicao(px)?.value === valor;
    if (agarrou.current) pressa.set(anima(1, pecas.Button.aperta, quieto));
  }, [naPosicao, pressa, quieto, valor]);
  const leva = useCallback((px: number) => {
    const o = naPosicao(px);
    if (!agarrou.current || !o || o.disabled || o.value === valor) return;
    bate('passo');
    aoEscolher(o.value);
  }, [aoEscolher, bate, naPosicao, valor]);
  const larga = useCallback(() => {
    agarrou.current = false;
    pressa.set(anima(0, pecas.Button.aperta, quieto));
  }, [pressa, quieto]);
  const gesto = usePanGesture({
    enabled: forma !== 'buttons' && !passa && !desligado,
    activeOffsetX: [-P.arrasta, P.arrasta],
    failOffsetY: [-2 * P.arrasta, 2 * P.arrasta],
    maxPointers: 1,
    onActivate: ({ x: px }) => {
      'worklet';
      scheduleOnRN(pega, px);
    },
    onUpdate: ({ x: px }) => {
      'worklet';
      scheduleOnRN(leva, px);
    },
    onFinalize: () => {
      'worklet';
      scheduleOnRN(larga);
    },
  });
  const peca = useAnimatedStyle(() => ({
    width: Math.max(0, fim.get() - inicio.get()),
    transform: [{ translateX: inicio.get() }, { scale: sublinhado ? 1 : 1 - (1 - B.apertada) * pressa.get() }],
  }));

  const guarda = (chave: string, { nativeEvent: { layout } }: LayoutChangeEvent) =>
    setCaixas((antes) => (antes[chave]?.x === layout.x && antes[chave].largura === layout.width ? antes : { ...antes, [chave]: { x: layout.x, largura: layout.width } }));
  const mede = (chave: string, quanto: number) => setConteudos((antes) => (antes[chave] === quanto ? antes : { ...antes, [chave]: quanto }));

  const fila = (
    <View style={[estilos.fila, { gap: forma === 'buttons' ? P.folga : sublinhado && !inteiro ? S.vao : 0 }, inteiro && estilos.cresce]} accessibilityRole={abas ? 'tablist' : 'radiogroup'} accessibilityLabel={nome}>
      {forma === 'buttons' || !pronta ? null : (
        <Animated.View pointerEvents="none" style={[estilos.peca, sublinhado ? { height: S.linha } : { top: 0 }, peca]}>
          <Relevo sombra={bandeja ? 'knob' : 'insetSm'} raio={sublinhado ? S.linha / 2 : altura / 2} style={StyleSheet.absoluteFill} />
        </Animated.View>
      )}
      {opcoes.map((o, i) => {
        const chave = String(o.value);
        const esta = i === ativa;
        return (
          <Toque
            key={chave}
            aperta={pecas.Button.aperta}
            raio={altura / 2}
            afasta={sublinhado ? -pecas.foco.grosso : pecas.foco.afasta}
            {...paraOLeitor(o, esta, abas, desligado)}
            disabled={desligado || o.disabled}
            onPress={() => aoEscolher(o.value)}
            onLayout={(e) => guarda(chave, e)}
            style={[estilos.opcao, { height: altura, paddingHorizontal: lados }, inteiro && { flex: 1, minWidth: minimo }, o.disabled && { opacity: P.opcaoDesligada }]}
          >
            {() => (
              <>
                {forma === 'buttons' ? <Botao ativa={esta} raio={altura / 2} /> : null}
                <View onLayout={(e) => mede(chave, Math.ceil(e.nativeEvent.layout.width))}>
                  <Conteudo opcao={o} cor={esta ? (forma === 'buttons' ? 'accent' : 'ink') : 'muted'} fontScale={fontScale} />
                </View>
              </>
            )}
          </Toque>
        );
      })}
    </View>
  );
  // A sombra dos botões passa da caixa: sem rolagem, nada a corta.
  const cortada = forma !== 'buttons' || passa;
  return (
    <GestureHandlerRootView style={[!inteiro && [estilos.solta, total > 0 && { width: total + 2 * dentro }], desligado && { opacity: P.desligado }]}>
      {bandeja ? <Relevo sombra="inset" raio={P.altura / 2} style={StyleSheet.absoluteFill} /> : null}
      {sublinhado ? <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: P.altura / 2, boxShadow: `inset 0 -${S.fio}px 0 ${cor.border}` }]} /> : null}
      <GestureDetector gesture={gesto}>
        <View collapsable={false} style={{ height: P.altura, padding: dentro }} onLayout={(e) => setVisivel(e.nativeEvent.layout.width - 2 * dentro)}>
          <ScrollView
            ref={rolagem}
            horizontal
            bounces={false}
            scrollEnabled={passa}
            showsHorizontalScrollIndicator={false}
            onContentSizeChange={(w) => setTotal(w)}
            style={[{ borderRadius: bandeja ? altura / 2 : 0 }, cortada ? undefined : estilos.inteira]}
            contentContainerStyle={estilos.cresce}
          >
            {fila}
          </ScrollView>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

function Botao({ ativa, raio }: { ativa: boolean; raio: number }) {
  const { quieto } = useTema();
  const afunda = useSharedValue(ativa ? 1 : 0);
  useEffect(() => {
    afunda.set(anima(ativa ? 1 : 0, P.afunda, quieto));
  }, [afunda, ativa, quieto]);
  return <Relevo sombra="raisedSm" outra="insetSm" quanto={afunda} raio={raio} style={StyleSheet.absoluteFill} />;
}

const estilos = StyleSheet.create({
  solta: { alignSelf: 'flex-start', maxWidth: '100%' },
  fila: { flexDirection: 'row' },
  cresce: { flexGrow: 1 },
  inteira: { overflow: 'visible' },
  opcao: { alignItems: 'center', justifyContent: 'center' },
  peca: { position: 'absolute', bottom: 0, left: 0 },
});
