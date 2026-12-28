import { createContext, use, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View, type ViewInstance } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';

import { Icon } from '../pecas/Icon';
import { Relevo } from './Relevo';
import { Texto, type Medidas as LetraDoTexto } from './Texto';

const G = pecas.Gaveta;

type Medidas = {
  raio: number;
  /** Quanto o sulco passa da peça. */
  sobraCima: number;
  sobraLados: number;
  /** As folgas do aviso, e onde fica o sinal dele. */
  cima: number;
  baixo: number;
  inicio: number;
  fim: number;
  icone: { cima: number; inicio: number; tamanho?: number };
  /** A letra do aviso, quando não é a de um campo. Com ela, o sinal é o triângulo. */
  letra?: LetraDoTexto;
};

/** A do campo de texto: 5 em toda a volta. */
export const gavetaDoCampo = (raio: number): Medidas => ({
  raio: raio + G.folga, sobraCima: G.folga, sobraLados: G.folga, cima: G.cima, baixo: G.baixo, inicio: G.inicio, fim: G.fim, icone: G.icone,
});

/** A do que não é um campo, como uma conversa ou um botão: sem sulco em volta, só abre embaixo. */
export const gavetaDaPeca: Medidas = pecas.Falha;

type Props = {
  /** O aviso. `true` marca a peça como errada sem abrir a gaveta. */
  error?: string | boolean | null;
  medidas: Medidas;
  /** O que fica no fim da linha do aviso, como a conta das letras. */
  aoLado?: ReactNode;
  children: (invalido: SharedValue<number>) => ReactNode;
};

/** As que mostram um aviso agora: a tela que rola deixa à vista o campo e o aviso dele. */
export const gavetasAbertas = new Set<RefObject<ViewInstance | null>>();

/** A gaveta em volta desta, a do `FormField`: ela é uma só, e a peça de dentro só vira a tampa dela. */
const GavetaDeFora = createContext<SharedValue<number> | null>(null);

/** A gaveta de erro: um sulco vermelho atrás da peça, que abre para baixo com o aviso. */
export function Gaveta({ error: pedido, medidas, aoLado, children }: Props) {
  const { quieto } = useTema();
  const deFora = use(GavetaDeFora);
  // Só `true`: a peça fica vermelha, sem aviso.
  const error = typeof pedido === 'string' && pedido !== '' ? pedido : null;
  const vermelha = !!pedido;
  // O texto continua montado enquanto a gaveta fecha.
  const [texto, setTexto] = useState(error);
  if (error && error !== texto) setTexto(error);

  const altura = useSharedValue(0);
  const abre = useSharedValue(0);
  const cor = useSharedValue(0);
  const aviso = useSharedValue(0);
  const sobe = useSharedValue(1);
  const aberta = !!error;
  const toda = useRef<ViewInstance>(null);
  useEffect(() => {
    if (!aberta) return;
    gavetasAbertas.add(toda);
    return () => void gavetasAbertas.delete(toda);
  }, [aberta]);
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current && !aberta) {
      primeira.current = false;
      return;
    }
    primeira.current = false;
    abre.set(anima(aberta ? 1 : 0, aberta ? G.abre : G.fecha, quieto));
    aviso.set(anima(aberta ? 1 : 0, aberta ? G.avisoEntra : G.avisoSai, quieto));
    if (aberta) {
      sobe.set(0);
      sobe.set(anima(1, G.avisoEntra, quieto));
      return;
    }
    const id = setTimeout(() => setTexto(null), G.fecha.duracao);
    return () => clearTimeout(id);
  }, [aberta, abre, aviso, quieto, sobe]);

  useEffect(() => {
    cor.set(anima(vermelha ? 1 : 0, G.cor, quieto));
  }, [cor, quieto, vermelha]);

  // O Android lê o aviso sozinho; no iPhone é preciso avisar. Em fila, para dois erros juntos serem lidos.
  useEffect(() => {
    if (error && Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(error, { queue: true });
  }, [error]);

  const invalido = deFora && !vermelha ? deFora : cor;
  const pe = useAnimatedStyle(() => ({ height: altura.get() * abre.get() }));
  const fundo = useAnimatedStyle(() => ({ opacity: cor.get() }));
  const entra = useAnimatedStyle(() => ({ opacity: aviso.get(), transform: [{ translateY: G.avisoSobe * (1 - sobe.get()) }] }));
  const { raio, icone, letra } = medidas;
  // Sem aviso, a sobra é a mesma em toda a volta.
  const [sobraCima, sobraLados, sobraBaixo] = texto === null && vermelha ? [G.folga, G.folga, G.folga] : [medidas.sobraCima, medidas.sobraLados, 0];

  return (
    <View ref={toda} collapsable={false}>
      <Animated.View pointerEvents="none" style={[{ position: 'absolute', top: -sobraCima, left: -sobraLados, right: -sobraLados, bottom: -sobraBaixo }, fundo]}>
        <Relevo sombra="insetSm" fundo="dangerSoft" raio={raio} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <GavetaDeFora value={invalido}>{children(invalido)}</GavetaDeFora>
      <Animated.View style={[estilos.pe, pe]}>
        <Animated.View
          accessibilityLiveRegion="assertive"
          onLayout={(e) => altura.set(e.nativeEvent.layout.height)}
          style={[estilos.aviso, { paddingTop: medidas.cima, paddingBottom: medidas.baixo, paddingStart: medidas.inicio, paddingEnd: medidas.fim }, entra]}
        >
          {texto ? (
            <>
              <View style={{ position: 'absolute', top: icone.cima, start: icone.inicio }}>
                <Icon name={letra ? 'alert' : 'aviso'} size={icone.tamanho ?? G.icone.tamanho} color="danger" />
              </View>
              <Texto medidas={letra ?? G} cor="danger" accessibilityRole="alert" style={estilos.texto}>
                {texto}
              </Texto>
              {aoLado}
            </>
          ) : null}
        </Animated.View>
      </Animated.View>
    </View>
  );
}

/** Uma camada que aparece junto com a gaveta. `avesso`: some junto com ela. */
export function CamadaDoEstado({ aparece, avesso = false, children }: { aparece: SharedValue<number>; avesso?: boolean; children: ReactNode }) {
  const style = useAnimatedStyle(() => ({ opacity: avesso ? 1 - aparece.get() : aparece.get() }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, style]}>{children}</Animated.View>;
}

/** O sulco de um campo: afunda mais em uso e, com um aviso, vira a tampa da gaveta. */
export function FundoDoCampo({ invalido, focado, raio }: { invalido: SharedValue<number>; focado: SharedValue<number>; raio: number }) {
  return (
    <>
      <CamadaDoEstado aparece={invalido} avesso>
        <Relevo sombra="inset" outra="insetFocus" quanto={focado} raio={raio} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
      <CamadaDoEstado aparece={invalido}>
        <Relevo sombra="lid" outra="insetFocus" quanto={focado} raio={raio} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
    </>
  );
}

const estilos = StyleSheet.create({
  pe: { overflow: 'hidden' },
  aviso: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', gap: pecas.TextField.pe.vao },
  texto: { flex: 1 },
});
