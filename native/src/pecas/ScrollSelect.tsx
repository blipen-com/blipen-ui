import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type AccessibilityActionEvent, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, GestureHandlerRootView, GestureStateManager, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useFrameCallback, useSharedValue, type AnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useBase, useCorAnimada, useTema } from '../base/tema';
import { tokens, type Tema } from '../base/tokens';
import { useBate } from '../base/toque';
import { useTextos } from '../idiomas/i18n';
import { andou, avancaRoda, escalaDe, onde, prende, rodaChegou, rodaParada, type Roda } from '../interno/contasDaRoda';
import { Relevo } from '../interno/Relevo';
import { cresceAte, Texto } from '../interno/Texto';
import { useValor } from '../interno/useValor';

const P = pecas.ScrollSelect;
/** A largura média de um algarismo e a de uma letra, em relação ao tamanho delas. */
const ALGARISMO = 0.66;
const LETRA = 0.68;
/** A altura que a Inter pede para uma linha, em relação ao tamanho da letra. */
const LINHA = 1.22;
/** A corda do poço onde o número ainda cabe. */
const CORDA = 0.76;
const ENCHE = Easing.bezier(...P.enche.curva).factory();

/** O risco é girado, mas a luz não: `x` e `y` dizem para que lado fica, visto de dentro dele, a sombra de baixo à direita. */
const RISCOS = Array.from({ length: P.riscos }, (_, i) => {
  const graus = P.comeco + (i * P.arco) / (P.riscos - 1);
  const r = (graus * Math.PI) / 180;
  return { graus, x: Math.cos(r) + Math.sin(r), y: Math.cos(r) - Math.sin(r) };
});
/** A borda serrilhada: dentes redondos com o vale estreito, em uma caixa de 200. */
const SERRILHA = (() => {
  const { dentes, vale, ponta } = P.serrilha;
  const ponto = (r: number, k: number) => {
    const a = (k * 2 * Math.PI) / dentes;
    return `${(100 + r * Math.sin(a)).toFixed(2)} ${(100 - r * Math.cos(a)).toFixed(2)}`;
  };
  return `M${ponto(vale, 0)}${Array.from({ length: dentes }, (_, k) => `Q${ponto(ponta, k + 0.5)} ${ponto(vale, k + 1)}`).join('')}Z`;
})();

export type ScrollSelectProps = {
  /** O valor. Com ele, passe também `onChange`. */
  value?: number;
  /** O valor inicial, quando a peça guarda o próprio valor. Sem ele, `min`. */
  defaultValue?: number;
  /** Chamada a cada passo, também no meio do giro. */
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** De quanto em quanto o valor anda. */
  step?: number;
  /** O nome do que se ajusta, em uma ou duas palavras, sob o número. Sem ele, passe `aria-label`. */
  label?: string;
  /** Escreve o valor no meio e nas pontas: `(n) => n + '%'`. Sem ela, o formato do idioma em uso. */
  format?: (value: number) => string;
  /** md 280 · sm 208 */
  size?: 'sm' | 'md';
  disabled?: boolean;
  /** O nome para o leitor de tela, no lugar de `label`. */
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};

