import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { caminho } from '../base/traco';
import { useTextos } from '../idiomas/i18n';
import { curto } from '../interno/contasDosApps';
import type { Desenhavel } from '../interno/Desenho';
import { CamadaDoEstado, Gaveta, gavetaDaPeca } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Surge } from '../interno/Surge';
import { cresceAte, Texto, TextoEquilibrado } from '../interno/Texto';
import { useAnda } from '../interno/useAnda';
import { useAnuncia } from '../interno/useAnuncia';
import { Button } from './Button';
import { Icon } from './Icon';

const P = pecas.TimedRequest;
const A = pecas.Apps;
const PathAnimado = Animated.createAnimatedComponent(Path);
/** A largura média de um algarismo da Inter, em relação ao tamanho dele. */
const ALGARISMO = 0.6;

export type TimedRequestAction = {
  id: string;
  label: string;
  icon?: Desenhavel;
  /** A resposta esperada: uma só. */
  main?: boolean;
  danger?: boolean;
  /** O que se lê depois: "Entrada liberada". Sem ele, o rótulo. */
  doneTitle?: string;
  doneText?: string;
  /** Se devolver uma promessa, a peça espera; se ela falhar, a peça avisa e deixa tentar de novo. */
  onSelect?: () => unknown;
};
export type TimedRequestProps = {
  title: string;
  text?: string;
  /** Duas respostas, a principal primeiro. */
  actions: readonly TimedRequestAction[];
  /** O prazo inteiro, em segundos: o anel cheio. */
  seconds: number;
  /** Quanto falta quando a tela abre. Sem ele, o prazo inteiro. Mudar recomeça a conta. */
  left?: number;
  /** Com quantos segundos o número fica laranja. */
  urgentAt?: number;
  /** O prazo acabou sem resposta. */
  onExpire?: () => void;
  expiredTitle?: string;
  expiredText?: string;
  errorText?: string | ((error: unknown) => string);
  style?: StyleProp<ViewStyle>;
};

