import { useEffect, useRef, useState, type ReactNode } from 'react';
import { I18nManager, Pressable, StyleSheet, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withSpring, type SharedValue } from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { useTextos } from '../idiomas/i18n';
import { limita } from '../interno/contasDosApps';
import { Relevo, type Quanto } from '../interno/Relevo';
import { Reta } from '../interno/Reta';
import { Surge } from '../interno/Surge';
import { LetraFixa, Texto, TextoParado, type Medidas } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useValor } from '../interno/useValor';

const P = pecas.WalletCard;
const A = pecas.Apps;
const F = P.fila;
const MOLA = { stiffness: F.rijo, damping: F.freio, mass: 1 } as const;
const LADO = I18nManager.isRTL ? -1 : 1;
/** O que o dedo anda antes de os cartões irem com ele. */
const FOLGA = 10;
/** A tinta do plástico é a mesma nos dois temas. */
const TINTA = { color: P.tinta };

export type WalletCardItem = {
  id: string;
  name: string;
  /** Só os quatro últimos números. */
  last4: string;
  /** "Crédito", "Débito" */
  kind?: string;
  holder?: string;
  /** "08/29" */
  expires?: string;
  color?: keyof typeof P.plastico;
  /** A marca do cartão: um texto ou o desenho dela. */
  brand?: ReactNode;
  /** Com `false`, sem chip: um cartão virtual. */
  chip?: boolean;
  /** Sem `limit`, não há barra. */
  bill?: { amount: number; limit?: number; note?: string; /** Sem ele, "Fatura atual". */ label?: string };
};
export type WalletCardProps = {
  cards: readonly WalletCardItem[];
  /** Uma fila que passa de lado ou uma pilha. */
  variant?: 'queue' | 'stack';
  /** O `id` do cartão da frente. Com ele, passe também `onChange`. */
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** A moeda da fatura: "BRL", "USD". */
  currency: string;
  /** O nome do conjunto para o leitor de tela. Sem ele, "Cartões". */
  label?: string;
  /** O que vem embaixo de cada cartão, no lugar da fatura. */
  detail?: (card: WalletCardItem) => ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Os cartões da pessoa e, embaixo, a fatura do que está na frente. */
export function WalletCard({ cards, value, defaultValue, onChange, variant = 'queue', currency, label, detail, style }: WalletCardProps) {
  const { t } = useTextos();
  const [largura, setLargura] = useState(0);
  const [v, setV] = useValor<string | undefined>(value, defaultValue ?? cards[0]?.id, (id) => (id === undefined ? undefined : onChange?.(id)));
  const i = Math.max(0, cards.findIndex((c) => c.id === v));
  const Peca = variant === 'stack' ? Pilha : Fila;
  if (!cards.length) return null;
  const painel = (c: WalletCardItem) => (detail ? detail(c) : c.bill ? <Fatura bill={c.bill} currency={currency} /> : null);
  return (
    <View accessibilityLabel={label ?? t('aui.wallet.cards')} style={style} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      {largura > 0 ? <Peca cards={cards} i={i} escolhe={(k) => cards[k] && k !== i && setV(cards[k].id)} painel={painel} largura={largura} /> : null}
    </View>
  );
}
type PropsDoConjunto = { cards: readonly WalletCardItem[]; i: number; escolhe: (k: number) => void; painel: (c: WalletCardItem) => ReactNode; largura: number };

/* ---------- O cartão ---------- */
/** O cartão é um objeto: a letra dele não cresce com a do aparelho, e o leitor de tela diz tudo o que está escrito. */
function Cartao({ c, atual, largura, soFinal = false, onClick }: { c: WalletCardItem; atual: boolean; largura: number; /** Embaixo dos outros, só o final aparece no alto. */ soFinal?: boolean; onClick: () => void }) {
  const { t } = useTextos();
  const nome = [c.name, c.kind, `${t('aui.wallet.ending')} ${c.last4}`, c.holder, c.expires && `${t('aui.wallet.expires')} ${c.expires}`].filter(Boolean).join(', ');
  return (
    <Toque aperta={A.rapido} raio={P.raio} accessibilityLabel={nome} accessibilityState={{ selected: atual }} onPress={onClick} style={{ width: largura, height: largura / P.proporcao }}>
      {(apertada) => <Face c={c} largura={largura} apertada={apertada} soFinal={soFinal} />}
    </Toque>
  );
}
function Face({ c, largura, apertada, soFinal }: { c: WalletCardItem; largura: number; apertada: Quanto; soFinal: boolean }) {
  const { quieto } = useTema();
  const cor = c.color ?? 'blue';
  const encolhe = useAnimatedStyle(() => ({ transform: [{ scale: 1 - (1 - P.aperta) * apertada.get() }] }));
  const final = useAnda(soFinal ? 1 : 0, A.padrao, quieto);
  const mostraFinal = useAnimatedStyle(() => ({ opacity: final.get() }));
  const mostraTipo = useAnimatedStyle(() => ({ opacity: 1 - final.get() }));
  const letra = (medidas: Medidas, texto: string, style?: StyleProp<TextStyle>) => (
    <TextoParado medidas={medidas} numberOfLines={1} style={[TINTA, estilos.algarismos, style]}>
      {texto}
    </TextoParado>
  );
  return (
    <LetraFixa value>
      <Animated.View style={[StyleSheet.absoluteFill, encolhe]}>
        <Relevo sombra={P.sombra} pinta={{ backgroundColor: P.plastico[cor] }} raio={P.raio} style={StyleSheet.absoluteFill} />
        <View style={estilos.arte}>
          <Svg width="100%" height="100%" viewBox={P.caixa} preserveAspectRatio="none">
            {P.arte[cor].map((d) => (
              <Path key={d} d={d} fill={P.tinta} fillOpacity={P.forca} />
            ))}
          </Svg>
        </View>
        <View style={estilos.beira} />
        <View style={[estilos.face, { paddingVertical: largura * P.recuo.cima, paddingHorizontal: largura * P.recuo.lados }]}>
          <View style={estilos.linha}>
            {letra(P.alto.nome, c.name, estilos.encolhe)}
            <View style={estilos.lado}>
              {/* Sem o tipo, o espaço dele fica: é onde entra o final. */}
              <Animated.View style={mostraTipo}>{letra(P.alto.tipo, c.kind ?? ' ')}</Animated.View>
              <Animated.View style={[estilos.porCima, { width: largura / 2 }, mostraFinal]}>{letra(P.alto.tipo, `•••• ${c.last4}`)}</Animated.View>
            </View>
          </View>
          <View style={estilos.meio}>
            {c.chip === false ? null : (
              <>
                <Svg width={P.chip.largura} height={P.chip.altura} viewBox={`0 0 ${P.chip.caixa.join(' ')}`}>
                  <Rect width={P.chip.caixa[0]} height={P.chip.caixa[1]} rx={P.chip.canto} fill={P.chip.fundo} />
                  <Path d={P.chip.d} fill="none" stroke={P.chip.risco} strokeWidth={P.chip.grosso} />
                </Svg>
                <Svg width={P.ondas.largura} height={P.ondas.altura} viewBox="0 0 20 24" opacity={P.ondas.opacidade}>
                  <Path d={P.ondas.d} fill="none" stroke={P.tinta} strokeWidth={P.ondas.grosso} strokeLinecap="round" />
                </Svg>
              </>
            )}
          </View>
          <View style={[estilos.linha, estilos.pe]}>
            <View style={estilos.numero}>
              {letra(P.pe.numero, `•••• •••• •••• ${c.last4}`)}
              {c.holder || c.expires ? (
                <View style={estilos.dono}>
                  {c.holder ? letra(P.pe.dono, c.holder, estilos.encolhe) : null}
                  {c.expires ? letra(P.pe.dono, c.expires) : null}
                </View>
              ) : null}
            </View>
            {typeof c.brand === 'string' ? (
              <TextoParado medidas={{ ...P.pe.marca, fontWeight: '700' }} style={[TINTA, estilos.italico]}>
                {c.brand}
              </TextoParado>
            ) : (
              c.brand
            )}
          </View>
        </View>
      </Animated.View>
    </LetraFixa>
  );
}

function Fatura({ bill: { amount, limit, note, label }, currency }: { bill: NonNullable<WalletCardItem['bill']>; currency: string }) {
  const { t, formatNumber } = useTextos();
  const tem = limit !== undefined && Number.isFinite(limit) && limit > 0;
  const reais = (n: number, casas?: number) => formatNumber(n, { style: 'currency', currency, minimumFractionDigits: casas, maximumFractionDigits: casas });
  const D = P.fatura;
  return (
    <View style={estilos.fatura}>
      <View style={estilos.valor}>
        <Texto medidas={D.detalhe} cor="muted">
          {label ?? t('aui.wallet.bill')}
        </Texto>
        <Texto medidas={D.valor} style={estilos.algarismos}>
          {reais(amount)}
        </Texto>
        {note ? (
          <Texto medidas={D.detalhe} cor="muted">
            {note}
          </Texto>
        ) : null}
      </View>
      {tem ? (
        <>
          <Reta altura={D.barra} valor={limita(amount / limit, 0, 1)} />
          <View style={estilos.faturaPe}>
            <Texto medidas={D.detalhe} cor="muted">
              {t('aui.wallet.used', { percent: formatNumber(amount / limit, { style: 'percent', maximumFractionDigits: 0 }) })}
            </Texto>
            <Texto medidas={D.detalhe} cor="muted" style={estilos.algarismos}>
              {t('aui.wallet.free', { amount: reais(Math.max(0, limit - amount), 0) })}
            </Texto>
          </View>
        </>
      ) : null}
    </View>
  );
}

/* ---------- Fila ---------- */
function Fila({ cards, i, escolhe, painel, largura }: PropsDoConjunto) {
  const { quieto } = useTema();
  const { aoUsar } = useFuncoes();
  const fim = cards.length - 1;
  const larga = Math.min(largura * F.larga, F.maior);
  /** O lugar da fila, em cartões: 1.5 está no meio do caminho entre o segundo e o terceiro. */
  const pos = useSharedValue(i);
  const base = useSharedValue(i);
  const alvo = useRef(i);
  useEffect(() => {
    if (alvo.current === i) return;
    alvo.current = i;
    pos.set(quieto ? i : withSpring(i, MOLA));
  }, [i, pos, quieto]);
  const chega = (k: number) => {
    alvo.current = k;
    escolhe(k);
  };
  const vai = (k: number) => {
    pos.set(quieto ? k : withSpring(k, MOLA));
    chega(k);
  };
  const bate = useBate();
  const usou = () => aoUsar?.();
  const soltou = (k: number) => {
    if (k !== alvo.current) bate('passo');
    chega(k);
  };
  const passo = larga * F.passo * LADO;
  const gesto = usePanGesture({
    activeOffsetX: [-FOLGA, FOLGA],
    failOffsetY: [-FOLGA, FOLGA],
    maxPointers: 1,
    onActivate: ({ translationX }) => {
      'worklet';
      cancelAnimation(pos);
      // Começa de onde está, sem pular a folga.
      base.set(pos.get() + translationX / passo);
      scheduleOnRN(usou);
    },
    onUpdate: ({ translationX }) => {
      'worklet';
      const x = base.get() - translationX / passo;
      pos.set(x < 0 ? x / F.cede : x > fim ? fim + (x - fim) / F.cede : x);
    },
    onDeactivate: ({ velocityX }) => {
      'worklet';
      const v = (velocityX * LADO) / 1000;
      const x = pos.get();
      const k = Math.min(fim, Math.max(0, v < -F.depressa ? Math.ceil(x) : v > F.depressa ? Math.floor(x) : Math.round(x)));
      pos.set(quieto ? k : withSpring(k, { ...MOLA, velocity: -velocityX / passo }));
      scheduleOnRN(soltou, k);
    },
  });
  return (
    <>
      <GestureDetector gesture={gesto}>
        <View collapsable={false} style={{ height: larga / P.proporcao + F.cima + F.baixo }}>
          {cards.map((c, k) => (
            <Capa key={c.id} k={k} pos={pos} larga={larga} inicio={(largura - larga) / 2}>
              <Cartao c={c} atual={k === i} largura={larga} onClick={() => vai(k)} />
            </Capa>
          ))}
        </View>
      </GestureDetector>
      {fim > 0 ? (
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={estilos.pontos}>
          {cards.map((c, k) => (
            <Pressable key={c.id} accessible={false} onPress={() => (bate('escolhe'), vai(k))} style={estilos.alvoDoPonto}>
              <Ponto k={k} pos={pos} fim={fim} />
            </Pressable>
          ))}
        </View>
      ) : null}
      <View style={estilos.folhas}>
        {cards.map((c, k) => (
          <Folha key={c.id} k={k} pos={pos} fim={fim} largura={largura} atual={k === i}>
            {painel(c)}
          </Folha>
        ))}
      </View>
    </>
  );
}
type NaFila = { k: number; pos: SharedValue<number>; children: ReactNode };
/** O do lado gira 50 graus, encolhe, desce e fica a 62% da largura; os de fora se juntam de 17 em 17%. */
function Capa({ k, pos, larga, inicio, children }: NaFila & { larga: number; inicio: number }) {
  const { quieto } = useTema();
  const fica = useAnimatedStyle(() => {
    const d = k - pos.get();
    const l = Math.abs(d);
    const s = d < 0 ? -1 : 1;
    const p = Math.min(l, 1);
    const zIndex = 100 - Math.round(l * 10);
    if (quieto) return { zIndex, transform: [{ translateX: LADO * d * F.calmo * larga }] };
    return {
      zIndex,
      transform: [
        { perspective: F.perspectiva },
        { translateX: LADO * s * (p * F.lado + Math.max(0, l - 1) * F.junta) * larga },
        { translateY: p * F.desce },
        { rotateY: `${-LADO * s * p * F.gira}deg` },
        { scale: 1 - p * F.encolhe },
      ],
    };
  });
  return <Animated.View style={[estilos.capa, { start: inicio, width: larga }, fica]}>{children}</Animated.View>;
}
function Ponto({ k, pos, fim }: { k: number; pos: SharedValue<number>; fim: number }) {
  const cresce = useAnimatedStyle(() => {
    const p = Math.max(0, 1 - Math.abs(k - Math.min(fim, Math.max(0, pos.get()))));
    return { width: P.pontos.menor + P.pontos.cresce * p, opacity: P.pontos.fraco + P.pontos.forte * p };
  });
  return <Animated.View style={[estilos.ponto, useCorAnimada('primary', 'backgroundColor'), cresce]} />;
}
/** A fatura anda junto com o cartão dela. */
function Folha({ k, pos, fim, largura, atual, children }: NaFila & { fim: number; largura: number; atual: boolean }) {
  const { quieto } = useTema();
  const anda = useAnimatedStyle(() => {
    const d = k - Math.min(fim, Math.max(0, quieto ? Math.round(pos.get()) : pos.get()));
    return { opacity: Math.abs(d) < 1 ? 1 : 0, transform: [{ translateX: LADO * (d - k) * largura }] };
  });
  return (
    <Animated.View pointerEvents={atual ? 'auto' : 'none'} accessibilityElementsHidden={!atual} importantForAccessibility={atual ? 'auto' : 'no-hide-descendants'} style={[{ width: largura }, anda]}>
      {children}
    </Animated.View>
  );
}

/* ---------- Pilha ---------- */
function Pilha({ cards, i, escolhe, painel, largura }: PropsDoConjunto) {
  const [ordem, setOrdem] = useState<readonly string[]>(() => cards.map((c) => c.id));
  const atual = cards[i]!;
  const ids = cards.map((c) => c.id);
  // O escolhido é sempre o último, na frente; os outros guardam a ordem em que foram vistos.
  const certa = [...ordem.filter((x) => x !== atual.id && ids.includes(x)), ...ids.filter((x) => x !== atual.id && !ordem.includes(x)), atual.id];
  if (certa.join() !== ordem.join()) setOrdem(certa);
  return (
    <>
      <View style={{ height: largura / P.proporcao + (cards.length - 1) * P.pilha.degrau }}>
        {cards.map((c, k) => (
          <NaPilha key={c.id} lugar={certa.indexOf(c.id)}>
            <Cartao c={c} atual={k === i} soFinal={k !== i} largura={largura} onClick={() => escolhe(k)} />
          </NaPilha>
        ))}
      </View>
      <Surge key={atual.id} mexe movimento={A.surge} de={A.surge.de} style={estilos.folha}>
        {painel(atual)}
      </Surge>
    </>
  );
}
function NaPilha({ lugar, children }: { lugar: number; children: ReactNode }) {
  const { quieto } = useTema();
  const y = useAnda(lugar * P.pilha.degrau, P.pilha.anda, quieto);
  const desce = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));
  return <Animated.View style={[estilos.naPilha, { zIndex: lugar }, desce]}>{children}</Animated.View>;
}

