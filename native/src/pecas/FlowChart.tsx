import { useState } from 'react';
import { I18nManager, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { tokens, type NomeDaCor } from '../base/tokens';
import { useBate } from '../base/toque';
import { useTextos } from '../idiomas/i18n';
import { escreveNumero, limita, mistura, tinha } from '../interno/contasDosApps';
import { frase } from '../interno/frase';
import { CamadaDoEstado } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Rola } from '../interno/Rola';
import { Sulco, useLugares } from '../interno/Sulco';
import { cresceAte, LetraFixa, Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useAnuncia } from '../interno/useAnuncia';
import { entre } from '../interno/useCorEntre';
import { useValor } from '../interno/useValor';
import { IconButton } from './IconButton';

const P = pecas.FlowChart;
const A = pecas.Apps;
/** Uma cor para cada lado, sempre com o nome escrito. */
const COR = { in: 'teal', out: 'red' } as const satisfies Record<string, NomeDaCor>;
/** O que o dedo anda antes de passar pelos períodos. */
const FOLGA = 10;
/** A largura média de um algarismo da Inter, em relação ao tamanho dele. */
const ALGARISMO = 0.62;

export type FlowChartPeriod = {
  id?: string;
  /** Curto, embaixo da barra: "Dez". */
  label: string;
  /** Por extenso, na frase: "dezembro". */
  name?: string;
  in: number;
  out: number;
  /** O que se tinha no começo. Sem ele, a conta vem dos períodos anteriores. */
  opening?: number;
};
export type FlowChartProps = {
  /** De dois a seis, do mais antigo ao mais novo. */
  periods: readonly FlowChartPeriod[];
  /** Barras lado a lado, uma para cada lado do zero, ou do que se tinha ao que ficou. */
  variant?: 'pairs' | 'mirror' | 'bridge';
  /** O `id` do período em destaque; sem `id`, o `label`. */
  value?: string;
  /** Sem ele, começa no último. */
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Em "bridge": o que se tinha antes do primeiro período. */
  opening?: number;
  /** O nome do gráfico para o leitor de tela. */
  label: string;
  format?: (value: number) => string;
  /** Em "bridge": o número em cima da barra, bem curto. */
  formatShort?: (value: number) => string;
  style?: StyleProp<ViewStyle>;
};
type Miolo = { periods: readonly FlowChartPeriod[]; i: number; escolhe: (k: number) => void; format: (n: number) => string };

const idDe = (x: FlowChartPeriod) => x.id ?? x.label;
const resultado = (s: number) => (s < 0 ? 'aui.flow.short' : s > 0 ? 'aui.flow.left' : 'aui.flow.even');

/** Entradas e saídas de cada período. Começa no último. */
export function FlowChart({ periods, variant = 'pairs', value, defaultValue, onChange, opening = 0, label, format, formatShort, style }: FlowChartProps) {
  const { t, formatNumber } = useTextos();
  const [v, setV] = useValor<string | undefined>(value, defaultValue, (id) => (id === undefined ? undefined : onChange?.(id)));
  const qual = periods.findIndex((x) => idDe(x) === v);
  const i = qual < 0 ? periods.length - 1 : qual;
  const escreve = format ?? escreveNumero(formatNumber);
  const comum: Miolo = { periods, i, format: escreve, escolhe: (k) => periods[k] && k !== i && setV(idDe(periods[k])) };
  return (
    <View accessibilityLabel={label} style={[estilos.base, style]}>
      {!periods.length ? (
        <Texto medidas={pecas.ShareChart.diz} cor="muted" style={estilos.noMeio}>
          {t('aui.trend.empty')}
        </Texto>
      ) : variant === 'bridge' ? (
        <Ponte {...comum} curto={formatShort ?? escreve} opening={opening} />
      ) : (
        <Colunas {...comum} espelho={variant === 'mirror'} />
      )}
    </View>
  );
}

const Pintado = ({ cor, style }: { cor: NomeDaCor; style: ViewStyle }) => <Animated.View style={[style, useCorAnimada(cor, 'backgroundColor')]} />;

