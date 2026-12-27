import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, AppState, I18nManager, Platform, Pressable, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import { anima, type Movimento } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { agora, data, grade, paraNumero, paraTexto, somaMes } from '../interno/contasDoCalendario';
import { Relevo } from '../interno/Relevo';
import { Texto, tetoDaLetra } from '../interno/Texto';
import { useValor } from '../interno/useValor';
import { IconButton } from './IconButton';
import { SegmentedControl } from './SegmentedControl';

const P = pecas.Calendar;
const L = P.linha;
const SEMANA = [0, 1, 2, 3, 4, 5, 6] as const;
/** Até onde o número do dia cresce sem sair do disco. */
const TETO_DO_DIA = (P.disco.tamanho - 2 * P.dia.baixo) / P.dia.lineHeight;
/** Daqui em diante um compromisso não cabe em uma linha: em vez de cortar o texto, ele ocupa quantas precisar. */
const LETRA_GRANDE = 1.3;
/** O texto do compromisso quando quebra linha: mais junto, com a mesma folga em volta. */
const SOLTO = P.agenda.texto.fontSize * pecas.linha;
/** Onde o número fica dentro da linha de dias. */
const NUMERO = { cima: (L - P.dia.lineHeight) / 2, altura: P.dia.lineHeight };
const MONO = Platform.OS === 'ios' ? 'ui-monospace' : 'monospace';

export type CalendarEvent = {
  id?: string;
  /** O dia, "2026-12-25". */
  date: string;
  /** A hora, já escrita como deve aparecer: "18:00". Sem ela, vem antes dos que têm. */
  time?: string;
  title: string;
  /** Onde, em cinza depois do título. */
  place?: string;
};
type Vista = 'week' | 'month';
export type CalendarProps = {
  /** O dia escolhido, "2026-12-25". Com ele, quem usa a peça guarda a escolha. */
  value?: string;
  /** O dia em que começa, se a peça guarda a escolha. Sem ele, hoje. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  view?: Vista;
  defaultView?: Vista;
  onViewChange?: (view: Vista) => void;
  /** Cada um vira um ponto no dia (até três) e uma linha embaixo, quando o dia é o escolhido. */
  events?: readonly CalendarEvent[];
  /** Mostra o botão de adicionar. Recebe o dia escolhido. */
  onAdd?: (date: string) => void;
  /** O nome do botão de adicionar: "Novo compromisso". */
  addLabel?: string;
  /** Um botão a mais no canto de cima, depois das setas. */
  action?: ReactNode;
  /** O dia de hoje, se não for o do aparelho da pessoa. */
  today?: string;
  /** 0 começa no domingo e 1, na segunda. Sem ela, o costume do idioma: domingo em português e inglês, segunda nos outros. */
  weekStart?: 0 | 1;
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};

const NENHUM: readonly CalendarEvent[] = [];
const maiuscula = (s: string, idioma: string) => s.charAt(0).toLocaleUpperCase(idioma) + s.slice(1);