/** Um pedido com prazo e as respostas embaixo. Respondido, ou com o prazo no fim, o mesmo lugar diz como ficou. */
export function TimedRequest({ title, text, actions, seconds, left = seconds, urgentAt = 20, onExpire, expiredTitle, expiredText, errorText, style }: TimedRequestProps) {
  const { t } = useTextos();
  const [conta, setConta] = useState({ de: left, s: Math.max(0, Math.ceil(left)) });
  if (conta.de !== left) setConta({ de: left, s: Math.max(0, Math.ceil(left)) });
  const { s } = conta;
  const [feito, setFeito] = useState<TimedRequestAction | null>(null);
  const [indo, setIndo] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const respondido = feito !== null;
  const acabou = !respondido && indo === null && s <= 0;
  const vence = useRef(onExpire);
  useEffect(() => {
    vence.current = onExpire;
  });
  useEffect(() => {
    if (acabou) vence.current?.();
  }, [acabou]);
  // Conta pelo relógio: com o app atrás de outro, o aparelho atrasa os intervalos.
  useEffect(() => {
    if (respondido) return;
    const fim = Date.now() + left * 1000;
    const id = setInterval(() => {
      const resta = Math.max(0, Math.ceil((fim - Date.now()) / 1000));
      setConta((c) => (c.s === resta ? c : { de: left, s: resta }));
      if (!resta) clearInterval(id);
    }, 250);
    return () => clearInterval(id);
  }, [left, respondido]);
  const responde = async (a: TimedRequestAction) => {
    if (indo !== null) return;
    setIndo(a.id);
    setErro(null);
    try {
      await a.onSelect?.();
      setFeito(a);
    } catch (e) {
      setErro((typeof errorText === 'function' ? errorText(e) : errorText) ?? t('aui.ask.failed'));
    } finally {
      setIndo(null);
    }
  };
  const fim = respondido || acabou;
  const pressa = !fim && s <= urgentAt;
  const diz = feito ? { titulo: feito.doneTitle ?? feito.label, texto: feito.doneText } : acabou ? { titulo: expiredTitle ?? t('aui.timed.expired'), texto: expiredText } : { titulo: title, texto: text };
  // O erro é dito pela gaveta.
  useAnuncia(fim ? [diz.titulo, diz.texto].filter(Boolean).join('. ') : pressa ? t('aui.timed.left', { count: urgentAt }) : null);
  return (
    <View style={[estilos.base, style]}>
      <Surge key={fim ? 'fim' : 'pede'} mexe={fim} movimento={A.surge} de={A.surge.de} style={estilos.alto}>
        {fim ? (
          <Relevo sombra="insetSm" raio={P.icone.tamanho / 2} style={estilos.icone}>
            <Icon name={respondido ? 'check' : 'history'} size={P.icone.desenho} color="accent" />
          </Relevo>
        ) : (
          <View accessible accessibilityRole="timer" accessibilityLabel={t('aui.timed.left', { count: s })} style={estilos.anel}>
            <Relevo sombra="dialKnob" raio={P.anel.tamanho / 2} style={StyleSheet.absoluteFill} />
            <Anel parte={Math.min(1, s / seconds)} />
            <Texto medidas={P.anel.letra} cor={pressa ? 'accent' : 'ink'} maxFontSizeMultiplier={Math.max(1, cresceAte(P.anel.tamanho * 2 * (P.anel.raio - P.anel.trilho), P.anel.letra.fontSize, curto(s).length * ALGARISMO))} style={estilos.numero}>
              {curto(s)}
            </Texto>
          </View>
        )}
        <TextoEquilibrado medidas={P.titulo} accessibilityRole="header" style={estilos.titulo}>
          {diz.titulo}
        </TextoEquilibrado>
        {diz.texto ? (
          <Texto medidas={P.texto} cor="muted" style={estilos.noMeio}>
            {diz.texto}
          </Texto>
        ) : null}
      </Surge>
      {fim ? null : (
        <Gaveta error={erro} medidas={{ ...gavetaDaPeca, raio: P.acoes.raio }}>
          {(invalido) => (
            <View style={[estilos.acoes, erro !== null && estilos.tampa]}>
              <CamadaDoEstado aparece={invalido}>
                <Relevo sombra="lid" raio={P.acoes.raio} style={StyleSheet.absoluteFill} />
              </CamadaDoEstado>
              {actions.map((a) => (
                <Button
                  key={a.id}
                  size="lg"
                  variant={a.main ? 'primary' : a.danger ? 'destructive' : 'secondary'}
                  loading={indo === a.id}
                  disabled={indo !== null && indo !== a.id}
                  icon={a.icon as NomeDoIcone | undefined}
                  onClick={() => void responde(a)}
                >
                  {a.label}
                </Button>
              ))}
            </View>
          )}
        </Gaveta>
      )}
    </View>
  );
}

/** O anel do prazo: anda sem parar entre um segundo e o outro. */
function Anel({ parte }: { parte: number }) {
  const { cor, quieto } = useTema();
  const M = P.anel;
  const centro = M.tamanho / 2;
  const raio = M.tamanho * M.raio;
  const anda = useAnda(parte, M.anda, quieto);
  const arco = useAnimatedProps(() => ({ d: caminho(0, anda.get(), centro, raio) }));
  return (
    <Svg width={M.tamanho} height={M.tamanho} style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
      <Circle cx={centro} cy={centro} r={raio} fill="none" stroke={cor.border} strokeWidth={M.tamanho * M.trilho} />
      <PathAnimado fill="none" stroke={cor.primary} strokeWidth={M.tamanho * M.traco} strokeLinecap="round" animatedProps={arco} />
    </Svg>
  );
}

const estilos = StyleSheet.create({
  base: { gap: P.vao },
  alto: { alignItems: 'center', gap: P.entre },
  icone: { width: P.icone.tamanho, height: P.icone.tamanho, alignItems: 'center', justifyContent: 'center' },
  anel: { width: P.anel.tamanho, height: P.anel.tamanho, alignItems: 'center', justifyContent: 'center' },
  numero: { fontVariant: ['tabular-nums'] },
  titulo: { marginTop: P.titulo.cima, textAlign: 'center' },
  noMeio: { textAlign: 'center' },
  acoes: { gap: P.acoes.vao },
  tampa: { padding: P.acoes.dentro },
});