function Saldo({ x, format }: { x: FlowChartPeriod; format: (n: number) => string }) {
  const { t, formatNumber } = useTextos();
  const [largura, setLargura] = useState(0);
  const s = x.in - x.out;
  const parte = x.in > 0 && s !== 0 ? formatNumber(Math.abs(s) / x.in, { style: 'percent', maximumFractionDigits: 0 }) : null;
  const escrito = format(Math.abs(s));
  const V = P.saldo.valor;
  // O valor não se parte em duas linhas, e os dois ficam do mesmo tamanho.
  const L = P.lados;
  const cabe = (largura - L.vao) / 2 - L.inicio - L.fim;
  const teto = cabe > 0 ? Math.max(1, cresceAte(cabe, L.valor.fontSize, Math.max(format(x.in).length, format(x.out).length) * ALGARISMO)) : undefined;
  return (
    <View style={estilos.saldo} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      <View style={estilos.saldoAlto}>
        <Texto medidas={P.saldo.nome} cor="muted">
          {t(resultado(s), { name: x.name ?? x.label })}
        </Texto>
        <Rola v={s} chave={escrito}>
          <Texto medidas={V} cor={s < 0 ? 'danger' : 'ink'} numberOfLines={1} maxFontSizeMultiplier={largura ? Math.max(1, cresceAte(largura, V.fontSize, escrito.length * ALGARISMO)) : undefined} style={estilos.algarismos}>
            {escrito}
          </Texto>
        </Rola>
        {/* A linha fica, mesmo vazia: o que vem embaixo não pula ao trocar de período. */}
        <Texto medidas={P.saldo.nome} cor="muted" style={estilos.algarismos}>
          {parte ? t(s < 0 ? 'aui.flow.shortPart' : 'aui.flow.leftPart', { percent: parte }) : ' '}
        </Texto>
      </View>
      <View style={estilos.lados}>
        {(['in', 'out'] as const).map((k) => (
          <Relevo key={k} sombra="insetSm" raio={P.lados.raio} style={estilos.lado}>
            <View accessible accessibilityLabel={`${t(`aui.flow.${k}`)}: ${format(x[k])}`} style={estilos.ladoDentro}>
              <View style={estilos.ladoNome}>
                <Pintado cor={COR[k]} style={estilos.ponto} />
                <Texto medidas={P.lados.nome} cor="muted">
                  {t(`aui.flow.${k}`)}
                </Texto>
              </View>
              <Rola v={x[k]} chave={format(x[k])}>
                <Texto medidas={L.valor} numberOfLines={1} maxFontSizeMultiplier={teto} style={estilos.algarismos}>
                  {format(x[k])}
                </Texto>
              </Rola>
            </View>
          </Relevo>
        ))}
      </View>
    </View>
  );
}

