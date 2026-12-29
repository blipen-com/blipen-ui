import { useEffect, useId, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useFrameCallback, useSharedValue, type FrameCallback, type SharedValue } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { avanca, tracoParado, vai } from '../base/traco';

import { Relevo } from './Relevo';

const P = pecas.Reta;
const OPCOES = { chapado: false, prende: false, ritmo: [1, 1, 1] };
/** O vão que a onda do degradê atravessa entre uma barra e a seguinte. */
const VAO_DA_ONDA = 4;
/** Na reta, o degradê é uma onda: forte nas pontas e fraca no meio, e se repete. */
const PARADAS = Array.from({ length: 13 }, (_, i) => {
  const x = i / 12;
  return { x, forca: 1 - (1 - pecas.traco.fraco) * (1 - Math.cos(Math.PI * x) ** 2) };
});

/** O comprimento da onda do degradê em uma ou mais barras. */
export const tamanhoDaOnda = (medida: number, quantas = 1) => Math.max(P.onda.menor, Math.min(P.onda.maior, ((medida + VAO_DA_ONDA) * quantas) / 2));

type Props = {
  /** Quanto o traço cobre, de 0 a 1. */
  valor: number;
  cor?: NomeDaCor;
  /** Várias barras dividem um traço só, em sequência. */
  barras?: { quantas: number; vao: number; largura: number };
  altura: number;
};

/** A barra reta da biblioteca: um sulco com uma linha laranja dentro, que corre até o valor. */
export function Reta({ valor, cor = 'primary', barras, altura }: Props) {
  const { quieto } = useTema();
  const [medida, setMedida] = useState(barras?.largura ?? 0);
  const quantas = barras?.quantas ?? 1;
  const estado = useSharedValue(tracoParado());
  const pedido = useSharedValue(valor);
  const comp = useSharedValue(0);
  const brilho = useSharedValue(0);
  const onda = useSharedValue(0);

  // Quem diz que o traço chegou é ele mesmo. Parado pelo relógio, em um aparelho lento ele ficava no meio do caminho.
  const vez = useSharedValue(0);
  const ultimaVez = useRef(0);
  const laco = useRef<FrameCallback | null>(null);
  const para = (qual: number) => {
    if (qual === ultimaVez.current) laco.current?.setActive(false);
  };
  const quadro = useFrameCallback(({ timeSincePreviousFrame }) => {
    const e = estado.value;
    const dt = Math.min(0.1, (timeSincePreviousFrame ?? 0) / 1000);
    vai(e, pedido.value, OPCOES, quieto);
    avanca(e, dt, OPCOES, quieto);
    comp.value = e.comp;
    brilho.value = e.brilho;
    if (e.brilho > 0) onda.value = (onda.value + P.onda.passo * dt) % 1;
    if (!e.plano && e.mexe === 0 && e.brilho === 0) scheduleOnRN(para, vez.value);
  }, false);
  useEffect(() => {
    laco.current = quadro;
    // O valor vai antes da vez: um quadro no meio dos dois não encerra o pedido novo.
    pedido.set(valor);
    ultimaVez.current += 1;
    vez.set(ultimaVez.current);
    quadro.setActive(true);
  }, [pedido, quadro, valor, vez]);

  return (
    <View style={[estilos.fila, { gap: barras?.vao }]} onLayout={barras ? undefined : (e) => setMedida(e.nativeEvent.layout.width)}>
      {Array.from({ length: quantas }, (_, k) => (
        <View key={k} style={[{ height: altura }, barras ? { width: barras.largura } : estilos.inteira]}>
          <Relevo sombra="insetSm" raio={altura / 2} style={StyleSheet.absoluteFill} />
          {medida > 0 ? <Linha k={k} quantas={quantas} largura={medida} altura={altura} cor={cor} comp={comp} brilho={brilho} onda={onda} /> : null}
        </View>
      ))}
    </View>
  );
}

type PropsDaLinha = { k: number; quantas: number; largura: number; altura: number; cor: NomeDaCor; comp: SharedValue<number>; brilho: SharedValue<number>; onda: SharedValue<number> };

/** O traço dentro do sulco. Quem o move é `comp`, de 0 a 1. */
export function Linha({ k, quantas, largura, altura, cor, comp, brilho, onda }: PropsDaLinha) {
  const passo = tamanhoDaOnda(largura, quantas);
  const { cor: cores } = useTema();
  const luz = useId();
  // As pontas são redondas: passam metade da espessura do começo e do fim da linha.
  const comeco = (altura - P.grosso) / 2;
  const cheia = largura - 2 * comeco;
  const linha = useAnimatedStyle(() => {
    const parte = Math.max(0, Math.min(1, comp.get() * quantas - k));
    return { opacity: parte < 0.004 ? 0 : 1, width: P.grosso + (cheia - P.grosso) * parte };
  });
  const corre = useAnimatedStyle(() => ({ transform: [{ translateX: ((((onda.get() * passo - k * (largura + VAO_DA_ONDA)) % passo) + passo) % passo) - passo }] }));
  const lisa = useAnimatedStyle(() => ({ opacity: 1 - brilho.get() }));
  const ondas = Math.ceil(largura / passo) + 1;
  return (
    <Animated.View style={[estilos.linha, { top: comeco, start: comeco }, linha]}>
      <Animated.View style={[estilos.onda, { width: ondas * passo }, corre]}>
        <Svg width={ondas * passo} height={P.grosso} accessible={false}>
          <Defs>
            <LinearGradient id={luz} x1="0" y1="0" x2="1" y2="0">
              {PARADAS.map(({ x, forca }) => (
                <Stop key={x} offset={x} stopColor={cores[cor]} stopOpacity={forca} />
              ))}
            </LinearGradient>
          </Defs>
          {Array.from({ length: ondas }, (_, n) => (
            <Rect key={n} x={n * passo} width={passo} height={P.grosso} fill={`url(#${luz})`} />
          ))}
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, useCorAnimada(cor, 'backgroundColor'), lisa]} />
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row' },
  inteira: { flex: 1 },
  linha: { position: 'absolute', height: P.grosso, borderRadius: P.grosso / 2, overflow: 'hidden' },
  onda: { position: 'absolute', top: 0, left: 0 },
});