const estilos = StyleSheet.create({
  arte: { ...StyleSheet.absoluteFill, borderRadius: P.raio, overflow: 'hidden' },
  beira: { ...StyleSheet.absoluteFill, borderRadius: P.raio, boxShadow: P.beira },
  face: { flex: 1, justifyContent: 'space-between' },
  linha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: P.vao },
  encolhe: { flexShrink: 1 },
  lado: { alignItems: 'flex-end' },
  porCima: { position: 'absolute', top: 0, end: 0, alignItems: 'flex-end' },
  meio: { flexDirection: 'row', alignItems: 'center', gap: P.vao, minHeight: P.meio },
  pe: { alignItems: 'flex-end' },
  numero: { flexShrink: 1, gap: P.pe.vao },
  dono: { flexDirection: 'row', gap: P.pe.entre },
  algarismos: { fontVariant: ['tabular-nums'] },
  // A Inter do app não tem o itálico, e o iPhone trocaria também o peso: a letra é só inclinada.
  italico: { transform: [{ skewX: '-10deg' }] },
  fatura: { gap: P.fatura.vao },
  valor: { gap: P.fatura.entre },
  faturaPe: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: P.fatura.pe },
  capa: { position: 'absolute', top: F.cima },
  pontos: { flexDirection: 'row', justifyContent: 'center', marginTop: P.pontos.cima },
  alvoDoPonto: { width: P.pontos.largura, height: P.pontos.altura, alignItems: 'center', justifyContent: 'center' },
  ponto: { height: P.pontos.menor, borderRadius: P.pontos.menor / 2 },
  folhas: { flexDirection: 'row', marginTop: P.folhas, overflow: 'hidden' },
  naPilha: { position: 'absolute', top: 0, start: 0 },
  folha: { marginTop: P.pilha.folha },
});