/** Tocar em um período ou passar o dedo por eles. */
function Colunas({ periods, i, escolhe, format, espelho }: Miolo & { espelho: boolean }) {
  const { t } = useTextos();
  const { aoUsar } = useFuncoes();
  const bate = useBate();
  const [largura, setLargura] = useState(0);
  const { lugares, mede } = useLugares();
  const n = periods.length;
  const topo = Math.max(1e-9, ...periods.flatMap((x) => [x.in, x.out]));
  const passa = (x: number) => {
    aoUsar?.();
    const daqui = I18nManager.isRTL ? largura - x : x;
    if (!largura) return;
    const k = limita(Math.floor((daqui / largura) * n), 0, n - 1);
    if (k !== i) bate('passo');
    escolhe(k);
  };
  const gesto = usePanGesture({
    activeOffsetX: [-FOLGA, FOLGA],
    failOffsetY: [-FOLGA, FOLGA],
    maxPointers: 1,
    onUpdate: ({ x }) => {
      'worklet';
      scheduleOnRN(passa, x);
    },
  });
  const coluna = (largura - (n - 1) * P.coluna.entre) / n;
  return (
    <>
      <Saldo x={periods[i]!} format={format} />
      <GestureDetector gesture={gesto}>
        <View collapsable={false} accessibilityLabel={t('aui.flow.periods')} style={estilos.colunas} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
          <Sulco alvo={lugares[idDe(periods[i]!)]} raio={P.coluna.raio} />
          {periods.map((x, k) => {
            const s = x.in - x.out;
            const nome = x.name ?? x.label;
            const dito = `${nome}: ${t('aui.flow.in')} ${format(x.in)}, ${t('aui.flow.out')} ${format(x.out)}. ${t(resultado(s), { name: nome })}${s ? `: ${format(Math.abs(s))}` : ''}`;
            return (
              <View key={idDe(x)} style={estilos.coluna} onLayout={mede(idDe(x))}>
                <Toque aperta={A.aperta} raio={P.coluna.raio} afasta={-pecas.foco.grosso} accessibilityLabel={dito} accessibilityState={{ selected: k === i }} onPress={() => escolhe(k)}>
                  {(apertada) => (
                    <>
                      <CamadaDoEstado aparece={apertada}>
                        <Relevo sombra="insetSm" raio={P.coluna.raio} style={StyleSheet.absoluteFill} />
                      </CamadaDoEstado>
                      <View style={estilos.colunaDentro}>
                        <Par x={x} topo={topo} uso={k === i} espelho={espelho} largura={coluna} />
                        <Texto medidas={k === i ? { ...P.coluna.nome, fontWeight: P.coluna.forte } : P.coluna.nome} cor={k === i ? 'ink' : 'muted'} numberOfLines={1} maxFontSizeMultiplier={coluna > 0 ? Math.max(1, cresceAte(coluna, P.coluna.nome.fontSize, x.label.length * ALGARISMO)) : undefined}>
                          {x.label}
                        </Texto>
                      </View>
                    </>
                  )}
                </Toque>
              </View>
            );
          })}
        </View>
      </GestureDetector>
      {espelho ? (
        <View style={estilos.chave}>
          <Pintado cor="ink" style={estilos.chaveMarca} />
          <Texto medidas={P.chave} cor="muted">
            {t('aui.flow.balance')}
          </Texto>
        </View>
      ) : null}
    </>
  );
}
function Par({ x, topo, uso, espelho, largura }: { x: FlowChartPeriod; topo: number; uso: boolean; espelho: boolean; largura: number }) {
  const M = espelho ? P.espelho : P.pares;
  const larga = limita(largura * M.barra.parte, 0, M.barra.maximo);
  const alto = espelho ? (M.altura - P.pares.vao) / 2 : M.altura;
  const barra = (k: 'in' | 'out') => <Barra cor={COR[k]} alto={(alto * x[k]) / topo} largura={larga} uso={uso} paraBaixo={espelho && k === 'out'} />;
  if (!espelho) {
    return (
      <View style={estilos.par}>
        {barra('in')}
        {barra('out')}
      </View>
    );
  }
  return (
    <View style={estilos.espelho}>
      <View style={estilos.deCima}>{barra('in')}</View>
      <View style={estilos.deBaixo}>{barra('out')}</View>
      <Marca lugar={(M.altura / 2) * (1 - (x.in - x.out) / topo)} largura={limita(largura * P.marca.parte, 0, P.marca.maximo)} uso={uso} />
    </View>
  );
}
function Barra({ cor, alto, largura, uso, paraBaixo }: { cor: NomeDaCor; alto: number; largura: number; uso: boolean; paraBaixo: boolean }) {
  const { quieto } = useTema();
  const B = P.barra;
  const h = useAnda(Math.max(B.menor, alto), A.anda, quieto);
  const forca = useAnda(uso ? 1 : B.fraca, A.calmo, quieto);
  const cresce = useAnimatedStyle(() => ({ height: h.get(), opacity: forca.get() }));
  const [cima, baixo] = paraBaixo ? [B.pe, B.ponta] : [B.ponta, B.pe];
  return <Animated.View style={[{ width: largura, borderTopLeftRadius: cima, borderTopRightRadius: cima, borderBottomLeftRadius: baixo, borderBottomRightRadius: baixo }, useCorAnimada(cor, 'backgroundColor'), cresce]} />;
}
/** O que sobrou ou faltou: um risco por cima das barras. */
function Marca({ lugar, largura, uso }: { lugar: number; largura: number; uso: boolean }) {
  const { quieto } = useTema();
  const M = P.marca;
  const y = useAnda(lugar - M.altura / 2 - M.beira, A.anda, quieto);
  const forca = useAnda(uso ? 1 : M.fraca, A.calmo, quieto);
  const anda = useAnimatedStyle(() => ({ opacity: forca.get(), transform: [{ translateY: y.get() }] }));
  const beira = useCorAnimada('page', 'backgroundColor');
  const risco = useCorAnimada('ink', 'backgroundColor');
  return (
    <View pointerEvents="none" style={estilos.camadaDaMarca}>
      <Animated.View style={[estilos.beira, beira, anda]}>
        <Animated.View style={[{ width: largura, height: M.altura, borderRadius: M.altura / 2 }, risco]} />
      </Animated.View>
    </View>
  );
}

