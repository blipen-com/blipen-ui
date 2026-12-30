import { Fragment, useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, GestureStateManager, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedProps, useAnimatedStyle, useDerivedValue, useSharedValue, type DerivedValue, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import type { NomeDoIcone } from '../base/icones';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, FLUTUA, useCorAnimada, useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { useBate } from '../base/toque';
import { caminho } from '../base/traco';
import { useTextos } from '../idiomas/i18n';
import { duracao, escreveHora } from '../interno/contasDoDia';
import { brilho, comeco, curta, DIA, emFaixa, emHora, horaCheia, limita, volta } from '../interno/contasDosApps';
import { Relevo } from '../interno/Relevo';
import { Rola } from '../interno/Rola';
import { cresceAte, LetraFixa, Texto } from '../interno/Texto';
import { useAnda } from '../interno/useAnda';
import { useValor } from '../interno/useValor';
import { Icon } from './Icon';

const P = pecas.TimeRange;
const A = pecas.Apps;
const R = P.regua;
const M = P.relogio;
const PathAnimado = Animated.createAnimatedComponent(Path);
const RISCOS = Array.from({ length: DIA / P.risco + 1 }, (_, i) => i * P.risco);
/** A largura média de um algarismo da Inter, com o ":" junto, em relação ao tamanho dele. */
const ALGARISMO = 0.6;

export type TimeRangeValue = { /** "22:00", em 24 horas. */ start: string; /** Antes do começo, é no dia seguinte. */ end: string };
export type TimeRangeProps = {
  value?: TimeRangeValue;
  defaultValue?: TimeRangeValue;
  /** Chamada a cada passo do arrasto. */
  onChange?: (value: TimeRangeValue) => void;
  /** Uma régua ou um mostrador de 24 horas. */
  variant?: 'ruler' | 'clock';
  /** Para que serve o horário: "Horário de silêncio". */
  label: string;
  /** Sem ele, "Começa". */
  startLabel?: string;
  /** Sem ele, "Termina". */
  endLabel?: string;
  startIcon?: NomeDoIcone;
  endIcon?: NomeDoIcone;
  /** De quantos em quantos minutos ele anda. */
  step?: number;
  /** O menor tempo entre as duas pontas, em minutos. */
  min?: number;
  disabled?: boolean;
  /** Escreve a hora. Sem ela, o formato do idioma em uso. */
  format?: (time: string) => string;
  style?: StyleProp<ViewStyle>;
};

type Ponta = 'a' | 'b';
type Pega = Ponta | 'ab';
type Miolo = {
  a: number;
  n: number;
  step: number;
  min: number;
  max: number;
  muda: (a: number, n: number) => void;
  disabled: boolean;
  pontas: readonly { q: Ponta; nome: string; icone: NomeDoIcone }[];
  escreve: (min: number) => { relogio: string; turno?: string };
};
const junta = ({ relogio, turno }: { relogio: string; turno?: string }) => (turno ? `${relogio} ${turno}` : relogio);

/** Um horário de início e um de fim, no mesmo desenho. */
export function TimeRange({ value, defaultValue = { start: '22:00', end: '07:00' }, onChange, variant = 'ruler', label, startLabel, endLabel, startIcon = 'moon', endIcon = 'sun', step = 30, min = 60, disabled = false, format, style }: TimeRangeProps) {
  const { t, locale } = useTextos();
  const [v, setV] = useValor(value, defaultValue, onChange);
  const { a, n } = emFaixa(v);
  const Peca = variant === 'clock' ? Relogio : Regua;
  return (
    <View accessibilityLabel={label} style={[style, disabled && { opacity: P.desligado }]}>
      <Peca
        a={a}
        n={n}
        step={step}
        min={Math.min(DIA - step, Math.max(step, min))}
        max={DIA - step}
        disabled={disabled}
        muda={(x, y) => {
          const novo = { start: emHora(x), end: emHora(x + y) };
          if (novo.start !== emHora(a) || novo.end !== emHora(a + n)) setV(novo);
        }}
        escreve={(m) => (format ? { relogio: format(emHora(m)) } : escreveHora(volta(m), locale))}
        pontas={[
          { q: 'a', nome: startLabel ?? t('aui.range.start'), icone: startIcon },
          { q: 'b', nome: endLabel ?? t('aui.range.end'), icone: endIcon },
        ]}
      />
    </View>
  );
}

/** O desenho corre atrás do valor, que anda aos saltos: a bolinha desliza. No círculo, vai pelo lado mais perto. */
function useSegue(alvo: number, noCirculo = false): SharedValue<number> {
  const { quieto } = useTema();
  const valor = useSharedValue(alvo);
  const fim = useRef(alvo);
  useEffect(() => {
    const novo = noCirculo ? fim.current + curta(alvo - fim.current) : alvo;
    if (novo === fim.current) return;
    fim.current = novo;
    valor.set(anima(novo, P.segue, quieto));
  }, [alvo, noCirculo, quieto, valor]);
  return valor;
}

type Medida = {
  /** Onde está o dedo, em minutos. */
  onde: (x: number, y: number) => number;
  /** A distância entre dois pontos. */
  falta: (de: number, em: number) => number;
  /** Quantos minutos em volta da bolinha ainda são dela. */
  raio: number;
  /** O dedo está em um lugar que vale? */
  vale?: (x: number, y: number) => boolean;
};
/** As duas pontas e o gesto. `regua` prende a faixa entre as pontas da régua. */
function useFaixa({ a, n, regua = false, step, min, max, muda, disabled }: Pick<Miolo, 'a' | 'n' | 'step' | 'min' | 'max' | 'muda' | 'disabled'> & { regua?: boolean }, { onde, falta, raio, vale }: Medida, foraDele?: { centro: number; de: number; ate: number }) {
  const { aoUsar } = useFuncoes();
  const bate = useBate();
  const [pega, setPega] = useState<Pega | null>(null);
  const g = useRef<{ q: Pega; a: number; n: number; x: number; soma: number } | null>(null);
  const poe = (q: Pega, de: { a: number; n: number }, quanto: number) => {
    let { a: x, n: y } = de;
    let d = Math.round(quanto / step) * step;
    if (q === 'a') {
      d = limita(d, y - max, y - min);
      if (regua) d = Math.max(d, -x);
      x += d;
      y -= d;
    } else if (q === 'b') {
      d = limita(d, min - y, max - y);
      if (regua) d = Math.min(d, DIA - x - y);
      y += d;
    } else {
      if (regua) d = limita(d, -x, DIA - x - y);
      x += d;
    }
    if (x !== a || y !== n) bate('passo');
    muda(x, y);
  };
  const desce = (px: number, py: number) => {
    aoUsar?.();
    const x = onde(px, py);
    const [da, db] = [falta(a, x), falta(a + n, x)];
    const perto: Ponta = Math.abs(da) <= Math.abs(db) ? 'a' : 'b';
    const d = perto === 'a' ? da : db;
    const naBola = Math.abs(d) <= raio;
    const dentro = regua ? x > a && x < a + n : volta(x - a) < n;
    const q: Pega = naBola || !dentro ? perto : 'ab';
    g.current = { q, a, n, x, soma: naBola || q === 'ab' ? 0 : d };
    setPega(q);
    if (g.current.soma) poe(q, g.current, g.current.soma);
  };
  const anda = (px: number, py: number) => {
    const s = g.current;
    if (!s || (vale && !vale(px, py))) return;
    const x = onde(px, py);
    s.soma += falta(s.x, x);
    s.x = x;
    poe(s.q, s, s.soma);
  };
  const larga = () => {
    g.current = null;
    setPega(null);
  };
  const gesto = usePanGesture({
    enabled: !disabled,
    minDistance: 0,
    maxPointers: 1,
    // No mostrador, só o anel pega: no meio e nos cantos o dedo é da tela.
    onTouchesDown: ({ handlerTag, allTouches: [dedo] }) => {
      'worklet';
      if (!foraDele || !dedo) return;
      const d = Math.hypot(dedo.x - foraDele.centro, dedo.y - foraDele.centro);
      if (d < foraDele.de || d > foraDele.ate) GestureStateManager.fail(handlerTag);
    },
    onBegin: ({ x, y }) => {
      'worklet';
      scheduleOnRN(desce, x, y);
    },
    onUpdate: ({ x, y }) => {
      'worklet';
      scheduleOnRN(anda, x, y);
    },
    onFinalize: () => {
      'worklet';
      scheduleOnRN(larga);
    },
  });
  /** Para o leitor de tela: cada ponta se ajusta sozinha, um passo por vez. */
  const passo = (q: Ponta, lado: number) => poe(q, { a, n }, lado * step);
  return { pega, gesto, passo };
}

type PropsDaBola = { nome: string; valor: string; icone: NomeDoIcone; pega: boolean; disabled: boolean; onPasso: (lado: number) => void; lugar: DerivedValue<{ x: number; y: number }> };
function Bola({ nome, valor, icone, pega, disabled, onPasso, lugar }: PropsDaBola) {
  const { quieto } = useTema();
  const cresce = useAnda(pega ? P.bola.pega : 1, A.padrao, quieto);
  const fica = useAnimatedStyle(() => ({ transform: [{ translateX: lugar.get().x }, { translateY: lugar.get().y }, { scale: cresce.get() }] }));
  return (
    <Animated.View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={nome}
      accessibilityValue={{ text: valor }}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={({ nativeEvent: { actionName } }) => {
        if (!disabled) onPasso(actionName === 'increment' ? 1 : -1);
      }}
      style={[estilos.bola, fica]}
    >
      <Base cor={FLUTUA}>
        <Relevo sombra="knob" fundo="overlay" raio={P.bola.tamanho / 2} style={StyleSheet.absoluteFill} />
        <Icon name={icone} size={P.bola.icone} color="accent" />
      </Base>
    </Animated.View>
  );
}

/** Um risco da escala: aceso entre as duas pontas, e maior bem em cima delas. */
function Risco({ aceso, style }: { aceso: number | null; style: StyleProp<ViewStyle> }) {
  const { quieto } = useTema();
  const apagado = useCorAnimada('borderStrong', 'backgroundColor');
  const laranja = useCorAnimada('primary', 'backgroundColor');
  const liga = useAnda(aceso === null ? 0 : 1, A.padrao, quieto);
  const forca = useAnda(aceso ?? 1, A.padrao, quieto);
  const some = useAnimatedStyle(() => ({ opacity: 1 - liga.get() }));
  const surge = useAnimatedStyle(() => ({ opacity: liga.get() * forca.get() }));
  return (
    <View style={style}>
      <Animated.View style={[StyleSheet.absoluteFill, estilos.risco, apagado, some]} />
      <Animated.View style={[StyleSheet.absoluteFill, estilos.risco, laranja, surge]} />
    </View>
  );
}

const useMarcada = () => {
  const { t, locale } = useTextos();
  return (min: number) => {
    const { hora, turno } = horaCheia(min, locale);
    return turno ? `${hora}${turno}` : t('aui.range.hour', { hour: hora });
  };
};

type PropsDaHora = { min: number; escrita: { relogio: string; turno?: string }; medidas: { fontSize: number; lineHeight: number; fontWeight: '700'; letterSpacing: number }; teto?: number };
/** As duas horas têm sempre o mesmo tamanho: o que a mais longa ainda deixa caber. */
function tetoDasHoras(largura: number, fontSize: number, horas: readonly { relogio: string; turno?: string }[]) {
  const letras = Math.max(...horas.map(({ relogio, turno }) => relogio.length * ALGARISMO + (turno ? P.miudo * (turno.length + 1) : 0)));
  return largura > 0 ? Math.max(1, cresceAte(largura, fontSize, letras)) : undefined;
}
/** A hora grande, que rola ao mudar. "AM" e "PM" vêm pequenos ao lado. */
function Hora({ min, escrita: { relogio, turno }, medidas, teto }: PropsDaHora) {
  return (
    <Rola v={volta(min)} volta={DIA} chave={junta({ relogio, turno })}>
      <View style={estilos.hora}>
        <Texto medidas={medidas} maxFontSizeMultiplier={teto} numberOfLines={1} style={estilos.algarismos}>
          {relogio}
        </Texto>
        {turno ? (
          <Texto medidas={{ fontSize: medidas.fontSize * P.miudo, lineHeight: medidas.lineHeight, fontWeight: '600', letterSpacing: 0 }} maxFontSizeMultiplier={teto}>
            {` ${turno}`}
          </Texto>
        ) : null}
      </View>
    </Rola>
  );
}

function Regua({ a, n, pontas, escreve, ...f }: Miolo) {
  const { locale } = useTextos();
  const marcada = useMarcada();
  const [r0, setR0] = useState(() => comeco(a, n));
  const r = volta(a - r0) + n <= DIA ? r0 : comeco(a, n);
  if (r !== r0) setR0(r);
  const x = volta(a - r);
  const [toda, setToda] = useState(0);
  const largura = Math.max(0, toda - 2 * R.lados);
  const { pega, gesto, passo } = useFaixa({ ...f, a: x, n, regua: true, muda: (i, m) => f.muda(r + i, m) }, {
    onde: (px) => (largura ? ((px - R.lados) / largura) * DIA : 0),
    falta: (de, em) => em - de,
    raio: largura ? (tokens.medida.touchTarget / 2 / largura) * DIA : 0,
  });
  const sa = useSegue(x);
  const sb = useSegue(x + n);
  const lugares = {
    a: useDerivedValue(() => ({ x: (sa.get() / DIA) * largura - P.bola.tamanho / 2, y: R.meio - P.bola.tamanho / 2 })),
    b: useDerivedValue(() => ({ x: (sb.get() / DIA) * largura - P.bola.tamanho / 2, y: R.meio - P.bola.tamanho / 2 })),
  };
  const traco = useAnimatedStyle(() => ({ width: ((sb.get() - sa.get()) / DIA) * largura, transform: [{ translateX: (sa.get() / DIA) * largura }] }));
  const valor = { a, b: a + n };
  const total = duracao(n, locale);
  const cabe = (toda - 2 * R.vao - total.length * R.dura.fontSize * ALGARISMO) / 2;
  const teto = tetoDasHoras(cabe, R.hora.fontSize, [escreve(valor.a), escreve(valor.b)]);
  return (
    <View onLayout={(e) => setToda(e.nativeEvent.layout.width)}>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={estilos.horas}>
        {pontas.map(({ q, nome }) => (
          <Fragment key={q}>
            {q === 'b' ? (
              <Texto medidas={R.dura} cor="muted" style={estilos.dura}>
                {total}
              </Texto>
            ) : null}
            <View style={[estilos.ponta, q === 'b' && estilos.fim]}>
              <Texto medidas={R.nome} cor="muted">
                {nome}
              </Texto>
              <Hora min={valor[q]} escrita={escreve(valor[q])} medidas={R.hora} teto={teto} />
            </View>
          </Fragment>
        ))}
      </View>
      <GestureDetector gesture={gesto}>
        <View collapsable={false} style={estilos.toque}>
          <Relevo sombra="inset" raio={R.sulco.altura / 2} style={estilos.sulco} />
          <View style={estilos.dia}>
            <Animated.View pointerEvents="none" style={[estilos.traco, useCorAnimada('primary', 'backgroundColor'), traco]} />
            {largura > 0 ? (
              <LetraFixa value>
                <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={StyleSheet.absoluteFill}>
                  {RISCOS.map((m) => {
                    const T = m === x || m === x + n ? R.ponta : R.risco;
                    return <Risco key={m} aceso={brilho(m - x, n)} style={{ position: 'absolute', top: R.risco.cima, left: (m / DIA) * largura - T.largura / 2, width: T.largura, height: T.altura }} />;
                  })}
                  {[0, 1, 2, 3, 4].map((i) => {
                    const m = (i * DIA) / 4;
                    const aceso = m >= x && m <= x + n;
                    return (
                      <View key={m} style={[estilos.nome, { left: (m / DIA) * largura - largura / 8, width: largura / 4 }]}>
                        <Texto medidas={{ ...R.marca, fontWeight: aceso ? R.marca.aceso : '400' }} cor={aceso ? 'ink' : 'muted'}>
                          {marcada(r + m)}
                        </Texto>
                      </View>
                    );
                  })}
                </View>
              </LetraFixa>
            ) : null}
            {largura > 0
              ? pontas.map(({ q, nome, icone }) => (
                  <Bola key={q} nome={nome} valor={junta(escreve(valor[q]))} icone={icone} pega={pega === q || pega === 'ab'} disabled={f.disabled} onPasso={(lado) => passo(q, lado)} lugar={lugares[q]} />
                ))
              : null}
          </View>
        </View>
      </GestureDetector>
    </View>
  );
}

/** O mostrador é desenhado para 280 de lado e encolhe com a tela. */
function Relogio(props: Miolo) {
  const [largura, setLargura] = useState(0);
  const lado = Math.min(largura, M.tamanho);
  return (
    <View onLayout={(e) => setLargura(e.nativeEvent.layout.width)} style={estilos.noMeio}>
      {lado > 0 ? <Mostrador {...props} lado={lado} /> : null}
    </View>
  );
}
function Mostrador({ a, n, pontas, escreve, lado, ...f }: Miolo & { lado: number }) {
  const { cor } = useTema();
  const { locale } = useTextos();
  const marcada = useMarcada();
  const z = lado / M.tamanho;
  const centro = lado / 2;
  const longe = (x: number, y: number) => Math.hypot(x - centro, y - centro) / centro;
  const { pega, gesto, passo } = useFaixa(
    { ...f, a, n },
    {
      onde: (x, y) => (Math.atan2(x - centro, centro - y) / (2 * Math.PI)) * DIA,
      falta: (de, em) => curta(em - de),
      raio: M.toque.bola,
      vale: (x, y) => longe(x, y) > M.toque.perde,
    },
    { centro, de: M.toque.de * centro, ate: M.toque.ate * centro },
  );
  const sa = useSegue(a, true);
  const sn = useSegue(n);
  const raio = M.raio * z;
  const arco = useAnimatedProps(() => ({ d: caminho(sa.get() / DIA, sn.get() / DIA, centro, raio) }));
  const lugares = {
    a: useDerivedValue(() => {
      const g = (sa.get() / DIA) * 2 * Math.PI;
      return { x: centro + raio * Math.sin(g) - P.bola.tamanho / 2, y: centro - raio * Math.cos(g) - P.bola.tamanho / 2 };
    }),
    b: useDerivedValue(() => {
      const g = ((sa.get() + sn.get()) / DIA) * 2 * Math.PI;
      return { x: centro + raio * Math.sin(g) - P.bola.tamanho / 2, y: centro - raio * Math.cos(g) - P.bola.tamanho / 2 };
    }),
  };
  const valor = { a, b: a + n };
  const letra = limita(lado * M.hora.parte, M.hora.menor, M.hora.maior);
  const medidas = { fontSize: letra, lineHeight: letra, fontWeight: M.hora.fontWeight, letterSpacing: letra * M.hora.espaco };
  const dentro = lado * (1 - 2 * M.meio);
  const teto = tetoDasHoras(dentro - 4 * M.hora.vao - P.bola.icone, letra, [escreve(valor.a), escreve(valor.b)]);
  const redondo = (parte: number) => ({ position: 'absolute', top: lado * parte, right: lado * parte, bottom: lado * parte, left: lado * parte }) as const;
  const caixa = 2 * lado * M.prato;
  return (
    <GestureDetector gesture={gesto}>
      <View collapsable={false} style={[estilos.mostrador, { width: lado, height: lado }]}>
        <Relevo sombra="dialKnob" raio={lado} style={redondo(M.prato)} />
        <Relevo sombra="inset" raio={lado} style={redondo(M.sulco)} />
        <LetraFixa value>
          <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={StyleSheet.absoluteFill}>
            {RISCOS.slice(0, -1).map((m) => {
              const o = brilho(volta(m - a), n);
              if (m % 360 === 0) {
                const g = (m / DIA) * 2 * Math.PI;
                return (
                  <View key={m} style={[estilos.numero, { width: caixa, height: caixa, left: centro + M.nomes * z * Math.sin(g) - caixa / 2, top: centro - M.nomes * z * Math.cos(g) - caixa / 2 }]}>
                    <Texto medidas={{ fontSize: M.marca.fontSize, lineHeight: R.marca.lineHeight, fontWeight: o === null ? M.marca.fontWeight : M.marca.aceso }} cor={o === null ? 'muted' : 'ink'}>
                      {marcada(m)}
                    </Texto>
                  </View>
                );
              }
              const T = m === volta(a) || m === volta(a + n) ? M.ponta : M.risco;
              const alto = (T.ate - T.de + T.grosso) * z;
              return <Risco key={m} aceso={o} style={{ position: 'absolute', left: centro - T.grosso / 2, top: centro - alto / 2, width: T.grosso, height: alto, transform: [{ rotate: `${(m / DIA) * 360}deg` }, { translateY: (-(T.ate + T.de) / 2) * z }] }} />;
            })}
          </View>
        </LetraFixa>
        <Svg width={lado} height={lado} style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
          <PathAnimado fill="none" stroke={cor.primary} strokeWidth={M.grosso * z} strokeLinecap="round" animatedProps={arco} />
        </Svg>
        <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[redondo(M.meio), estilos.meio]}>
          <Relevo sombra="raisedSm" raio={dentro / 2} style={StyleSheet.absoluteFill} />
          {pontas.map(({ q, icone }) => (
            <View key={q} style={estilos.linha}>
              <Icon name={icone} size={P.bola.icone} color={pega === q ? 'accent' : 'muted'} />
              <Hora min={valor[q]} escrita={escreve(valor[q])} medidas={medidas} teto={teto} />
            </View>
          ))}
          <Texto medidas={M.dura} cor="muted" maxFontSizeMultiplier={Math.max(1, cresceAte(dentro / 2, M.dura.fontSize, duracao(n, locale).length * ALGARISMO))}>
            {duracao(n, locale)}
          </Texto>
        </View>
        {pontas.map(({ q, nome, icone }) => (
          <Bola key={q} nome={nome} valor={junta(escreve(valor[q]))} icone={icone} pega={pega === q || pega === 'ab'} disabled={f.disabled} onPasso={(lado_) => passo(q, lado_)} lugar={lugares[q]} />
        ))}
      </View>
    </GestureDetector>
  );
}