/** Os textos de data no idioma em uso. Criar um formatador custa caro no celular: cada um é criado uma vez só. */
function useDatas(idioma: string) {
  return useMemo(() => {
    const faz = (opcoes: Intl.DateTimeFormatOptions) => {
      const formato = new Intl.DateTimeFormat(idioma, { timeZone: 'UTC', ...opcoes });
      return (n: number) => formato.format(data(n));
    };
    return {
      inteira: faz({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
      mes: faz({ month: 'long', year: 'numeric' }),
      semana: faz({ weekday: 'long' }),
      letra: faz({ weekday: 'narrow' }),
    };
  }, [idioma]);
}

/** O dia de hoje. O app pode passar dias aberto: ao voltar para a tela, ele é lido de novo. */
function useHoje(): number {
  const [hoje, setHoje] = useState(agora);
  useEffect(() => {
    const escuta = AppState.addEventListener('change', (estado) => {
      if (estado === 'active') setHoje(agora());
    });
    return () => escuta.remove();
  }, []);
  return hoje;
}

/** Um calendário de semana ou de mês, com os compromissos do dia escolhido. */
export function Calendar({
  value, defaultValue, onChange, view, defaultView = 'week', onViewChange, events = NENHUM, onAdd, addLabel, action, today, weekStart, 'aria-label': nome, style,
}: CalendarProps) {
  const { quieto, cor } = useTema();
  const { locale, t } = useTextos();
  const { fontScale } = useWindowDimensions();
  const datas = useDatas(locale);
  const doAparelho = useHoje();
  const hoje = paraNumero(today) ?? doAparelho;
  const [guardado, setGuardado] = useState(defaultValue);
  const dia = paraNumero(value) ?? paraNumero(guardado) ?? hoje;
  const [vista, mudaVista] = useValor<Vista>(view, defaultView, onViewChange);
  const mes = vista === 'month';
  const comeco = weekStart ?? (/^(pt|en)\b/.test(locale) ? 0 : 1);
  const { primeiro, ultimo, inicio, semanas, linha, coluna } = grade(dia, comeco);

  // O que troca entra com movimento; o que já estava na tela quando ela abriu, não.
  const [antes, setAntes] = useState(dia);
  const [mudou, setMudou] = useState(false);
  const [rumo, setRumo] = useState<-1 | 0 | 1>(0);
  if (antes !== dia) {
    setAntes(dia);
    setMudou(true);
    if (grade(antes, comeco).primeiro !== primeiro) setRumo(dia > antes ? 1 : -1);
  }

  const vai = (n: number) => {
    if (n === dia) return;
    if (value === undefined) setGuardado(paraTexto(n));
    onChange?.(paraTexto(n));
  };
  const passa = (lado: -1 | 1) => vai(mes ? somaMes(dia, lado) : dia + 7 * lado);

  const porDia = useMemo(() => {
    const mapa = new Map<string, CalendarEvent[]>();
    for (const x of events) mapa.set(x.date, [...(mapa.get(x.date) ?? []), x]);
    return mapa;
  }, [events]);
  // Quem não tem hora vem antes.
  const doDia = [...(porDia.get(paraTexto(dia)) ?? [])].sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''));
  const cabem = doDia.length > P.agenda.linhas ? P.agenda.linhas - 1 : P.agenda.linhas;
  const aMostra = doDia.slice(0, cabem);
  const sobra = doDia.length - aMostra.length;
  const resto = !doDia.length ? t('aui.cal.empty') : sobra > 0 ? t('aui.cal.more', { count: sobra }) : null;

  // No Android a agenda é lida sozinha quando muda; no iPhone é preciso avisar.
  const falado = [...aMostra.map((x) => [x.time, x.title, x.place].filter(Boolean).join(', ')), resto].filter(Boolean).join('. ');
  const aFalar = useRef(falado);
  useEffect(() => {
    aFalar.current = falado;
  }, [falado]);
  const lido = useRef(dia);
  useEffect(() => {
    if (lido.current === dia) return;
    lido.current = dia;
    if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(aFalar.current, { queue: true });
  }, [dia]);

  const disco = mes ? linha : 0;
  const altura = useAnda((mes ? semanas : 1) * L, quieto);
  const discoX = useAnda(coluna * (I18nManager.isRTL ? -1 : 1), quieto);
  const discoY = useAnda(disco * L, quieto);
  const janela = useAnimatedStyle(() => ({ height: altura.get() + 2 * P.sulco.baixo }));
  const lugarDoDisco = useAnimatedStyle(() => ({ transform: [{ translateX: `${discoX.get() * 100}%` }, { translateY: discoY.get() }] }));

  const grande = fontScale > LETRA_GRANDE;
  const linhaDaAgenda = P.agenda.texto.lineHeight * (grande ? 1 : fontScale);
  const folga = grande ? (linhaDaAgenda - SOLTO) / 2 : 0;
  const alturaDaAgenda = useAnda((aMostra.length + (resto ? 1 : 0)) * linhaDaAgenda + 2 * P.agenda.cima, quieto);
  const agenda = useAnimatedStyle(() => ({ height: grande ? 'auto' : alturaDaAgenda.get() }));
  const altoDaLinha = grande ? SOLTO * fontScale : linhaDaAgenda;
  const barra = <View style={[estilos.barra, { top: folga + (altoDaLinha - P.agenda.barra.altura) / 2, backgroundColor: cor.primary }]} />;
  const item = [estilos.item, grande ? { flexWrap: 'wrap', paddingVertical: folga } as const : { height: linhaDaAgenda }];
  const letra = (medidas: { fontSize: number; lineHeight: number }) => ({ medidas: grande ? { ...medidas, lineHeight: SOLTO } : medidas, numberOfLines: grande ? undefined : 1 });
  const texto = letra(P.agenda.texto);

  const [larguraDoNome, setLarguraDoNome] = useState(0);
  const diaDaSemana = maiuscula(datas.semana(dia), locale);
  const mesPorExtenso = maiuscula(datas.mes(dia), locale);

  return (
    <View accessibilityLabel={nome ?? t('aui.cal.label')} style={[estilos.cartao, style]}>
      <Relevo sombra="raisedLg" raio={P.raio} style={StyleSheet.absoluteFill} />
      <View style={estilos.topo}>
        <SegmentedControl variant="tray" size="sm" aria-label={t('aui.cal.view')} value={vista} onChange={mudaVista} options={[{ value: 'week', label: t('aui.cal.week') }, { value: 'month', label: t('aui.cal.month') }]} />
        <View style={estilos.acoes}>
          <IconButton variant="secondary" icon="back" espelhado={I18nManager.isRTL} label={t(mes ? 'aui.cal.prevMonth' : 'aui.cal.prevWeek')} onClick={() => passa(-1)} />
          <IconButton variant="secondary" icon="back" espelhado={!I18nManager.isRTL} label={t(mes ? 'aui.cal.nextMonth' : 'aui.cal.nextWeek')} onClick={() => passa(1)} />
          {action}
        </View>
      </View>

      <View accessible accessibilityRole="header" accessibilityLabel={datas.inteira(dia)} style={estilos.data}>
        <Entra key={`n${dia}`} mexe={mudou} movimento={P.entra} de={P.entra.de} style={estilos.numero}>
          {/* Já é o maior texto da tela: não cresce, e deixa a largura para o nome do dia. */}
          <Texto medidas={P.data.numero} maxFontSizeMultiplier={1} style={estilos.algarismos}>{data(dia).getUTCDate()}</Texto>
        </Entra>
        <View style={estilos.nome} onLayout={(e) => setLarguraDoNome(e.nativeEvent.layout.width)}>
          <Entra key={`d${dia}`} mexe={mudou} movimento={P.entra} de={P.entra.de} style={estilos.nomeDentro}>
            <Texto medidas={P.data.nome} maxFontSizeMultiplier={tetoDaLetra(diaDaSemana, larguraDoNome, P.data.nome, fontScale)} style={estilos.noFim}>{diaDaSemana}</Texto>
            <Texto medidas={P.data.mes} cor="muted" maxFontSizeMultiplier={tetoDaLetra(mesPorExtenso, larguraDoNome, P.data.mes, fontScale)} style={estilos.noFim}>{mesPorExtenso}</Texto>
          </Entra>
        </View>
      </View>

      <View style={estilos.sulco} accessibilityRole="grid" accessibilityLabel={mesPorExtenso}>
        <Relevo sombra="inset" raio={P.sulco.raio} style={StyleSheet.absoluteFill} />
        {/* Cada dia já diz o próprio nome inteiro: as letras seriam lidas à toa. */}
        <View style={estilos.letras} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {SEMANA.map((i) => (
            <Texto key={i} medidas={P.letras} cor="muted" maxFontSizeMultiplier={TETO_DO_DIA} style={estilos.letra}>{datas.letra(inicio + i)}</Texto>
          ))}
        </View>
        <Animated.View style={[estilos.janela, janela]}>
          <View>
            <Animated.View pointerEvents="none" style={[estilos.disco, lugarDoDisco]}>
              <Relevo sombra="raisedSm" raio={P.disco.raio} style={estilos.redondo} />
            </Animated.View>
            <Dias
              key={`${primeiro}|${comeco}`}
              rumo={rumo}
              mes={mes}
              grade={{ primeiro, ultimo, inicio, semanas, linha }}
              escolhido={dia}
              hoje={hoje}
              porDia={porDia}
              nomeDoDia={datas.inteira}
              altura={altura}
              aoEscolher={vai}
            />
          </View>
        </Animated.View>
      </View>

      <View style={estilos.pe}>
        <Animated.View style={[estilos.agenda, agenda]}>
          <Relevo sombra="inset" raio={P.agenda.raio} style={StyleSheet.absoluteFill} />
          <View style={[estilos.agendaDentro, !grande && estilos.cheia]} accessibilityLiveRegion="polite">
            <Entra key={dia} mexe={mudou} movimento={P.entra} de={P.entra.de}>
              {aMostra.map((x, i) => (
                <View key={x.id ?? i} accessible accessibilityLabel={[x.time, x.title, x.place].filter(Boolean).join(', ')} style={item}>
                  {barra}
                  {x.time ? <Texto {...letra(P.agenda.hora)} cor="muted" style={estilos.hora}>{x.time}</Texto> : null}
                  <Texto {...texto} medidas={{ ...texto.medidas, fontWeight: P.agenda.titulo }} style={estilos.titulo}>{x.title}</Texto>
                  {x.place ? <Texto {...texto} cor="muted" style={[estilos.onde, grande && estilos.titulo]}>{x.place}</Texto> : null}
                </View>
              ))}
              {resto ? (
                <View style={item}>
                  {barra}
                  <Texto {...texto} cor="muted" style={estilos.titulo}>{resto}</Texto>
                </View>
              ) : null}
            </Entra>
          </View>
        </Animated.View>
        {onAdd ? <IconButton variant="primary" icon="plus" label={addLabel ?? t('aui.cal.add')} onClick={() => onAdd(paraTexto(dia))} /> : null}
      </View>
    </View>
  );
}