/* ---------- Ponte ---------- */
function Ponte({ periods, i, escolhe, format, curto, opening }: Miolo & { curto: (n: number) => string; opening: number }) {
  const { t } = useTextos();
  const [largura, setLargura] = useState(0);
  const x = periods[i]!;
  const de = tinha(periods, opening)[i]!;
  const alto = de + x.in;
  const ficou = alto - x.out;
  const nome = x.name ?? x.label;
  const chao = Math.min(0, de, ficou);
  const teto = Math.max(alto, de, 0);
  const p = (n: number) => ((n - chao) / (teto - chao || 1)) * P.ponte.altura;
  const barras = [
    { k: 'had', a: 0, b: de, liga: de, valor: de, sinal: '' },
    { k: 'in', a: de, b: alto, liga: alto, valor: x.in, sinal: '+' },
    { k: 'out', a: alto, b: ficou, liga: ficou, valor: x.out, sinal: '−' },
    { k: 'has', a: 0, b: ficou, liga: null, valor: ficou, sinal: '' },
  ] as const;
  const coluna = largura / barras.length;
  const diferenca = format(Math.abs(ficou - de));
  const fim = ficou === de ? 'aui.flow.same' : ficou > de ? 'aui.flow.more' : 'aui.flow.less';
  useAnuncia(`${nome}. ${t(fim, { amount: diferenca })}`);
  const D = pecas.ShareChart.diz;
  return (
    <>
      <View style={estilos.mes}>
        <IconButton icon="back" label={t('aui.flow.prev')} disabled={i === 0} onClick={() => escolhe(i - 1)} />
        <Texto medidas={P.mes} accessibilityRole="header" style={estilos.nomeDoMes}>
          {nome.charAt(0).toLocaleUpperCase() + nome.slice(1)}
        </Texto>
        <IconButton icon="back" espelhado label={t('aui.flow.next')} disabled={i === periods.length - 1} onClick={() => escolhe(i + 1)} />
      </View>
      <View accessible accessibilityRole="image" accessibilityLabel={`${nome}: ${barras.map((b) => `${t(`aui.flow.${b.k}`)} ${format(b.valor)}`).join(', ')}`} style={estilos.ponte} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
        {barras.map(({ k, a, b, liga, valor, sinal }) => (
          <View key={k} style={estilos.ponteColuna}>
            <View style={estilos.ponteArea}>
              {largura > 0 ? <Degrau qual={k} de={p(Math.min(a, b))} alto={p(Math.max(a, b)) - p(Math.min(a, b))} liga={liga === null ? null : p(liga)} coluna={coluna} escrito={`${sinal}${curto(valor)}`} /> : null}
            </View>
            <Texto medidas={k === 'has' ? { ...P.ponte.nome, fontWeight: P.ponte.forte } : P.ponte.nome} cor={k === 'has' ? 'ink' : 'muted'} numberOfLines={1} maxFontSizeMultiplier={coluna > 0 ? Math.max(1, cresceAte(coluna, P.ponte.nome.fontSize, t(`aui.flow.${k}`).length * ALGARISMO)) : undefined}>
              {t(`aui.flow.${k}`)}
            </Texto>
          </View>
        ))}
      </View>
      <Texto medidas={D} cor="muted" style={estilos.noMeio}>
        {frase(t(fim), { amount: <Texto medidas={{ ...D, fontWeight: D.forte }}>{diferenca}</Texto> })}
      </Texto>
    </>
  );
}
function Degrau({ qual, de, alto, liga, coluna, escrito }: { qual: 'had' | 'in' | 'out' | 'has'; de: number; alto: number; liga: number | null; coluna: number; escrito: string }) {
  const { cor, claro, quieto } = useTema();
  const D = P.ponte;
  const y = useAnda(de, A.anda, quieto);
  const h = useAnda(Math.max(D.menor, alto), A.anda, quieto);
  const linha = useAnda(liga ?? 0, A.anda, quieto);
  const barra = useAnimatedStyle(() => ({ bottom: y.get(), height: h.get() }));
  const numero = useAnimatedStyle(() => ({ bottom: y.get() + h.get() + D.longe }));
  const ponto = useAnimatedStyle(() => ({ bottom: linha.get() }));
  const pinta = (tema: 'dark' | 'light') => {
    const c = tokens.cor[tema];
    return qual === 'has' ? c.ink : qual === 'had' ? mistura(c.muted, c.page, D.tinha) : c[COR[qual]];
  };
  const par = [pinta('dark'), pinta('light')] as const;
  const fundo = useAnimatedStyle(() => ({ backgroundColor: entre(par, par, 0, claro.get()) }));
  const N = D.numero;
  return (
    <>
      <Animated.View style={[estilos.degrau, { left: coluna * D.lados, right: coluna * D.lados }, fundo, barra]} />
      <Animated.View style={[estilos.ponteNumero, numero]}>
        <LetraFixa value>
          <Texto medidas={N} numberOfLines={1} adjustsFontSizeToFit style={estilos.algarismos}>
            {escrito}
          </Texto>
        </LetraFixa>
      </Animated.View>
      {/* A borda pontilhada de um lado só sai cheia no iPhone: os pontos são desenhados. */}
      {liga === null ? null : (
        <Animated.View style={[estilos.liga, { start: coluna * D.liga.inicio, width: coluna * D.liga.largura }, ponto]}>
          <Svg width="100%" height={D.liga.ponto}>
            <Line x1="0" x2="100%" y1={D.liga.ponto / 2} y2={D.liga.ponto / 2} stroke={cor.borderStrong} strokeWidth={D.liga.ponto} strokeDasharray={[D.liga.ponto, D.liga.ponto]} />
          </Svg>
        </Animated.View>
      )}
    </>
  );
}

