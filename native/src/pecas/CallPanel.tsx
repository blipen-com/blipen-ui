import { useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, type SharedValue } from 'react-native-reanimated';

import type { NomeDoIcone } from '../base/icones';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { relogio } from '../interno/contasDosApps';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { IconeQueTroca } from '../interno/IconeQueTroca';
import { Redondo } from '../interno/Redondo';
import { Relevo } from '../interno/Relevo';
import { Surge } from '../interno/Surge';
import { Texto, TextoEquilibrado } from '../interno/Texto';
import { useAnda } from '../interno/useAnda';
import { useAnuncia } from '../interno/useAnuncia';

const P = pecas.CallPanel;
const A = pecas.Apps;
/** O botão continua afundado este tempo depois da resposta, à espera da mudança de fase. */
const ESPERA = 600;

export type CallPanelProps = {
  state: 'ringing' | 'talking' | 'ended' | 'declined';
  /** Quem chama. */
  name: string;
  /** De onde: "Entrada principal". */
  detail?: string;
  /** O desenho do meio. Sem ele, uma pessoa. */
  icon?: Desenhavel;
  /** Uma foto, no lugar do ícone. Ela ocupa o círculo inteiro. */
  picture?: ReactNode;
  /** Quando a conversa começou. Sem ela, conta de quando `state` virou "talking". */
  startedAt?: Date | number;
  onAnswer?: () => unknown;
  onDecline?: () => unknown;
  onHangUp?: () => unknown;
  muted?: boolean;
  /** Sem ela, não há botão do microfone. */
  onMutedChange?: (muted: boolean) => void;
  speaker?: boolean;
  /** Sem ela, não há botão do alto-falante. */
  onSpeakerChange?: (speaker: boolean) => void;
  /** O que se pode fazer depois do fim. */
  footer?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Chamada recebida, em andamento ou encerrada. A ligação é do app: a peça mostra em que pé ela está e conta o tempo. */
export function CallPanel({ state, name, detail, icon = 'person', picture, startedAt, onAnswer, onDecline, onHangUp, muted = false, onMutedChange, speaker = false, onSpeakerChange, footer, style }: CallPanelProps) {
  const { t } = useTextos();
  const [s, setS] = useState(0);
  const [toca, setToca] = useState<string | null>(null);
  const falando = state === 'talking';
  const tocando = state === 'ringing';
  const viva = falando || tocando;
  const desde = startedAt === undefined ? null : Number(startedAt);
  const fase = t(`aui.call.${state}`);
  useAnuncia(fase);

  // O botão fica afundado até a chamada mudar de fase.
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [antes, setAntes] = useState(state);
  if (antes !== state) {
    setAntes(state);
    setToca(null);
    if (tocando) setS(0);
  }
  useEffect(() => () => clearTimeout(espera.current), [state]);
  useEffect(() => {
    if (!falando) return;
    const de = desde ?? Date.now();
    const conta = () => setS(Math.max(0, Math.floor((Date.now() - de) / 1000)));
    const primeira = setTimeout(conta, 0);
    const id = setInterval(conta, 500);
    return () => {
      clearTimeout(primeira);
      clearInterval(id);
    };
  }, [desde, falando]);
  const aperta = (qual: string, faz?: () => unknown) => ({
    afundado: toca === qual,
    apagado: toca !== null && toca !== qual,
    onClick: async () => {
      if (toca === qual) return;
      setToca(qual);
      try {
        await faz?.();
      } finally {
        espera.current = setTimeout(() => setToca(null), ESPERA);
      }
    },
  });
  const outra = { apagado: toca !== null };
  return (
    <View accessibilityLabel={name} style={[estilos.painel, style]}>
      <View style={estilos.quem}>
        {detail ? (
          <Texto medidas={P.quem.detalhe} cor="muted" style={estilos.noMeio}>
            {detail}
          </Texto>
        ) : null}
        <TextoEquilibrado medidas={P.quem.nome} accessibilityRole="header" style={estilos.noMeio}>
          {name}
        </TextoEquilibrado>
        <Texto medidas={P.quem.fase} cor="muted" style={estilos.fase}>
          {falando || (state === 'ended' && s > 0) ? `${fase} · ${relogio(s)}` : fase}
        </Texto>
      </View>
      <View style={estilos.meio}>
        <View style={estilos.foto}>
          {viva ? <Ondas key={state} {...(falando ? P.onda.fala : P.onda.chama)} /> : null}
          <Relevo sombra="dialKnob" raio={P.foto / 2} style={StyleSheet.absoluteFill} />
          {viva && picture ? <View style={estilos.imagem}>{picture}</View> : <Desenho nome={viva ? icon : 'phone-off'} size={P.icone} color={viva ? 'accent' : 'muted'} />}
        </View>
      </View>
      <Surge key={viva ? state : 'fim'} mexe movimento={A.surge} de={A.surge.de} style={[estilos.pe, falando && estilos.peDaFala]}>
        {tocando ? (
          <>
            <Acao rotulo={t('aui.call.decline')} icone="phone-off" grande tom="danger" {...aperta('nao', onDecline)} />
            <Acao rotulo={t('aui.call.answer')} icone="phone" grande tom="success" {...aperta('sim', onAnswer)} />
          </>
        ) : falando ? (
          <>
            {onMutedChange ? <Acao rotulo={t(muted ? 'aui.call.muted' : 'aui.call.mic')} nome={t('aui.call.mute')} icone="mic" ligado={muted} riscado={muted} {...outra} onClick={() => onMutedChange(!muted)} /> : null}
            <Acao rotulo={t('aui.call.hangUp')} icone="phone-off" grande tom="danger" {...aperta('fim', onHangUp)} />
            {onSpeakerChange ? <Acao rotulo={t('aui.call.speaker')} icone={speaker ? 'volume' : 'volume-off'} ligado={speaker} {...outra} onClick={() => onSpeakerChange(!speaker)} /> : null}
          </>
        ) : (
          footer
        )}
      </Surge>
    </View>
  );
}

type PropsDaAcao = { rotulo: string; /** O que o leitor de tela diz, quando não é o rótulo. */ nome?: string; icone: NomeDoIcone; grande?: boolean; tom?: NomeDaCor; ligado?: boolean; riscado?: boolean; afundado?: boolean; apagado: boolean; onClick: () => void };
function Acao({ rotulo, nome = rotulo, icone, grande = false, tom = 'ink', ligado, riscado = false, afundado = false, apagado, onClick }: PropsDaAcao) {
  const { quieto } = useTema();
  const M = grande ? P.acao.grande : P.acao;
  const cor = ligado ? 'accent' : tom;
  const forca = useAnda(apagado ? P.some : 1, A.rapido, quieto);
  const fraca = useAnimatedStyle(() => ({ opacity: forca.get() }));
  const risca = useAnda(riscado ? 1 : 0, A.padrao, quieto);
  const risco = useAnimatedStyle(() => ({ transform: [{ rotate: '-45deg' }, { scaleY: risca.get() }] }));
  return (
    <Animated.View style={[estilos.acao, fraca]}>
      {/* Todos ficam afundados depois do toque. */}
      <Redondo papel="escolha" rotulo={nome} tamanho={M.tamanho} sombra="card" afundado={afundado || ligado === true} ligado={ligado} onClick={onClick}>
        <IconeQueTroca name={icone} size={M.icone} color={cor} filled={grande} />
        {/* O microfone calado leva um risco. */}
        <Animated.View pointerEvents="none" style={[estilos.risco, useCorAnimada(cor, 'backgroundColor'), risco]} />
      </Redondo>
      <Texto medidas={P.acao.nome} cor="muted" accessibilityElementsHidden importantForAccessibility="no" style={estilos.noMeio}>
        {rotulo}
      </Texto>
    </Animated.View>
  );
}

const RETA = [0, 0, 1, 1] as const;
/** Três ondas que saem do círculo, uma depois da outra. Com movimento reduzido, uma só, parada. */
function Ondas({ grosso, duracao }: { grosso: number; duracao: number }) {
  const { quieto } = useTema();
  const vai = useSharedValue(0);
  useEffect(() => {
    if (quieto) return;
    vai.set(withRepeat(anima(1, { duracao, curva: RETA }, false), -1));
    return () => {
      cancelAnimation(vai);
      vai.set(0);
    };
  }, [duracao, quieto, vai]);
  return (quieto ? [0] : [0, 1, 2]).map((i) => <Onda key={i} i={i} vai={vai} grosso={grosso} parada={quieto} />);
}
function Onda({ i, vai, grosso, parada }: { i: number; vai: SharedValue<number>; grosso: number; parada: boolean }) {
  const { cor } = useTema();
  const { de, ate, forte, parada: q } = P.onda;
  const abre = useAnimatedStyle(() => {
    if (parada) return { opacity: q.opacidade, transform: [{ scale: q.escala }] };
    // A segunda e a terceira começam depois: na primeira volta, elas ainda não saíram.
    const x = (vai.get() + 1 - i / 3) % 1;
    return { opacity: forte * (1 - x), transform: [{ scale: de + (ate - de) * x }] };
  });
  return <Animated.View pointerEvents="none" style={[estilos.onda, { top: -grosso, right: -grosso, bottom: -grosso, left: -grosso, borderWidth: grosso, borderColor: cor.primary }, abre]} />;
}

const estilos = StyleSheet.create({
  painel: { minHeight: P.altura },
  quem: { gap: P.quem.vao },
  noMeio: { textAlign: 'center' },
  fase: { textAlign: 'center', fontVariant: ['tabular-nums'] },
  meio: { flexGrow: 1, minHeight: P.meio, alignItems: 'center', justifyContent: 'center' },
  foto: { width: P.foto, height: P.foto, alignItems: 'center', justifyContent: 'center' },
  imagem: { ...StyleSheet.absoluteFill, borderRadius: P.foto / 2, overflow: 'hidden' },
  onda: { position: 'absolute', borderRadius: P.foto },
  pe: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', gap: P.pe.vao, minHeight: P.pe.altura },
  peDaFala: { alignItems: 'flex-end' },
  acao: { flex: 1, maxWidth: P.acao.largura, alignItems: 'center', gap: P.acao.vao },
  risco: { position: 'absolute', width: P.risco.largura, height: P.risco.altura, borderRadius: P.risco.largura / 2 },
});