/** Um valor entre `min` e `max` que se escolhe girando: arrastar de qualquer ponto ou tocar em um risco. */
export function ScrollSelect({ value, defaultValue, onChange, min = 0, max = 100, step = 1, label, format, size = 'md', disabled = false, 'aria-label': nome, style }: ScrollSelectProps) {
  const { quieto } = useTema();
  const { formatNumber } = useTextos();
  const { aoUsar } = useFuncoes();
  const bate = useBate();
  const roda = P.tamanhos[size];
  const escala = escalaDe(min, max, step);
  const escreve = format ?? ((n: number) => formatNumber(n, escala.casas));
  const [valor, guarda] = useValor(value, defaultValue ?? min, onChange);
  const atual = escala.ajusta(valor);
  const parte = escala.parte(atual);

  // O número do meio acompanha a marca, e não o valor: `passo` é aquele em que ela está agora.
  const [passo, setPasso] = useState(() => Math.round(parte * escala.noArco));
  const quadro = useSharedValue<Roda>(rodaParada(parte));
  const alvo = useSharedValue(parte);
  const ritmo = useSharedValue<number>(P.viaja);
  const passos = useSharedValue({ noArco: escala.noArco, ultimo: escala.passos });
  const noMeio = useSharedValue(passo);
  const vez = useSharedValue(0);
  const pegada = useSharedValue(0);

  const laco = useRef<ReturnType<typeof useFrameCallback>>(null);
  const ultimaVez = useRef(0);
  const para = useCallback((qual: number) => {
    // Um giro novo pode ter começado enquanto este aviso vinha.
    if (qual === ultimaVez.current) laco.current?.setActive(false);
  }, []);
  const cadaQuadro = useCallback(
    ({ timeSincePreviousFrame }: { timeSincePreviousFrame: number | null }) => {
      'worklet';
      const fim = alvo.get();
      const agora = quieto ? rodaParada(fim) : avancaRoda(quadro.get(), fim, Math.min(50, timeSincePreviousFrame ?? 16), ritmo.get());
      quadro.set(agora);
      const { noArco: cabem, ultimo: fimDosPassos } = passos.get();
      const k = Math.min(fimDosPassos, Math.round(agora.pos * cabem));
      if (k !== noMeio.get()) {
        noMeio.set(k);
        scheduleOnRN(setPasso, k);
      }
      if (rodaChegou(agora, fim)) scheduleOnRN(para, vez.get());
    },
    [alvo, noMeio, para, passos, quadro, quieto, ritmo, vez],
  );
  const anda = useFrameCallback(cadaQuadro, false);
  useEffect(() => {
    laco.current = anda;
  }, [anda]);

  // O último valor que saiu daqui. Outro que chegue veio de fora: a marca vai sozinha até lá.
  const dito = useRef(atual);
  const { noArco, passos: ultimo } = escala;
  useEffect(() => {
    if (atual !== dito.current) {
      ritmo.set(P.viaja);
      dito.current = atual;
    }
    passos.set({ noArco, ultimo });
    alvo.set(parte);
    ultimaVez.current += 1;
    vez.set(ultimaVez.current);
    anda.setActive(true);
  }, [alvo, anda, atual, noArco, parte, passos, quieto, ritmo, ultimo, vez]);

  const muda = (novo: number, comRitmo: number) => {
    ritmo.set(comRitmo);
    if (novo === dito.current) return;
    dito.current = novo;
    bate('passo');
    guarda(novo);
  };

  // `bruto` é o lugar da mão, que não se prende aos passos. `angulo` some quando ela passa pelo meio.
  const mao = useRef<{ angulo: number | null; bruto: number } | null>(null);
  const pega = (x: number, y: number) => {
    aoUsar?.();
    const { angulo, longe } = onde(x, y, roda);
    mao.current = { angulo, bruto: parte };
    pegada.set(anima(1, P.afunda, quieto));
    if (longe <= P.toque.riscos) return;
    // Tocou nos riscos: vai até ali.
    mao.current.bruto = prende((angulo - P.comeco) / P.arco, 0, 1);
    muda(escala.em(mao.current.bruto), P.viaja);
  };
  const leva = (x: number, y: number, dedos: number) => {
    const m = mao.current;
    if (!m) return;
    const { angulo, longe } = onde(x, y, roda);
    // Perto do meio o ângulo salta, e com dois dedos o ponto é o meio deles.
    if (longe < P.toque.meio || dedos !== 1) {
      m.angulo = null;
      return;
    }
    if (m.angulo !== null) {
      const d = andou(m.angulo, angulo);
      // Passar um pouco do fim não perde o lugar da mão: na volta a marca espera por ela.
      m.bruto = prende(m.bruto + d, -P.toque.sobra, 1 + P.toque.sobra);
      if (d) muda(escala.em(m.bruto), P.segue);
    }
    m.angulo = angulo;
  };
  const larga = () => {
    mao.current = null;
    pegada.set(anima(0, P.afunda, quieto));
  };
  // Sem distância mínima: a tela em volta não rola com o dedo que começou aqui.
  const gesto = usePanGesture({
    enabled: !disabled,
    minDistance: 0,
    // Nos cantos, fora do círculo, o dedo é da tela.
    onTouchesDown: ({ handlerTag, allTouches: [dedo] }) => {
      'worklet';
      if (dedo && Math.hypot(dedo.x - roda / 2, dedo.y - roda / 2) > roda / 2) GestureStateManager.fail(handlerTag);
    },
    onBegin: ({ x, y }) => {
      'worklet';
      scheduleOnRN(pega, x, y);
    },
    onUpdate: ({ x, y, numberOfPointers }) => {
      'worklet';
      scheduleOnRN(leva, x, y, numberOfPointers);
    },
    onFinalize: () => {
      'worklet';
      scheduleOnRN(larga);
    },
  });

  const peloLeitor = ({ nativeEvent: { actionName } }: AccessibilityActionEvent) => {
    if (disabled) return;
    aoUsar?.();
    const lado = actionName === 'increment' ? 1 : -1;
    muda(escala.noPasso(Math.round(parte * escala.noArco) + lado), P.segue);
  };

  const pontas = [escreve(min), escreve(escala.ajusta(max))] as const;
  const letras = Math.max(...pontas.map((p) => p.length));
  return (
    <GestureHandlerRootView style={[{ width: roda, height: roda }, estilos.base, disabled && { opacity: P.desligado }, style]}>
      <GestureDetector gesture={gesto}>
        <View
          collapsable={false}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={nome ?? label}
          accessibilityValue={{ text: escreve(atual) }}
          accessibilityState={{ disabled }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={peloLeitor}
          style={StyleSheet.absoluteFill}
        >
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            <Riscos roda={roda} quadro={quadro} />
            <Relevo sombra="dial" raio={roda / 2} style={dentro(roda, P.sulco)} />
            <Borda size={size} roda={roda} quadro={quadro} pegada={pegada} />
            <Relevo sombra="raisedSm" raio={roda / 2} style={dentro(roda, P.aro)} />
            <Marca roda={roda} quadro={quadro} />
            <Relevo sombra="inset" raio={roda / 2} style={[dentro(roda, P.poco), estilos.poco, { gap: P.vao }]}>
              <Numero roda={roda} letras={letras}>
                {escreve(escala.noPasso(passo))}
              </Numero>
              {label === undefined ? null : (
                <Texto medidas={P.legenda} cor="muted" numberOfLines={1} maxFontSizeMultiplier={teto(P.legenda.largura * roda, P.legenda.fontSize, label.length * LETRA)} style={{ maxWidth: P.legenda.largura * roda }}>
                  {label}
                </Texto>
              )}
            </Relevo>
            {pontas.map((texto, i) => (
              <Ponta key={i} roda={roda} lado={i ? 1 : -1}>
                {texto}
              </Ponta>
            ))}
          </View>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

/** Uma camada redonda, afastada da beira por uma parte do tamanho. */
const dentro = (roda: number, folga: number) => {
  const n = roda * folga;
  return { position: 'absolute', top: n, right: n, bottom: n, left: n } as const;
};
/** Até onde a letra cresce sem sair do lugar. Nunca menos que o tamanho normal. */
const teto = (largura: number, fontSize: number, letras: number) => Math.max(1, cresceAte(largura, fontSize, Math.max(1, letras)));

function Numero({ roda, letras, children }: { roda: number; letras: number; children: string }) {
  const { fonte, espaco } = P.numero.tamanhos.find(({ ate }) => ate === null || letras <= ate)!;
  const fontSize = roda * fonte;
  const cresce = teto(roda * (1 - 2 * P.poco) * CORDA, fontSize, Math.max(letras, children.length) * ALGARISMO);
  const { fontScale } = useWindowDimensions();
  // No desenho a linha tem a altura da letra. Tão justa, o iPhone sobe o número: ele fica com a linha que a Inter pede, e a margem tira a sobra.
  const sobra = fontSize * (LINHA - P.numero.linha) * Math.min(fontScale, cresce);
  return (
    <Texto
      medidas={{ fontSize, lineHeight: fontSize * LINHA, fontWeight: P.numero.fontWeight, letterSpacing: fontSize * espaco }}
      numberOfLines={1}
      maxFontSizeMultiplier={cresce}
      style={[estilos.numero, { marginVertical: -sobra / 2 }]}
    >
      {children}
    </Texto>
  );
}

/** O menor e o maior valor, na abertura do arco. */
function Ponta({ roda, lado, children }: { roda: number; lado: -1 | 1; children: string }) {
  const { fontScale } = useWindowDimensions();
  const { cima, lado: longe, lineHeight, fontSize } = P.limite;
  const largura = 2 * longe * roda;
  // Do sulco à beira da peça: é a altura que a letra grande tem.
  const cresce = Math.max(1, Math.min((P.sulco * roda) / lineHeight, teto(largura, fontSize, children.length * ALGARISMO)));
  // Ela cresce para os dois lados, sem sair do lugar.
  const top = cima * roda - (lineHeight * (Math.min(fontScale, cresce) - 1)) / 2;
  return (
    <Texto medidas={P.limite} cor="muted" numberOfLines={1} maxFontSizeMultiplier={cresce} style={[estilos.numero, estilos.ponta, { top, width: largura, left: (0.5 + lado * longe) * roda - largura / 2 }]}>
      {children}
    </Texto>
  );
}

const TEMAS: Tema[] = ['dark', 'light'];

/** A borda gira, e a sombra dela não: por isso são duas camadas. */
function Borda({ size, roda, quadro, pegada }: { size: 'sm' | 'md'; roda: number; quadro: SharedValue<Roda>; pegada: SharedValue<number> }) {
  const { claro } = useTema();
  const base = useBase();
  const lado = roda * (1 - 2 * P.borda);
  const gira = useAnimatedStyle(() => ({ transform: [{ rotate: `${P.comeco + quadro.get().pos * P.arco}deg` }] }));
  // Com a clara inteira, a escura some: as duas são lisas, e a de baixo apareceria na beira dos dentes.
  const clara = useAnimatedStyle(() => ({ opacity: claro.get() }));
  const escura = useAnimatedStyle(() => ({ opacity: claro.get() < 1 ? 1 : 0 }));
  return (
    <>
      <Relevo sombra={P.solta[size]} outra={P.pega[size]} quanto={pegada} raio={lado / 2} style={dentro(roda, P.borda + (0.5 - P.borda) * (1 - P.serrilha.vale / 100))} />
      <Animated.View style={[dentro(roda, P.borda), gira]}>
        {TEMAS.map((tema) => (
          <Animated.View key={tema} style={[StyleSheet.absoluteFill, tema === 'light' ? clara : escura]}>
            <Svg width={lado} height={lado} viewBox="0 0 200 200" style={estilos.solto} accessible={false}>
              <Path d={SERRILHA} fill={tokens.cor[tema][base[tema]]} />
            </Svg>
          </Animated.View>
        ))}
      </Animated.View>
    </>
  );
}

function Marca({ roda, quadro }: { roda: number; quadro: SharedValue<Roda> }) {
  const cor = useCorAnimada('primary', 'backgroundColor');
  const gira = useAnimatedStyle(() => ({ transform: [{ rotate: `${P.comeco + quadro.get().pos * P.arco}deg` }, { translateY: -P.marca.longe * roda }] }));
  return <Animated.View style={[noCentro(roda, P.marca), cor, gira]} />;
}

/** No meio da peça, de onde o giro o leva para o lugar. */
const noCentro = (roda: number, { largura, altura }: { largura: number; altura: number }) =>
  ({ position: 'absolute', width: largura * roda, height: altura * roda, left: ((1 - largura) * roda) / 2, top: ((1 - altura) * roda) / 2, borderRadius: (largura * roda) / 2 }) as const;

/** Os riscos em volta. As sombras deles são as do tema atual, sem passagem: têm um ou dois pontos. */
const Riscos = memo(function Riscos({ roda, quadro }: { roda: number; quadro: SharedValue<Roda> }) {
  const { cor } = useTema();
  const relevo = useCorAnimada('overlay', 'backgroundColor');
  const laranja = useCorAnimada('primary', 'backgroundColor');
  return RISCOS.map((_, i) => <Risco key={i} i={i} roda={roda} quadro={quadro} claridade={cor.reliefLight} sombra={cor.reliefShade} relevo={relevo} laranja={laranja} />);
});

type PropsDoRisco = { i: number; roda: number; quadro: SharedValue<Roda>; claridade: string; sombra: string; relevo: AnimatedStyle<ViewStyle>; laranja: AnimatedStyle<ViewStyle> };

/** Um sulco à frente da marca, um relevo atrás dela, laranja onde ela está. */
function Risco({ i, roda, quadro, claridade, sombra, relevo, laranja }: PropsDoRisco) {
  const { graus, x, y } = RISCOS[i]!;
  const raio = (P.risco.largura * roda) / 2;
  const luz = ({ desloca, borrao }: { desloca: number; borrao: number }, lado: 1 | -1, cor: string) => `${(lado * x * desloca).toFixed(2)}px ${(lado * y * desloca).toFixed(2)}px ${borrao}px ${cor}`;
  const escura = luz(P.luz.escura, 1, sombra);
  const cheio = useAnimatedStyle(() => ({ opacity: ENCHE(quadro.get().cheio[i] ?? 0) }));
  const aceso = useAnimatedStyle(() => ({ opacity: quadro.get().calor[i] ?? 0 }));
  return (
    <View style={[noCentro(roda, P.risco), { transform: [{ rotate: `${graus}deg` }, { translateY: -P.risco.longe * roda }] }]}>
      <View style={[StyleSheet.absoluteFill, { borderRadius: raio, boxShadow: `inset ${luz(P.luz.sulco, 1, sombra)}, inset ${luz(P.luz.sulco, -1, claridade)}` }]} />
      <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: raio, boxShadow: `${luz(P.luz.clara, -1, claridade)}, ${escura}` }, relevo, cheio]} />
      <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: raio, boxShadow: escura }, laranja, aceso]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { flexGrow: 0, flexShrink: 0 },
  poco: { alignItems: 'center', justifyContent: 'center' },
  numero: { fontVariant: ['tabular-nums'], textAlign: 'center' },
  ponta: { position: 'absolute' },
  solto: { overflow: 'visible' },
});