/** Um número que desliza até o valor novo. Na primeira vez, já nasce nele. */
function useAnda(ate: number, quieto: boolean, movimento: Movimento = P.anda): SharedValue<number> {
  const valor = useSharedValue(ate);
  const lugar = useRef(ate);
  useEffect(() => {
    if (lugar.current === ate) return;
    lugar.current = ate;
    valor.set(anima(ate, movimento, quieto));
  }, [ate, movimento, quieto, valor]);
  return valor;
}

/** O que chega no lugar de outro: aparece vindo de perto. Com `mexe` falso, já está lá. */
function Entra({ mexe, movimento, de, style, children }: { mexe: boolean; movimento: Movimento; de: number; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const { quieto } = useTema();
  const chegou = useSharedValue(mexe && !quieto ? 0 : 1);
  useEffect(() => {
    chegou.set(anima(1, movimento, quieto));
  }, [chegou, movimento, quieto]);
  const entra = useAnimatedStyle(() => ({ opacity: chegou.get(), transform: [{ translateY: de * (1 - chegou.get()) }] }));
  return <Animated.View style={[style, entra]}>{children}</Animated.View>;
}

type PropsDosDias = {
  rumo: -1 | 0 | 1;
  mes: boolean;
  grade: Omit<ReturnType<typeof grade>, 'coluna'>;
  escolhido: number;
  hoje: number;
  porDia: ReadonlyMap<string, readonly CalendarEvent[]>;
  nomeDoDia: (n: number) => string;
  altura: SharedValue<number>;
  aoEscolher: (n: number) => void;
};

/** As semanas de um mês. Na vista de semana elas continuam aqui: a escolhida fica na janela, e as outras, escondidas em volta. */
function Dias({ rumo, mes, grade: g, escolhido, hoje, porDia, nomeDoDia, altura, aoEscolher }: PropsDosDias) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const { inicio, semanas } = g;
  const nomes = useMemo(() => Array.from({ length: semanas * 7 }, (_, i) => nomeDoDia(inicio + i)), [inicio, nomeDoDia, semanas]);
  const sobe = useAnda(mes ? 0 : -g.linha * L, quieto);
  const lugar = useAnimatedStyle(() => ({ transform: [{ translateY: sobe.get() }] }));
  const { aoUsar } = useFuncoes();
  // Sempre a mesma função: ao escolher outro dia, só são refeitos o que era e o que passou a ser o escolhido.
  const tocou = useRef<(n: number) => void>(aoEscolher);
  useEffect(() => {
    tocou.current = (n) => {
      aoUsar?.();
      aoEscolher(n);
    };
  }, [aoEscolher, aoUsar]);
  const toca = useCallback((n: number) => tocou.current(n), []);
  return (
    <Entra mexe={rumo !== 0} movimento={P.mes} de={P.mes.de * rumo}>
      <Animated.View style={lugar}>
        {Array.from({ length: semanas }, (_, s) => (
          <Semana key={s} s={s} fora={!mes && s !== g.linha} sobe={sobe} altura={altura}>
            {SEMANA.map((i) => {
              const n = inicio + s * 7 + i;
              const quantos = porDia.get(paraTexto(n))?.length ?? 0;
              return (
                <Dia
                  key={i}
                  n={n}
                  nome={[nomes[s * 7 + i], quantos ? t('aui.cal.events', { count: quantos }) : ''].filter(Boolean).join(', ')}
                  quantos={quantos}
                  escolhido={n === escolhido}
                  hoje={n === hoje}
                  outroMes={n < g.primeiro || n > g.ultimo}
                  aoTocar={toca}
                />
              );
            })}
          </Semana>
        ))}
      </Animated.View>
    </Entra>
  );
}