const estilos = StyleSheet.create({
  // O dia corre da esquerda para a direita em todos os idiomas, como um relógio.
  toque: { direction: 'ltr', height: R.altura, paddingHorizontal: R.lados },
  sulco: { position: 'absolute', top: R.sulco.cima, left: 0, right: 0, height: R.sulco.altura },
  dia: { flex: 1 },
  traco: { position: 'absolute', left: 0, top: R.traco.cima, height: R.traco.altura, borderRadius: R.traco.altura / 2 },
  risco: { borderRadius: R.risco.largura / 2 },
  nome: { position: 'absolute', top: R.marca.cima, alignItems: 'center' },
  horas: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: R.vao, marginBottom: R.baixo },
  ponta: { flex: 1, gap: R.entre, alignItems: 'flex-start' },
  fim: { alignItems: 'flex-end' },
  dura: { paddingBottom: R.dura.baixo },
  hora: { flexDirection: 'row', alignItems: 'baseline' },
  algarismos: { fontVariant: ['tabular-nums'] },
  bola: { position: 'absolute', top: 0, left: 0, width: P.bola.tamanho, height: P.bola.tamanho, alignItems: 'center', justifyContent: 'center' },
  noMeio: { alignItems: 'center' },
  mostrador: { direction: 'ltr' },
  numero: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  meio: { alignItems: 'center', justifyContent: 'center', gap: M.vao },
  linha: { flexDirection: 'row', alignItems: 'center', gap: M.hora.vao },
});
