import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { AppState, I18nManager, Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { cancelAnimation, useAnimatedStyle, useFrameCallback, useSharedValue, type FrameInfo, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { useTextos } from '../idiomas/i18n';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { CamadaDoEstado, Gaveta, gavetaDaPeca } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Linha } from '../interno/Reta';
import { Surge } from '../interno/Surge';
import { Texto } from '../interno/Texto';
import { useAnda } from '../interno/useAnda';
import { useAnuncia } from '../interno/useAnuncia';
import { Icon } from './Icon';
import { Spinner } from './Spinner';

const P = pecas.HoldButton;
const D = P.disco;
const T = pecas.traco;
const LADO = I18nManager.isRTL ? -1 : 1;
/** Segurando, a mão sente cada oitavo do caminho, cada vez mais forte. */
const OITAVOS = 8;
/** A linha e a folga em volta dela. */
const ALTURA_DA_LINHA = pecas.Reta.grosso + 2 * P.linha.borda;
const MEDIDAS = { ...gavetaDaPeca, raio: P.raio };

export type HoldButtonProps = {
  /** O que o botão faz e como: "Segurar para enviar". */
  children: string;
  icon?: Desenhavel;
  /** Faz. Se devolver uma promessa, a peça espera; se ela falhar, a peça avisa e deixa segurar de novo. */
  onConfirm: () => unknown;
  /** Quanto se segura, em ms. O mínimo é 600. */
  duration?: number;
  /** Enquanto faz: "Enviando". Sem ele, "Aguarde". */
  busyLabel?: string;
  /** O que se lê depois: "Enviado". Sem ele, "Pronto". */
  doneLabel?: string;
  /** O que explica o gesto a quem só tocou. Sem ele, "Segure até o fim". */
  hintLabel?: string;
  /** O que o leitor de tela diz entre o primeiro e o segundo toque. Sem ele, "Toque de novo para confirmar". */
  againLabel?: string;
  /** O botão depois de uma falha. Sem ele, "Segurar e tentar de novo". */
  retryLabel?: string;
  /** O que houve e o que fazer. Uma função recebe o erro. */
  errorText?: string | ((error: unknown) => string);
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Um botão que confirma ao ser segurado até o fim. Soltar antes volta tudo. */
export function HoldButton({ children, icon = 'send', onConfirm, duration = P.dura, busyLabel, doneLabel, hintLabel, againLabel, retryLabel, errorText, disabled = false, style }: HoldButtonProps) {
  const { cor, quieto } = useTema();
  const { t } = useTextos();
  const { aoUsar } = useFuncoes();
  const bate = useBate();
  const [fase, setFase] = useState<'livre' | 'segura' | 'faz' | 'feito'>('livre');
  const [erro, setErro] = useState<string | null>(null);
  const [dica, setDica] = useState(false);
  const [pede, setPede] = useState(false);
  const [foco, setFoco] = useState(false);
  const [largura, setLargura] = useState(0);
  const m = useRef({ preso: false, ocupado: false, desde: 0, pediu: 0, vivo: true, desligado: disabled });
  const relogios = useRef<{ dica?: ReturnType<typeof setTimeout>; pede?: ReturnType<typeof setTimeout> }>({});

  /** Quanto o disco andou, de 0 a 1. */
  const v = useSharedValue(0);
  const brilho = useSharedValue(0);
  const onda = useSharedValue(0);
  const segura = useSharedValue(false);
  const pode = useSharedValue(!disabled);

  // O tempo corre na linha das telas, junto com o dedo: com o JavaScript ocupado, soltar ainda cancela. E um quadro soma
  // pouco: se a tela travar, o tempo não chega sozinho ao fim.
  const dura = Math.max(P.menor, duration);
  const confirma = useRef<() => unknown>(() => {});
  /** Em que oitavo do caminho a mão já sentiu. */
  const oitavo = useSharedValue(0);
  const chegou = useCallback(() => void confirma.current(), []);
  const passo = useCallback(
    ({ timeSincePreviousFrame }: FrameInfo) => {
      'worklet';
      if (!segura.get()) return;
      const dt = Math.min(P.salto, timeSincePreviousFrame ?? 0);
      if (!quieto) {
        brilho.set(Math.min(1, brilho.get() + dt / 1000 / T.acende));
        onda.set((onda.get() + (pecas.Reta.onda.passo * dt) / 1000) % 1);
      }
      const novo = Math.min(1, v.get() + dt / dura);
      v.set(novo);
      if (Math.floor(novo * OITAVOS) !== oitavo.get()) {
        oitavo.set(Math.floor(novo * OITAVOS));
        if (novo < 1) scheduleOnRN(bate, 'segura', novo);
      }
      if (novo < 1) return;
      segura.set(false);
      pode.set(false);
      scheduleOnRN(chegou);
    },
    [bate, brilho, chegou, dura, oitavo, onda, pode, quieto, segura, v],
  );
  const quadro = useFrameCallback(passo, false);

  const faz = async () => {
    const e = m.current;
    if (!e.vivo || e.ocupado) return;
    e.preso = false;
    e.ocupado = true;
    quadro.setActive(false);
    pode.set(false);
    v.set(1);
    brilho.set(0);
    esquece();
    setErro(null);
    setDica(false);
    setFase('faz');
    try {
      await onConfirm();
      bate('certo');
      // Fica ocupado: o que foi confirmado não se confirma de novo.
      if (e.vivo) setFase('feito');
    } catch (falha) {
      e.ocupado = false;
      bate('erro');
      if (!e.vivo) return;
      setErro((typeof errorText === 'function' ? errorText(falha) : errorText) ?? t('aui.ask.failed'));
      setFase('livre');
      // A falha pode vir antes de a tela ser refeita: quem libera é daqui.
      pode.set(!e.desligado);
      v.set(anima(0, P.volta, quieto));
    }
  };
  const esquece = () => {
    clearTimeout(relogios.current.pede);
    setPede(false);
  };
  useEffect(() => {
    confirma.current = faz;
  });

  const desce = () => {
    const e = m.current;
    if (disabled || e.ocupado || e.preso) return;
    aoUsar?.();
    bate('afundaFirme');
    e.preso = true;
    e.desde = Date.now();
    esquece();
    setErro(null);
    setDica(false);
    setFase('segura');
    quadro.setActive(true);
  };
  const solta = (explica: boolean) => {
    const e = m.current;
    if (!e.preso) return;
    e.preso = false;
    // Parado, não pede quadros.
    quadro.setActive(false);
    setFase('livre');
    if (!explica || Date.now() - e.desde > P.toque) return;
    setDica(true);
    clearTimeout(relogios.current.dica);
    relogios.current.dica = setTimeout(() => setDica(false), P.dica);
  };
  /** O que solta sem ser o dedo: o app foi para trás de outro, ou o botão foi desligado. */
  const larga = useEffectEvent(() => {
    if (m.current.ocupado) return;
    segura.set(false);
    if (m.current.preso) v.set(anima(0, P.volta, quieto));
    brilho.set(0);
    solta(false);
    esquece();
  });

  const gesto = usePanGesture({
    enabled: !disabled,
    // Segurar não rola a tela, e o dedo pode sair de cima do botão.
    minDistance: 0,
    maxPointers: 1,
    onBegin: () => {
      'worklet';
      if (!pode.get()) return;
      cancelAnimation(v);
      cancelAnimation(brilho);
      segura.set(true);
      scheduleOnRN(desce);
    },
    onFinalize: () => {
      'worklet';
      if (!segura.get()) return;
      segura.set(false);
      v.set(anima(0, P.volta, quieto));
      brilho.set(anima(0, { duracao: T.apaga * 1000, curva: [0, 0, 1, 1] }, quieto));
      scheduleOnRN(solta, true);
    },
  });

  /** O leitor de tela e o teclado físico não seguram: o primeiro toque pergunta, e o segundo faz. */
  const semDedo = () => {
    const e = m.current;
    if (disabled || e.ocupado || e.preso) return;
    aoUsar?.();
    if (!pede) {
      bate('escolhe');
      e.pediu = Date.now();
      setErro(null);
      setPede(true);
      clearTimeout(relogios.current.pede);
      relogios.current.pede = setTimeout(() => setPede(false), P.pede);
    } else if (Date.now() - e.pediu > P.repique) void faz();
  };

  useEffect(() => {
    const e = m.current;
    const r = relogios.current;
    e.vivo = true;
    const escuta = AppState.addEventListener('change', (estado) => {
      if (estado !== 'active') larga();
    });
    return () => {
      e.vivo = false;
      escuta.remove();
      clearTimeout(r.dica);
      clearTimeout(r.pede);
    };
  }, []);
  const aberta = fase === 'faz' || fase === 'feito';
  useEffect(() => {
    m.current.desligado = disabled;
    pode.set(!disabled && !aberta);
    if (disabled) larga();
  }, [aberta, disabled, pode]);

  const pronto = doneLabel ?? t('aui.ask.done');
  const indo = busyLabel ?? t('aui.hold.busy');
  const explica = hintLabel ?? t('aui.hold.hint');
  const denovo = againLabel ?? t('aui.hold.again');
  // O erro é dito pela gaveta.
  const dito = fase === 'feito' ? pronto : fase === 'faz' ? indo : pede ? denovo : dica ? explica : null;
  useAnuncia(dito);
  const texto = dito ?? (erro === null ? children : (retryLabel ?? t('aui.hold.retry')));

  // O texto some por baixo do disco, conforme ele passa: a janela anda, e o que está dentro dela fica parado.
  const corte = useSharedValue(0);
  useEffect(() => {
    corte.set(aberta ? 0 : 1);
  }, [aberta, corte]);
  const janela = useAnimatedStyle(() => ({ transform: [{ translateX: LADO * corte.get() * (D.tamanho / 2 + Math.max(0, largura - D.tamanho) * v.get()) }] }));
  const dentro = useAnimatedStyle(() => ({ transform: [{ translateX: -LADO * corte.get() * (D.tamanho / 2 + Math.max(0, largura - D.tamanho) * v.get()) }] }));
  const lugar = useAnimatedStyle(() => ({ transform: [{ translateX: LADO * Math.max(0, largura - D.tamanho - 2 * D.margem) * v.get() }] }));
  const parado = disabled || aberta;
  return (
    <GestureHandlerRootView style={[estilos.base, style]}>
      <Gaveta error={erro} medidas={MEDIDAS}>
        {(invalido) => (
          <View style={disabled && { opacity: P.desligado }}>
            <CamadaDoEstado aparece={invalido}>
              <Relevo sombra="lid" raio={P.raio} style={StyleSheet.absoluteFill} />
            </CamadaDoEstado>
            <GestureDetector gesture={gesto}>
              <View
                collapsable={false}
                accessible
                focusable={!disabled}
                accessibilityRole="button"
                accessibilityLabel={texto}
                accessibilityState={{ disabled: parado, busy: fase === 'faz' }}
                {...(Platform.OS === 'ios' ? { onAccessibilityTap: semDedo } : { accessibilityActions: [{ name: 'activate' }], onAccessibilityAction: semDedo, onClick: semDedo })}
                onFocus={() => setFoco(true)}
                onBlur={() => {
                  setFoco(false);
                  esquece();
                }}
                onLayout={(e) => setLargura(e.nativeEvent.layout.width)}
                style={[estilos.botao, foco && { outlineWidth: pecas.foco.grosso, outlineStyle: 'solid', outlineColor: cor.focus, outlineOffset: pecas.foco.grosso }]}
              >
                <Relevo sombra="inset" raio={P.raio} style={StyleSheet.absoluteFill} />
                <Animated.View style={[estilos.janela, janela]}>
                  <Animated.View style={[estilos.dentro, aberta && estilos.dentroAberto, dentro]}>
                    <Surge key={`${aberta ? fase : 'livre'}${pede}${dica}${erro !== null}`} mexe={fase !== 'livre' || pede || dica || erro !== null} movimento={P.chega} style={estilos.texto}>
                      {fase === 'feito' ? <Icon name="check" size={pecas.ActionButton.icone} color="success" /> : null}
                      <Texto medidas={P.letra} style={estilos.nome}>
                        {texto}
                      </Texto>
                    </Surge>
                  </Animated.View>
                </Animated.View>
                <Rastro largura={largura - P.linha.inicio - P.linha.fim} some={aberta} v={v} brilho={brilho} onda={onda} />
                <Animated.View pointerEvents="none" style={[estilos.lugar, lugar]}>
                  <View style={estilos.disco}>
                    <Relevo sombra="knob" raio={D.tamanho / 2} style={StyleSheet.absoluteFill} />
                    {fase === 'faz' ? <Spinner /> : <Desenho nome={icon} size={D.icone} color="primary" />}
                  </View>
                </Animated.View>
              </View>
            </GestureDetector>
          </View>
        )}
      </Gaveta>
    </GestureHandlerRootView>
  );
}

/** A linha laranja atrás do disco. */
function Rastro({ largura, some, v, brilho, onda }: { largura: number; some: boolean; v: SharedValue<number>; brilho: SharedValue<number>; onda: SharedValue<number> }) {
  const { quieto } = useTema();
  const aparece = useAnda(some ? 0 : 1, P.linha.some, quieto);
  const ve = useAnimatedStyle(() => ({ opacity: aparece.get() }));
  return (
    <Animated.View pointerEvents="none" style={[estilos.linha, ve]}>
      <View style={{ height: ALTURA_DA_LINHA }}>{largura > 0 ? <Linha k={0} quantas={1} largura={largura} altura={ALTURA_DA_LINHA} cor="primary" comp={v} brilho={brilho} onda={onda} /> : null}</View>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  base: { minWidth: 0 },
  // Com letra grande e duas linhas, ele cresce para baixo.
  botao: { minHeight: P.altura, borderRadius: P.raio, paddingVertical: D.margem, justifyContent: 'center' },
  janela: { overflow: 'hidden' },
  dentro: { paddingStart: P.inicio, paddingEnd: P.fim },
  // Feito, o disco está do outro lado.
  dentroAberto: { paddingStart: P.fim, paddingEnd: P.inicio },
  texto: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: P.vao },
  nome: { flexShrink: 1, textAlign: 'center' },
  linha: { position: 'absolute', top: 0, bottom: 0, start: P.linha.inicio, end: P.linha.fim, justifyContent: 'center' },
  lugar: { position: 'absolute', top: 0, bottom: 0, start: D.margem, justifyContent: 'center' },
  disco: { width: D.tamanho, height: D.tamanho, alignItems: 'center', justifyContent: 'center' },
});