/** Uma linha de dias. Ela se apaga conforme sai da janela, para os números não baterem nas letras. */
function Semana({ s, fora, sobe, altura, children }: { s: number; fora: boolean; sobe: SharedValue<number>; altura: SharedValue<number>; children: ReactNode }) {
  const { quieto } = useTema();
  const aparece = useAnda(fora ? 0 : 1, quieto, fora ? P.some : P.aparece);
  const style = useAnimatedStyle(() => {
    // Quanto do número está dentro da janela.
    const y = s * L + sobe.get() + NUMERO.cima;
    const dentro = Math.min(y + NUMERO.altura, altura.get()) - Math.max(y, 0);
    return { opacity: aparece.get() * Math.min(1, Math.max(0, dentro / NUMERO.altura)) };
  });
  return (
    <Animated.View style={[estilos.semana, style]} pointerEvents={fora ? 'none' : 'auto'} accessibilityElementsHidden={fora} importantForAccessibility={fora ? 'no-hide-descendants' : 'auto'}>
      {children}
    </Animated.View>
  );
}

type PropsDoDia = { n: number; nome: string; quantos: number; escolhido: boolean; hoje: boolean; outroMes: boolean; aoTocar: (n: number) => void };

const Dia = memo(function Dia({ n, nome, quantos, escolhido, hoje, outroMes, aoTocar }: PropsDoDia) {
  const { cor } = useTema();
  const [foco, setFoco] = useState(false);
  const peso = hoje && !escolhido ? P.dia.pesoDeHoje : outroMes ? P.dia.pesoDoOutroMes : P.dia.fontWeight;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={nome}
      accessibilityState={{ selected: escolhido }}
      onPress={() => aoTocar(n)}
      onFocus={() => setFoco(true)}
      onBlur={() => setFoco(false)}
      style={[estilos.dia, foco && { outlineWidth: pecas.foco.grosso, outlineStyle: 'solid', outlineColor: cor.focus, outlineOffset: P.dia.foco }]}
    >
      {({ pressed }) => {
        const aceso = escolhido || pressed;
        return (
          <>
            {hoje && !escolhido ? (
              // O lugar do disco, vazio. Sem fundo: o disco passa por baixo dele.
              <View pointerEvents="none" style={estilos.lugarDeHoje}>
                <Relevo sombra="insetSm" pinta={estilos.semFundo} raio={P.disco.raio} style={estilos.redondo} />
              </View>
            ) : null}
            <Texto medidas={{ ...P.dia, fontWeight: aceso ? P.dia.pesoDoEscolhido : peso }} cor={aceso ? 'accent' : outroMes ? 'muted' : 'ink'} maxFontSizeMultiplier={TETO_DO_DIA} style={estilos.algarismos}>
              {data(n).getUTCDate()}
            </Texto>
            {quantos > 0 ? (
              <View pointerEvents="none" style={estilos.pontos}>
                {Array.from({ length: Math.min(P.pontos.ate, quantos) }, (_, i) => <View key={i} style={[estilos.ponto, { backgroundColor: cor.primary }]} />)}
              </View>
            ) : null}
          </>
        );
      }}
    </Pressable>
  );
});

