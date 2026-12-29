import { use, useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue, withSequence, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { caminhoDoFio } from '../interno/contasDoEnvio';
import { caixaDe, ViagemContexto } from '../interno/viagem';

const P = pecas.SendFlight;
const PathAnimado = Animated.createAnimatedComponent(Path);
type Fio = ReturnType<typeof caminhoDoFio>;

export type SendFlightProps = {
  /** Passou a ser verdadeiro: o fio sai do valor e chega a quem recebe. Se já começa verdadeiro, o valor já foi entregue. */
  active?: boolean;
  /** O fio chegou. */
  onArrive?: () => void;
  /** O fio se recolheu: é a hora de trocar a tela. */
  onEnd?: () => void;
  /** O `AmountField` e o `PersonPicker` já trazem as pontas. Para outra peça, use `FlightPoint`. */
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Envolve o valor e quem recebe, e liga um ao outro com um fio laranja quando `active` passa a ser verdadeiro. */
export function SendFlight({ active = false, onArrive, onEnd, children, style }: SendFlightProps) {
  const { quieto } = useTema();
  const caixa = useRef<ViewInstance>(null);
  const de = useRef<ViewInstance>(null);
  const para = useRef<ViewInstance>(null);
  const saiu = useSharedValue(active ? 1 : 0);
  const pulso = useSharedValue(1);
  /** De 0 a 1, o fio cresce; de 1 a 2, ele se recolhe. */
  const anda = useSharedValue(0);
  const [fio, setFio] = useState<Fio | null>(null);
  const entregue = useRef(active);

  const mede = (): Fio | null => {
    const [c, a, b] = [caixa, de, para].map(caixaDe);
    if (!c || !a?.width || !b?.width) return null;
    const dentro = (r: typeof c) => ({ left: r.left - c.left, top: r.top - c.top, width: r.width, height: r.height });
    return caminhoDoFio(dentro(a), dentro(b));
  };
  const chega = useEffectEvent(() => {
    saiu.set(1);
    onArrive?.();
  });
  const termina = useEffectEvent(() => {
    entregue.current = true;
    onEnd?.();
  });
  /** Devolve se há um fio a mostrar. */
  const comeca = useEffectEvent((): boolean => {
    const novo = quieto ? null : mede();
    if (!novo) return false;
    setFio(novo);
    anda.set(0);
    anda.set(anima(1, P.liga, false));
    saiu.set(anima(1, P.some, false));
    return true;
  });
  const recolhe = useEffectEvent(() => {
    anda.set(anima(2, P.recolhe, false));
    pulso.set(withSequence(anima(P.pulso.escala, P.pulso.sobe, false), anima(1, P.pulso.desce, false)));
  });
  const volta = useEffectEvent(() => {
    entregue.current = false;
    saiu.set(0);
  });
  useEffect(() => {
    if (!active) {
      volta();
      return;
    }
    // A tela já abriu com o valor entregue.
    if (entregue.current) return;
    if (!comeca()) {
      chega();
      termina();
      return;
    }
    // Quem avisa é o relógio: com o app atrás de outro, a animação não termina.
    let fim: ReturnType<typeof setTimeout>;
    const liga = setTimeout(() => {
      chega();
      recolhe();
      fim = setTimeout(termina, P.recolhe.duracao);
    }, P.liga.duracao);
    return () => {
      clearTimeout(liga);
      clearTimeout(fim);
    };
  }, [active]);

  const viagem = useMemo(() => ({ de, para, saiu, pulso }), [pulso, saiu]);
  return (
    // O que já foi enviado não muda com um toque no meio do caminho.
    <View ref={caixa} collapsable={false} pointerEvents={active ? 'none' : 'auto'} style={style}>
      <ViagemContexto value={viagem}>{children}</ViagemContexto>
      {active && fio ? <Linha fio={fio} anda={anda} /> : null}
    </View>
  );
}

function Linha({ fio: { d, comprimento }, anda }: { fio: Fio; anda: SharedValue<number> }) {
  const { cor } = useTema();
  // Um traço só, do tamanho do caminho: o que anda é onde ele começa.
  const corre = useAnimatedProps(() => {
    const u = anda.get();
    return { strokeDashoffset: comprimento * (1 - u), strokeOpacity: u > 0.004 && u < 1.996 ? 1 : 0 };
  });
  return (
    <Svg pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFill, estilos.fio]}>
      <PathAnimado d={d} fill="none" stroke={cor.primary} strokeWidth={P.grosso} strokeLinecap="round" strokeDasharray={[comprimento, 3 * comprimento]} animatedProps={corre} />
    </Svg>
  );
}

export type FlightPointProps = {
  /** `from`: de onde o valor sai; some quando ele parte. `to`: quem recebe; pulsa quando ele chega. */
  side: 'from' | 'to';
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Uma ponta do fio, em volta de qualquer coisa. Fora de um `SendFlight`, não faz nada. */
export function FlightPoint({ side, children, style }: FlightPointProps) {
  const viagem = use(ViagemContexto);
  const sai = side === 'from';
  // Só os valores vão para o estilo animado: as referências não podem ir.
  const saiu = sai ? viagem?.saiu : undefined;
  const pulso = sai ? undefined : viagem?.pulso;
  const muda = useAnimatedStyle(() => ({ opacity: saiu ? 1 - saiu.get() : 1, transform: [{ scale: pulso ? pulso.get() : 1 }] }));
  return (
    <Animated.View ref={sai ? viagem?.de : viagem?.para} collapsable={false} style={[style, muda]}>
      {children}
    </Animated.View>
  );
}

const estilos = StyleSheet.create({ fio: { overflow: 'visible' } });
