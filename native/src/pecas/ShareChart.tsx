import { useMemo, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { tokens, type NomeDaCor } from '../base/tokens';
import { caminho } from '../base/traco';
import { useTextos } from '../idiomas/i18n';
import { blocos, bolhas, escreveNumero, gira, mistura, reparte, type Bolha, type Parte } from '../interno/contasDosApps';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { frase } from '../interno/frase';
import { CamadaDoEstado } from '../interno/Gaveta';
import { Relevo, type Quanto } from '../interno/Relevo';
import { Sulco, useLugares } from '../interno/Sulco';
import { Surge } from '../interno/Surge';
import { LetraFixa, Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useAnuncia } from '../interno/useAnuncia';
import { entre } from '../interno/useCorEntre';
import { useValor } from '../interno/useValor';
import { Icon } from './Icon';

const P = pecas.ShareChart;
const A = pecas.Apps;
const PathAnimado = Animated.createAnimatedComponent(Path);

export type ShareChartPart = {
  id: string;
  label: string;
  value: number;
  icon?: Desenhavel;
  /** Sem ela, a cor segue a ordem. */
  color?: 'purple' | 'amber' | 'teal' | 'red' | 'blue' | 'green' | 'orange' | 'pink' | 'cyan';
};
export type ShareChartProps = {
  /** Da maior para a menor. Da quinta em diante, somam-se em "Outros". */
  parts: readonly ShareChartPart[];
  /** Um anel com a lista, blocos ou bolhas. */
  variant?: 'ring' | 'blocks' | 'bubbles';
  /** O `id` da parte em destaque. */
  value?: string;
  /** Sem ele, começa na primeira. */
  defaultValue?: string;
  /** "outros" é o que passou da quarta. */
  onChange?: (id: string) => void;
  /** De que é o total: "Gastos de dezembro". */
  label: string;
  format?: (value: number) => string;
  style?: StyleProp<ViewStyle>;
};

type Fatia = Parte<Desenhavel>;
type Miolo = { l: readonly Fatia[]; i: number; escolhe: (k: number) => void; parte: (x: Fatia) => number; cento: (x: Fatia) => string; format: (n: number) => string };

/** De duas a quatro partes de um total. Tocar em uma a destaca e mostra o valor. */
export function ShareChart({ parts, variant = 'ring', value, defaultValue, onChange, label, format, style }: ShareChartProps) {
  const { t, formatNumber } = useTextos();
  const l = reparte<Desenhavel>(parts, t('aui.share.others'));
  const total = l.reduce((a, x) => a + x.value, 0);
  const [v, setV] = useValor<string | undefined>(value, defaultValue, (id) => (id === undefined ? undefined : onChange?.(id)));
  const i = Math.max(0, l.findIndex((x) => x.id === v));
  const parte = (x: Fatia) => (total ? x.value / total : 0);
  const comum: Miolo = { l, i, parte, cento: (x) => formatNumber(parte(x), { style: 'percent', maximumFractionDigits: 0 }), format: format ?? escreveNumero(formatNumber), escolhe: (k) => l[k] && setV(l[k].id) };
  return (
    <View accessibilityLabel={label} style={style}>
      {!total ? (
        <Texto medidas={P.diz} cor="muted" style={estilos.diz}>
          {t('aui.trend.empty')}
        </Texto>
      ) : variant === 'ring' ? (
        <Rosca {...comum} />
      ) : (
        <Soltas {...comum} total={total} tipo={variant} />
      )}
    </View>
  );
}

/* ---------- Anel ---------- */
function Rosca({ l, i, escolhe, parte, cento, format }: Miolo) {
  const { quieto } = useTema();
  const [largura, setLargura] = useState(0);
  const { lugares, mede } = useLugares();
  const R = P.rosca;
  const lado = Math.min(largura, R.tamanho);
  const vivas = l.filter((x) => x.value > 0).length;
  const um = l[i]!;
  const comecos = l.map((_, k) => l.slice(0, k).reduce((a, x) => a + parte(x), 0));
  // Tocar no anel escolhe a fatia embaixo do dedo.
  const toca = (x: number, y: number) => {
    const [dx, dy] = [x - lado / 2, y - lado / 2];
    if (Math.hypot(dx, dy) > lado / 2) return;
    const em = gira(Math.atan2(dx, -dy) / (2 * Math.PI), 1);
    const k = l.findIndex((p, n) => p.value > 0 && em >= comecos[n]! && em < comecos[n]! + parte(p));
    if (k >= 0) escolhe(k);
  };
  return (
    <>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={estilos.noMeio} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
        {lado > 0 ? (
          <View style={{ width: lado, height: lado }} onStartShouldSetResponder={() => true} onResponderRelease={({ nativeEvent: { locationX, locationY } }) => toca(locationX, locationY)}>
            <View pointerEvents="none" style={StyleSheet.absoluteFill}>
              <Relevo sombra="inset" raio={lado / 2} style={StyleSheet.absoluteFill} />
              <Svg width={lado} height={lado}>
                {l.map((x, k) => {
                  const vao = vivas > 1 ? (k === i ? R.vaoEmUso : R.vao) : 0;
                  return x.value > 0 ? <Arco key={x.id} cor={x.cor} de={comecos[k]! + vao / 2} parte={Math.max(0.005, parte(x) - vao)} uso={k === i} lado={lado} /> : null;
                })}
              </Svg>
              <View style={[estilos.meio, { top: lado * R.meio, right: lado * R.meio, bottom: lado * R.meio, left: lado * R.meio }]}>
                <Relevo sombra="raisedSm" raio={lado / 2} style={StyleSheet.absoluteFill} />
                {/* A lista embaixo diz o mesmo com a letra do aparelho. */}
                <LetraFixa value>
                  <Desenho nome={um.icon} size={R.icone} color={um.cor} />
                  <Surge key={um.id} mexe={!quieto} movimento={A.surge} de={A.surge.de}>
                    <Texto medidas={R.nome} numberOfLines={1}>
                      {um.label}
                    </Texto>
                  </Surge>
                  <Texto medidas={R.parte} style={estilos.algarismos}>
                    {cento(um)}
                  </Texto>
                  <Texto medidas={R.valor} cor="muted" style={estilos.algarismos}>
                    {format(um.value)}
                  </Texto>
                </LetraFixa>
              </View>
            </View>
          </View>
        ) : null}
      </View>
      <View style={estilos.lista}>
        <Sulco alvo={lugares[um.id]} raio={(lugares[um.id]?.height ?? P.lista.altura) / 2} />
        {l.map((x, k) => (
          <View key={x.id} onLayout={mede(x.id)}>
            <Toque
              aperta={A.aperta}
              raio={(lugares[x.id]?.height ?? P.lista.altura) / 2}
              accessibilityLabel={`${x.label}, ${cento(x)}, ${format(x.value)}`}
              accessibilityState={{ selected: k === i }}
              onPress={() => escolhe(k)}
            >
              {(apertada) => (
                <>
                  <CamadaDoEstado aparece={apertada}>
                    <Relevo sombra="insetSm" raio={(lugares[x.id]?.height ?? P.lista.altura) / 2} style={StyleSheet.absoluteFill} />
                  </CamadaDoEstado>
                  <View style={estilos.linha}>
                    <Pinta cor={x.cor} uso={k === i} />
                    <Texto medidas={{ ...P.lista.letra, fontWeight: k === i ? P.lista.forte : '400' }} cor={k === i ? 'ink' : 'muted'} style={estilos.nome}>
                      {x.label}
                    </Texto>
                    <Texto medidas={{ ...P.lista.letra, fontWeight: k === i ? P.lista.forte : '400' }} cor={k === i ? 'ink' : 'muted'} style={estilos.algarismos}>
                      {format(x.value)}
                    </Texto>
                  </View>
                </>
              )}
            </Toque>
          </View>
        ))}
      </View>
    </>
  );
}
function Arco({ cor: nome, de, parte, uso, lado }: { cor: NomeDaCor; de: number; parte: number; uso: boolean; lado: number }) {
  const { cor, quieto } = useTema();
  const R = P.rosca;
  const ini = useAnda(de, A.anda, quieto);
  const comp = useAnda(parte, A.anda, quieto);
  const liga = useAnda(uso ? 1 : 0, A.calmo, quieto);
  const arco = useAnimatedProps(() => ({
    d: caminho(ini.get(), comp.get(), lado / 2, lado * R.raio),
    strokeWidth: lado * (R.fino + (R.grosso - R.fino) * liga.get()),
    opacity: R.fraca + (1 - R.fraca) * liga.get(),
  }));
  return <PathAnimado fill="none" stroke={cor[nome]} strokeLinecap="round" animatedProps={arco} />;
}
/** O ponto com a cor da parte. */
function Pinta({ cor, uso = false }: { cor: NomeDaCor; uso?: boolean }) {
  const { quieto } = useTema();
  const z = useAnda(uso ? P.lista.pontoEmUso : 1, A.padrao, quieto);
  const cresce = useAnimatedStyle(() => ({ transform: [{ scale: z.get() }] }));
  return <Animated.View style={[estilos.pinta, useCorAnimada(cor, 'backgroundColor'), cresce]} />;
}

/* ---------- Blocos e bolhas ---------- */
/** O fundo: um tom da cor da parte; na escolhida, a cor cheia. */
function useFundo(nome: NomeDaCor, uso: Quanto) {
  const { claro } = useTema();
  const par = (faz: (tema: 'dark' | 'light') => string) => [faz('dark'), faz('light')] as const;
  const fraco = par((tema) => mistura(tokens.cor[tema][nome], tokens.cor[tema].page, P.tom));
  const cheio = par((tema) => mistura(tokens.cor[tema][nome], P.papel, P.cheia));
  return useAnimatedStyle(() => ({ backgroundColor: entre(fraco, cheio, uso.get(), claro.get()) }));
}
const FUNDA = { dark: P.funda, light: P.funda };
/** A escolhida afunda e fica com a cor cheia; as outras ficam em relevo, com um tom dela. */
function Chapa({ cor, uso, apertada, alta, raio }: { cor: NomeDaCor; uso: boolean; apertada: SharedValue<number>; alta: 'raisedSm' | 'card'; raio: number }) {
  const { quieto } = useTema();
  const liga = useAnda(uso ? 1 : 0, A.padrao, quieto);
  const fundo = useFundo(cor, liga);
  return (
    <>
      <Relevo sombra={alta} outra={FUNDA} quanto={liga} pinta={fundo} raio={raio} style={StyleSheet.absoluteFill} />
      <CamadaDoEstado aparece={apertada}>
        <Relevo sombra="inset" pinta={fundo} raio={raio} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
    </>
  );
}

function Soltas({ l, i, escolhe, cento, format, total, tipo }: Miolo & { total: number; tipo: 'blocks' | 'bubbles' }) {
  const { t } = useTextos();
  const [largura, setLargura] = useState(0);
  const chave = l.map((x) => x.value).join();
  const lugares = useMemo(() => {
    const v = chave.split(',').map(Number);
    return tipo === 'blocks' ? { blocos: blocos(v) } : { bolhas: bolhas(v) };
  }, [chave, tipo]);
  const um = l[i]!;
  const valor = t('aui.share.of', { amount: format(um.value), total: format(total) });
  useAnuncia(`${um.label}: ${valor}`);
  const [caixaL, caixaA] = P.bolhas.caixa;
  const larga = tipo === 'blocks' ? largura + 2 * P.blocos.folga : Math.min(largura, P.bolhas.largura);
  const alta = tipo === 'blocks' ? P.blocos.altura : (larga * caixaA) / caixaL;
  return (
    <>
      <View onLayout={(e) => setLargura(e.nativeEvent.layout.width)} style={estilos.noMeio}>
        {largura > 0 ? (
          <View style={{ width: larga, height: alta, margin: tipo === 'blocks' ? -P.blocos.folga : 0 }}>
            {l.map((x, k) => {
              if (!x.value) return null;
              const comum = { x, uso: k === i, cento: cento(x), nome: `${x.label}, ${format(x.value)}, ${cento(x)}`, onClick: () => escolhe(k) };
              const b = lugares.blocos?.[k];
              const o = lugares.bolhas?.[k];
              if (b) return <Bloco key={x.id} {...comum} caixa={{ x: b[0] * larga, y: b[1] * alta, w: b[2] * larga, h: b[3] * alta }} />;
              return o ? <Solta key={x.id} {...comum} b={o} escala={larga / caixaL} /> : null;
            })}
          </View>
        ) : null}
      </View>
      <View accessible accessibilityLabel={`${um.label}: ${valor}`} style={estilos.escolhida}>
        <Pinta cor={um.cor} />
        <Texto medidas={P.diz} cor="muted" style={estilos.dito}>
          {frase('{nome}: {valor}', { nome: <Texto medidas={{ ...P.diz, fontWeight: P.diz.forte }}>{um.label}</Texto>, valor })}
        </Texto>
      </View>
    </>
  );
}
type PropsDaSolta = { x: Fatia; uso: boolean; cento: string; nome: string; onClick: () => void };
function Bloco({ x, uso, cento, nome, onClick, caixa }: PropsDaSolta & { caixa: { x: number; y: number; w: number; h: number } }) {
  const { quieto } = useTema();
  const B = P.blocos;
  const [px, py, pw, ph] = [useAnda(caixa.x, A.anda, quieto), useAnda(caixa.y, A.anda, quieto), useAnda(caixa.w, A.anda, quieto), useAnda(caixa.h, A.anda, quieto)];
  const fica = useAnimatedStyle(() => ({ left: px.get(), top: py.get(), width: pw.get(), height: ph.get() }));
  // O que cabe em um bloco pequeno: primeiro sai o sinal, depois o ícone, e por fim o nome.
  const [w, h] = [caixa.w - 2 * B.folga, caixa.h - 2 * B.folga];
  const estreito = w <= B.miuda.ate;
  const comTexto = w > B.some.largura && h > B.some.altura;
  const comIcone = w > B.some.largura && h > B.some.icone;
  const cor = uso ? 'onPrimary' : 'ink';
  return (
    <Animated.View style={[estilos.solta, { padding: B.folga }, fica]}>
      <Toque aperta={A.rapido} raio={B.raio} accessibilityLabel={nome} accessibilityState={{ selected: uso }} onPress={onClick} style={estilos.cheia}>
        {(apertada) => (
          <LetraFixa value>
            <Chapa cor={x.cor} uso={uso} apertada={apertada} alta="raisedSm" raio={B.raio} />
            <View style={[estilos.bloco, { paddingVertical: comIcone ? (estreito ? B.miuda.cima : B.dentro) : 0, paddingHorizontal: estreito ? B.miuda.lados : B.dentro }, !comIcone && estilos.soTexto]}>
              {comIcone ? (
                <View style={estilos.blocoAlto}>
                  <Desenho nome={x.icon} size={B.icone} color={cor} />
                  {uso && !estreito ? <Icon name="check" size={B.sinal} color={cor} /> : null}
                </View>
              ) : null}
              {comTexto ? (
                <View>
                  <Texto medidas={estreito ? { ...B.parte, fontSize: B.miuda.parte } : B.parte} cor={cor} numberOfLines={1} style={estilos.algarismos}>
                    {cento}
                  </Texto>
                  <Texto medidas={estreito ? { ...B.nome, fontSize: B.miuda.nome } : B.nome} cor={cor} numberOfLines={1}>
                    {x.label}
                  </Texto>
                </View>
              ) : null}
            </View>
          </LetraFixa>
        )}
      </Toque>
    </Animated.View>
  );
}
function Solta({ x, uso, cento, nome, onClick, b, escala }: PropsDaSolta & { b: Bolha; escala: number }) {
  const { quieto } = useTema();
  const B = P.bolhas;
  const [cx, cy, r] = [useAnda(b.x * escala, A.anda, quieto), useAnda(b.y * escala, A.anda, quieto), useAnda(b.r * escala, A.anda, quieto)];
  const fica = useAnimatedStyle(() => ({ left: cx.get() - r.get(), top: cy.get() - r.get(), width: 2 * r.get(), height: 2 * r.get() }));
  const miuda = b.r < B.miuda.ate;
  const cor = uso ? 'onPrimary' : 'ink';
  const raio = b.r * escala;
  return (
    <Animated.View style={[estilos.solta, fica]}>
      <Toque aperta={A.rapido} raio={raio} accessibilityLabel={nome} accessibilityState={{ selected: uso }} onPress={onClick} style={estilos.cheia}>
        {(apertada) => (
          <LetraFixa value>
            <Chapa cor={x.cor} uso={uso} apertada={apertada} alta="card" raio={raio} />
            <View style={estilos.bolha}>
              {miuda ? null : <Desenho nome={x.icon} size={b.r > B.icone.ate ? B.icone.grande : B.icone.pequeno} color={cor} />}
              <Texto medidas={miuda ? { ...B.letra, fontSize: B.miuda.fontSize } : B.letra} cor={cor} style={estilos.algarismos}>
                {cento}
              </Texto>
            </View>
          </LetraFixa>
        )}
      </Toque>
    </Animated.View>
  );
}

const L = P.lista;
const estilos = StyleSheet.create({
  diz: { marginTop: P.diz.cima, textAlign: 'center' },
  escolhida: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: P.diz.vao, marginTop: P.diz.cima },
  dito: { flexShrink: 1 },
  noMeio: { alignItems: 'center' },
  meio: { position: 'absolute', alignItems: 'center', justifyContent: 'center', gap: P.rosca.entre, paddingHorizontal: P.rosca.lados },
  algarismos: { fontVariant: ['tabular-nums'] },
  lista: { gap: L.vao, marginTop: P.diz.cima + L.cima },
  linha: { flexDirection: 'row', alignItems: 'center', gap: L.dentro, minHeight: L.altura, paddingTop: L.baixo, paddingEnd: L.fim, paddingBottom: L.baixo, paddingStart: L.inicio },
  nome: { flex: 1, minWidth: 0 },
  pinta: { width: L.ponto, height: L.ponto, borderRadius: L.ponto / 2 },
  solta: { position: 'absolute' },
  cheia: { flex: 1 },
  bloco: { flex: 1, justifyContent: 'space-between', overflow: 'hidden' },
  soTexto: { justifyContent: 'center' },
  blocoAlto: { flexDirection: 'row', justifyContent: 'space-between' },
  bolha: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: P.bolhas.vao },
});