const estilos = StyleSheet.create({
  cartao: { width: '100%', maxWidth: P.largura, padding: P.dentro, gap: P.vao },
  topo: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: P.topo.vao },
  acoes: { flexDirection: 'row', alignItems: 'center', gap: P.topo.entre, marginStart: 'auto' },
  data: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: P.data.vao },
  numero: { marginStart: P.data.recuo },
  algarismos: { fontVariant: ['tabular-nums'] },
  nome: { flex: 1 },
  nomeDentro: { gap: P.data.entre },
  noFim: { textAlign: I18nManager.isRTL ? 'left' : 'right' },
  sulco: { paddingTop: P.sulco.cima, paddingHorizontal: P.sulco.lados, paddingBottom: P.sulco.baixo },
  letras: { flexDirection: 'row', paddingBottom: P.letras.baixo },
  letra: { flex: 1, textAlign: 'center' },
  // A folga em volta deixa passar a sombra do disco.
  janela: { marginVertical: -P.sulco.baixo, marginHorizontal: -P.sulco.lados, paddingVertical: P.sulco.baixo, paddingHorizontal: P.sulco.lados, overflow: 'hidden' },
  disco: { position: 'absolute', top: 0, start: 0, width: `${100 / 7}%`, height: L, alignItems: 'center', justifyContent: 'center' },
  redondo: { width: '100%', maxWidth: P.disco.tamanho, height: P.disco.tamanho },
  semana: { flexDirection: 'row', height: L },
  dia: { flex: 1, height: L, paddingBottom: P.dia.baixo, alignItems: 'center', justifyContent: 'center', borderRadius: P.disco.raio },
  lugarDeHoje: { position: 'absolute', top: 0, bottom: 0, start: 0, end: 0, alignItems: 'center', justifyContent: 'center' },
  semFundo: { backgroundColor: 'transparent' },
  pontos: { position: 'absolute', bottom: P.pontos.baixo, start: 0, end: 0, flexDirection: 'row', justifyContent: 'center', gap: P.pontos.vao },
  ponto: { width: P.pontos.tamanho, height: P.pontos.tamanho, borderRadius: P.pontos.tamanho / 2 },
  pe: { flexDirection: 'row', alignItems: 'flex-start', gap: P.pe.vao },
  agenda: { flex: 1 },
  cheia: { flex: 1 },
  agendaDentro: { paddingVertical: P.agenda.cima, paddingHorizontal: P.agenda.lados, borderRadius: P.agenda.raio, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'baseline', columnGap: P.agenda.vao, paddingStart: P.agenda.recuo },
  barra: { position: 'absolute', start: 0, width: P.agenda.barra.largura, height: P.agenda.barra.altura, borderRadius: P.agenda.barra.raio },
  hora: { fontFamily: MONO, letterSpacing: 0 },
  titulo: { flexShrink: 1 },
  // Quando falta lugar, quem encolhe primeiro é o "onde".
  onde: { flexShrink: 1000 },
});