const estilos = StyleSheet.create({
  base: { gap: P.vao },
  noMeio: { textAlign: 'center' },
  algarismos: { fontVariant: ['tabular-nums'] },
  saldo: { gap: P.saldo.vao },
  saldoAlto: { gap: P.saldo.entre },
  lados: { flexDirection: 'row', gap: P.lados.vao },
  lado: { flex: 1, minWidth: 0 },
  ladoDentro: { gap: P.lados.entre, paddingTop: P.lados.cima, paddingEnd: P.lados.fim, paddingBottom: P.lados.baixo, paddingStart: P.lados.inicio },
  ladoNome: { flexDirection: 'row', alignItems: 'center', gap: P.lados.dentro },
  ponto: { width: P.lados.ponto, height: P.lados.ponto, borderRadius: P.lados.ponto / 2 },
  colunas: { flexDirection: 'row', gap: P.coluna.entre },
  coluna: { flex: 1, minWidth: 0 },
  colunaDentro: { alignItems: 'center', gap: P.coluna.vao, paddingTop: P.coluna.cima, paddingBottom: P.coluna.baixo },
  par: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: P.pares.vao, height: P.pares.altura },
  espelho: { alignSelf: 'stretch', gap: P.pares.vao, height: P.espelho.altura },
  deCima: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  deBaixo: { flex: 1, alignItems: 'center' },
  camadaDaMarca: { ...StyleSheet.absoluteFill, alignItems: 'center' },
  beira: { padding: P.marca.beira, borderRadius: P.marca.altura },
  chave: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: P.chave.vao },
  chaveMarca: { width: P.chave.largura, height: P.marca.altura, borderRadius: P.marca.altura / 2 },
  mes: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nomeDoMes: { flexShrink: 1, textAlign: 'center' },
  ponte: { flexDirection: 'row' },
  ponteColuna: { flex: 1, minWidth: 0, alignItems: 'center', gap: P.ponte.vao },
  ponteArea: { alignSelf: 'stretch', height: P.ponte.altura, marginTop: P.ponte.cima },
  degrau: { position: 'absolute', borderRadius: P.ponte.raio },
  ponteNumero: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  liga: { position: 'absolute', height: P.ponte.liga.ponto },
});
