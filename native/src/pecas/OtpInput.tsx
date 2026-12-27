import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, TextInput, useWindowDimensions, View, type StyleProp, type TextInputInstance, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, type SharedValue } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { useAoAlcance } from '../interno/AtrasDoVeu';
import { CamadaDoEstado, Gaveta } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useValor } from '../interno/useValor';

const P = pecas.OtpInput;
const E = P.erro;
const C = P.certo;
const R = P.reenvio;
const SUAVE = [0.25, 0.1, 0.25, 1] as const;
/** O código errado sai de trás para a frente, uma casa depois da outra. */
const SAI = { cadaUma: 22, sobe: -4, encolhe: 0.8 };
/** O certo: o visto de `otp-input-clean`, e o comprimento dele. */
const VISTO = { d: 'M5.5 12.5l4 4L18.5 8', comprimento: 18.04 };
const PathAnimado = Animated.createAnimatedComponent(Path);

export type OtpInputProps = {
  length?: number;
  /** Um traço entre as casas: `true` no meio, ou depois de tantas. */
  separator?: boolean | number;
  /** `false`: letras e números, sempre em maiúsculas. */
  numeric?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  /** Todas as casas estão cheias. Não espera um toque em botão. */
  onComplete?: (code: string) => void;
  status?: 'idle' | 'verifying' | 'success' | 'error';
  errorMessage?: string;
  /** Depois de um erro, o código sai sozinho para a próxima tentativa. */
  clearOnError?: boolean;
  successLabel?: string;
  /** Mostra "Reenviar código", com a contagem antes. */
  onResend?: () => void;
  /** Segundos até poder reenviar. */
  resendIn?: number;
  align?: 'start' | 'center';
  disabled?: boolean;
  autoFocus?: boolean;
  label?: string;
  style?: StyleProp<ViewStyle>;
};

/** Os algarismos de outras escritas valem como os que são. */
const normaliza = (texto: string) =>
  texto
    .normalize('NFKC')
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x6f0));

/** Só o que o código aceita: os espaços e os traços de um "482 913" colado caem. */
export function limpaCodigo(texto: string, numeric: boolean): string {
  const limpo = normaliza(texto);
  return numeric ? limpo.replace(/[^0-9]/g, '') : limpo.replace(/[^a-z0-9]/gi, '').toUpperCase();
}

/** O caractere que entrou em `antes`, em qualquer lugar; vazio se um saiu, e `null` se a mudança foi outra. */
function umSo(antes: string, depois: string): string | null {
  const [menor, maior] = antes.length < depois.length ? [antes, depois] : [depois, antes];
  if (maior.length - menor.length !== 1) return null;
  let i = 0;
  while (i < menor.length && menor[i] === maior[i]) i += 1;
  if (menor.slice(i) !== maior.slice(i + 1)) return null;
  return antes === menor ? maior[i]! : '';
}

/**
 * O que o campo por trás das casas passou a ter vira o código novo e a casa seguinte. `i`: a casa em uso, cujo caractere está
 * selecionado: o que se digita entra no lugar dele. Um código inteiro substitui tudo.
 * O iPhone às vezes deixa o cursor no começo ou no fim do campo: um caractere só vale para a casa em uso, onde quer que tenha
 * entrado. `noCampo`: o que o campo tinha antes, se ele ainda não recebeu `antes`.
 */
export function digita(antes: string, i: number, texto: string, length: number, numeric: boolean, noCampo = antes): { codigo: string; casa: number } {
  const fim = Math.min(antes.length, i + 1);
  const um = umSo(antes, texto) ?? umSo(noCampo, texto);
  const cru = um === null ? texto : um === '' && i >= antes.length ? antes.slice(0, -1) : antes.slice(0, i) + um + antes.slice(fim);
  const depois = antes.length - fim;
  const inteiro = cru.startsWith(antes.slice(0, i)) && cru.length >= i + depois && cru.endsWith(antes.slice(fim));
  if (!inteiro) {
    // O teclado trocou o campo todo, como no código sugerido pelo sistema; ou apagou a casa anterior.
    const codigo = limpaCodigo(cru, numeric).slice(0, length);
    return { codigo, casa: Math.min(codigo.length, length - 1) };
  }
  const novo = limpaCodigo(cru.slice(i, cru.length - depois), numeric);
  if (novo.length >= length) return { codigo: novo.slice(0, length), casa: length - 1 };
  // Nada entrou: a casa em uso foi apagada.
  const codigo = (novo ? antes.slice(0, i) + novo + antes.slice(i + novo.length) : cru.length < antes.length ? antes.slice(0, i) + antes.slice(fim) : antes).slice(0, length);
  return { codigo, casa: Math.max(0, Math.min(i + novo.length, codigo.length, length - 1)) };
}

/** 24 → "0:24", 3900 → "1:05:00", 90000 → "1d 1h". */
export function relogio(s: number): string {
  const dois = (n: number) => String(n).padStart(2, '0');
  if (s >= 86400) return `${Math.floor(s / 86400)}d ${Math.floor((s % 86400) / 3600)}h`;
  if (s >= 3600) return `${Math.floor(s / 3600)}:${dois(Math.floor((s % 3600) / 60))}:${dois(s % 60)}`;
  return `${Math.floor(s / 60)}:${dois(s % 60)}`;
}

/** Quando cada caractere chegou: ele entra uma vez só, e os colados entram um depois do outro. */
type Chegada = { vez: number; atraso: number };
type Vista = { codigo: string; chegadas: Chegada[]; vez: number };
function chega(antes: Vista, codigo: string): Vista {
  const novos = [...codigo].map((c, i) => c !== antes.codigo[i]);
  const primeiro = novos.indexOf(true);
  const varios = novos.filter(Boolean).length > 1;
  const vez = antes.vez + 1;
  return { codigo, vez, chegadas: novos.map((novo, i) => (novo ? { vez, atraso: varios ? (i - primeiro) * P.entra.cadaUm : 0 } : antes.chegadas[i]!)) };
}

/**
 * O código de verificação. Por trás das casas há um campo só: assim colar, o código que o sistema sugere e o leitor de tela
 * funcionam como em qualquer campo.
 */
export function OtpInput({
  length: pedido = 6, separator = false, numeric = true, value, defaultValue = '', onChange, onComplete, status = 'idle', errorMessage, clearOnError = true, successLabel,
  onResend, resendIn = 30, align = 'start', disabled = false, autoFocus = false, label, style,
}: OtpInputProps) {
  const { quieto, tema } = useTema();
  const { t } = useTextos();
  const { aoUsar } = useFuncoes();
  const { fontScale } = useWindowDimensions();
  const length = Number.isFinite(pedido) ? Math.min(P.maximo, Math.max(1, Math.floor(pedido))) : 6;
  const erro = errorMessage ?? t('aui.otp.error');
  const certo = successLabel ?? t('aui.otp.verified');

  const [cru, guarda] = useValor(value, () => limpaCodigo(defaultValue, numeric).slice(0, length), onChange);
  const codigo = limpaCodigo(cru, numeric).slice(0, length);
  const [vista, setVista] = useState<Vista>(() => chega({ codigo: '', chegadas: [], vez: 0 }, codigo));
  if (vista.codigo !== codigo) setVista(chega(vista, codigo));

  const [casa, setCasa] = useState(Math.min(codigo.length, length - 1));
  const ativa = Math.min(casa, codigo.length, length - 1);
  const [foco, setFoco] = useState(false);
  const [largura, setLargura] = useState(0);
  const [errado, setErrado] = useState(false);
  /** Depois do erro não se digita até o código sair. */
  const [travado, setTravado] = useState(false);
  const [saindo, setSaindo] = useState(false);
  const [anterior, setAnterior] = useState(status);
  if (anterior !== status) {
    setAnterior(status);
    setErrado(status === 'error');
    setTravado(status === 'error' && clearOnError);
    setSaindo(false);
  }
  const ocupado = status === 'verifying' || status === 'success';
  const comErro = status === 'error' && errado;

  // Duas letras podem chegar antes de a tela ser refeita: a segunda conta a partir da primeira.
  const agora = useRef({ codigo, casa: ativa });
  const noCampo = useRef(codigo);
  useEffect(() => {
    agora.current = { codigo, casa: ativa };
  }, [ativa, codigo]);
  const troca = (novo: string, aCasa: number) => {
    const antes = agora.current.codigo;
    agora.current = { codigo: novo, casa: aCasa };
    setCasa(aCasa);
    if (novo !== antes) guarda(novo);
  };
  const muda = (texto: string) => {
    aoUsar?.();
    if (ocupado || travado || disabled) return;
    const antes = agora.current;
    const novo = digita(antes.codigo, antes.casa, texto, length, numeric, noCampo.current);
    noCampo.current = texto;
    if (novo.codigo.length > 0) setErrado(false);
    troca(novo.codigo, novo.casa);
    if (novo.codigo.length === length && novo.codigo !== antes.codigo) onComplete?.(novo.codigo);
  };

  // O caractere da casa em uso fica selecionado. O iPhone põe o cursor dele ao receber o foco e no fim do toque: a seleção volta depois.
  const campo = useRef<TextInputInstance>(null);
  const aoAlcance = useAoAlcance();
  const cheia = ativa < codigo.length && !ocupado;
  const [desvios, setDesvios] = useState(0);
  useEffect(() => {
    if (!foco || !cheia) return;
    const volta = setTimeout(() => campo.current?.setSelection(ativa, ativa + 1), 50);
    return () => clearTimeout(volta);
  }, [ativa, cheia, codigo, desvios, foco]);

  // As medidas: as casas encolhem para caber, sem passar da medida cheia.
  const estreita = largura > 0 && largura <= P.estreito.ate;
  const vao = estreita ? P.estreito.vao : P.vao;
  const traco = estreita ? P.estreito.separador : P.separador.largura;
  const corte = separator === true ? Math.floor(length / 2) : typeof separator === 'number' ? separator : 0;
  const comTraco = corte > 0 && corte < length;
  const lado = Math.max(0, Math.min(P.caixa, (largura - 2 * P.campo - (length - 1) * vao - (comTraco ? traco + vao : 0)) / length));
  const altura = lado * P.alto;
  const todas = length * lado + (length - 1) * vao + (comTraco ? traco + vao : 0);
  const lugar = (i: number) => i * (lado + vao) + (comTraco && i >= corte ? traco + vao : 0);

  const toca = (x: number) => {
    aoUsar?.();
    const i = Array.from({ length }, (_, k) => k).find((k) => x < lugar(k) + lado + vao / 2) ?? length - 1;
    setCasa(Math.min(i, codigo.length, length - 1));
  };

  // O que muda com o estado. Só a passagem conta: um campo que nasce com erro não treme.
  const treme = useSharedValue(0);
  const passou = useEffectEvent((novo: NonNullable<OtpInputProps['status']>) => {
    if (novo === 'verifying') AccessibilityInfo.announceForAccessibility(t('aui.otp.verifying'));
    if (novo === 'success') AccessibilityInfo.announceForAccessibility(certo);
    if (novo === 'error' && !quieto) {
      const [, ...passos] = P.treme.passos;
      treme.set(withSequence(...passos.map((x) => anima(x, { duracao: P.treme.duracao / passos.length, curva: P.treme.curva }, false))));
    }
  });
  const limpa = useEffectEvent(() => troca('', 0));
  const antes = useRef(status);
  useEffect(() => {
    if (antes.current === status) return;
    antes.current = status;
    passou(status);
    if (status !== 'error' || !clearOnError) return;
    const apaga = setTimeout(() => setSaindo(true), P.cai.apaga);
    const esvazia = setTimeout(() => {
      setSaindo(false);
      setTravado(false);
      limpa();
    }, P.cai.limpa);
    return () => {
      clearTimeout(apaga);
      clearTimeout(esvazia);
    };
  }, [clearOnError, status]);

  const x = useSharedValue(0);
  const onde = lugar(ativa);
  useEffect(() => {
    x.set(anima(onde, P.anel, quieto));
  }, [onde, quieto, x]);
  const comAnel = !ocupado && !disabled && (foco || (codigo.length > 0 && codigo.length < length));
  const aparece = useSharedValue(0);
  useEffect(() => {
    aparece.set(anima(comAnel ? 1 : 0, { duracao: 180, curva: SUAVE }, quieto));
  }, [aparece, comAnel, quieto]);
  const anel = useAnimatedStyle(() => ({ opacity: aparece.get(), transform: [{ translateX: x.get() }] }));

  const comCursor = foco && !codigo[ativa] && !ocupado && !travado && !disabled;
  const sacode = useAnimatedStyle(() => ({ transform: [{ translateX: treme.get() }] }));
  const corDoTraco = useCorAnimada('borderStrong', 'backgroundColor');
  const letra = { fontSize: Math.min(P.letra[0], lado * P.letra[1]), lineHeight: P.linha, fontWeight: P.peso } as const;
  const cor = comErro ? 'danger' : status === 'verifying' ? 'muted' : 'ink';
  const deLetra = (i: number) =>
    codigo[i] ? <Letra key={vista.chegadas[i]?.vez} medidas={letra} cor={cor} teto={(lado * 0.8) / letra.fontSize} atraso={vista.chegadas[i]?.atraso ?? 0} saindo={saindo} espera={(length - i) * SAI.cadaUma}>{codigo[i]}</Letra> : null;
  const centro = align === 'center' && estilos.centro;
  return (
    <View style={[style, disabled && { opacity: P.desligado }]} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      <View style={[estilos.encosta, centro]}>
        <Gaveta
          error={comErro ? erro : null}
          medidas={{ raio: E.raio, sobraCima: E.sobraCima, sobraLados: E.sobraLados, cima: E.cima, baixo: E.baixo, inicio: E.icone + E.vao, fim: 0, icone: { cima: E.cima, inicio: 0 } }}
        >
          {(invalido) => (
            <Animated.View style={[estilos.campo, sacode]}>
              {/* O campo fica atrás das casas, que deixam o toque passar: assim elas cobrem as alças da seleção do iPhone. */}
              <TextInput
                ref={campo}
                accessibilityLabel={`${label ?? t('aui.otp.label')}, ${t(numeric ? 'aui.otp.digits' : 'aui.otp.characters', { count: length })}`}
                accessibilityState={{ disabled, busy: status === 'verifying' }}
                value={codigo}
                onChangeText={muda}
                // O caractere da casa em uso fica selecionado: digitar entra no lugar dele, e apagar o tira. Na casa vazia, quem
                // cuida do cursor é o sistema: mandar no cursor a cada tecla perdia letra de quem digita rápido.
                selection={ativa >= codigo.length ? undefined : ocupado ? { start: codigo.length, end: codigo.length } : { start: ativa, end: ativa + 1 }}
                onSelectionChange={({ nativeEvent: { selection } }) => {
                  if (cheia && (selection.start !== ativa || selection.end !== ativa + 1)) setDesvios((n) => n + 1);
                }}
                // No começo do toque: com o campo em foco, o iPhone fica com o resto dele, e `onPress` não chega.
                onPressIn={(e) => toca(e.nativeEvent.locationX)}
                submitBehavior="submit"
                editable={aoAlcance && !disabled}
                autoFocus={autoFocus}
                keyboardType={numeric ? 'number-pad' : 'default'}
                keyboardAppearance={tema}
                autoCapitalize={numeric ? 'none' : 'characters'}
                autoComplete="one-time-code"
                textContentType="oneTimeCode"
                autoCorrect={false}
                spellCheck={false}
                caretHidden
                selectionColor="transparent"
                onFocus={() => setFoco(true)}
                onBlur={() => setFoco(false)}
                style={estilos.toque}
              />
              {/* As casas vão da esquerda para a direita em qualquer idioma, como o código. */}
              <View style={{ width: todas, height: altura }} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
                {lado > 0
                  ? Array.from({ length }, (_, i) => (
                      <Casa key={i} x={lugar(i)} lado={lado} altura={altura} junta={(todas - lado) / 2 - lugar(i)} invalido={invalido} certa={status === 'success'} brilha={status === 'verifying' && !quieto} vez={i}>
                        {comAnel && i === ativa ? null : deLetra(i)}
                      </Casa>
                    ))
                  : null}
                {comTraco && lado > 0 && status !== 'success' ? <Animated.View style={[estilos.traco, { left: lugar(corte) - vao - traco, width: traco, top: (altura - P.separador.altura) / 2 }, corDoTraco]} /> : null}
                {lado > 0 ? (
                  <Animated.View pointerEvents="none" style={[estilos.casa, { width: lado, height: altura }, anel]}>
                    <Relevo sombra="insetFocus" raio={P.raio} style={StyleSheet.absoluteFill} />
                    {comAnel ? deLetra(ativa) : null}
                    {comCursor ? <Cursor altura={Math.min(P.cursor.altura * fontScale, altura * 0.42)} /> : null}
                  </Animated.View>
                ) : null}
                {status === 'success' && lado > 0 ? <Certo de={todas} altura={altura} raio={lado * 0.2} cabe={largura} encosta={align === 'start'}>{certo}</Certo> : null}
              </View>
            </Animated.View>
          )}
        </Gaveta>
      </View>
      {onResend ? <Reenvio espera={Number.isFinite(resendIn) && resendIn > 0 ? Math.floor(resendIn) : 0} largura={largura} escondido={status === 'success'} desligado={disabled || ocupado} aoPedir={onResend} style={centro ? estilos.reenvioNoMeio : undefined} /> : null}
    </View>
  );
}

type PropsDaCasa = { x: number; lado: number; altura: number; junta: number; invalido: SharedValue<number>; certa: boolean; brilha: boolean; vez: number; children: React.ReactNode };

/** Uma casa. No acerto, todas deslizam para o meio e somem. */
function Casa({ x, lado, altura, junta, invalido, certa, brilha, vez, children }: PropsDaCasa) {
  const { quieto } = useTema();
  const vai = useSharedValue(certa ? 1 : 0);
  const some = useSharedValue(certa ? 1 : 0);
  useEffect(() => {
    vai.set(anima(certa ? 1 : 0, C.junta, quieto));
    some.set(certa && !quieto ? withDelay(120, anima(1, C.some, false)) : anima(certa ? 1 : 0, C.some, quieto));
  }, [certa, quieto, some, vai]);
  const lugar = useAnimatedStyle(() => ({ opacity: 1 - some.get(), transform: [{ translateX: x + junta * vai.get() }, { scale: 1 - (1 - C.encolhe) * vai.get() }] }));
  return (
    <Animated.View style={[estilos.casa, { width: lado, height: altura }, lugar]}>
      <CamadaDoEstado aparece={invalido} avesso>
        <Relevo sombra="insetSm" raio={P.raio} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
      <CamadaDoEstado aparece={invalido}>
        <Relevo sombra="lid" raio={P.raio} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
      {children}
      {brilha ? <Brilho lado={lado} altura={altura} vez={vez} /> : null}
    </Animated.View>
  );
}

/** Conferindo: uma faixa clara passa pelas casas, uma depois da outra. */
function Brilho({ lado, altura, vez }: { lado: number; altura: number; vez: number }) {
  const { tema } = useTema();
  const luz = useId();
  const corre = useSharedValue(0);
  useEffect(() => {
    corre.set(withDelay(vez * P.brilho.cadaUm, withRepeat(anima(1, { duracao: P.brilho.duracao, curva: [0, 0, 1, 1] }, false), -1)));
    return () => cancelAnimation(corre);
  }, [corre, vez]);
  // Passa em pouco mais da metade do tempo; o resto é pausa.
  const faixa = useAnimatedStyle(() => {
    const p = Math.min(1, corre.get() / 0.55);
    const suave = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
    return { transform: [{ translateX: interpolate(suave, [0, 1], [-1.2, 1.2]) * lado }] };
  });
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, estilos.corta]}>
      <Animated.View style={faixa}>
        <Svg width={lado} height={altura} accessible={false}>
          <Defs>
            <LinearGradient id={luz} x1="0" y1="0" x2="1" y2="0.18">
              <Stop offset={0.2} stopColor={P.brilho.cor[tema]} stopOpacity={0} />
              <Stop offset={0.5} stopColor={P.brilho.cor[tema]} />
              <Stop offset={0.8} stopColor={P.brilho.cor[tema]} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Rect width={lado} height={altura} fill={`url(#${luz})`} />
        </Svg>
      </Animated.View>
    </View>
  );
}

type PropsDaLetra = { medidas: React.ComponentProps<typeof Texto>['medidas']; cor: 'ink' | 'muted' | 'danger'; teto: number; atraso: number; saindo: boolean; espera: number; children: string };

/** Um caractere: sobe ao entrar e some ao sair. */
function Letra({ medidas, cor, teto, atraso, saindo, espera, children }: PropsDaLetra) {
  const { quieto } = useTema();
  const entra = useSharedValue(quieto ? 1 : 0);
  const sai = useSharedValue(0);
  const calmo = useRef({ quieto, atraso });
  useEffect(() => {
    if (!calmo.current.quieto) entra.set(withDelay(calmo.current.atraso, anima(1, P.entra, false)));
  }, [entra]);
  useEffect(() => {
    sai.set(saindo && !quieto ? withDelay(espera, anima(1, P.cai, false)) : saindo ? 1 : 0);
  }, [espera, quieto, sai, saindo]);
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, entra.get()) * (1 - sai.get()),
    transform: [{ translateY: P.entra.sobe * (1 - entra.get()) + SAI.sobe * sai.get() }, { scale: (P.entra.de + (1 - P.entra.de) * entra.get()) * (1 - (1 - SAI.encolhe) * sai.get()) }],
  }));
  return (
    <Animated.View style={style}>
      <Texto medidas={medidas} cor={cor} maxFontSizeMultiplier={Math.max(1, teto)} style={estilos.numero}>
        {children}
      </Texto>
    </Animated.View>
  );
}

function Cursor({ altura }: { altura: number }) {
  const { quieto } = useTema();
  const pisca = useSharedValue(1);
  useEffect(() => {
    if (quieto) return;
    pisca.set(withRepeat(anima(0, { duracao: P.cursor.pisca / 2, curva: [0.42, 0, 0.58, 1] }, false), -1, true));
    return () => {
      cancelAnimation(pisca);
      pisca.set(1);
    };
  }, [pisca, quieto]);
  const forca = useAnimatedStyle(() => ({ opacity: pisca.get() }));
  return <Animated.View style={[{ width: P.cursor.largura, height: altura, borderRadius: P.cursor.largura / 2 }, useCorAnimada('primary', 'backgroundColor'), forca]} />;
}

/** O acerto: uma peça da largura das casas encolhe até o selo com o visto. */
function Certo({ de, altura, raio, cabe, encosta, children }: { de: number; altura: number; raio: number; cabe: number; encosta: boolean; children: string }) {
  const { cor, quieto, tema } = useTema();
  const [ate, setAte] = useState(0);
  const encolhe = useSharedValue(0);
  const aparece = useSharedValue(0);
  const texto = useSharedValue(0);
  const risca = useSharedValue(0);
  useEffect(() => {
    if (ate === 0) return;
    const depois = (ms: number, fim: ReturnType<typeof anima>) => (quieto ? fim : withDelay(ms, fim));
    aparece.set(depois(120, anima(1, { duracao: 160, curva: SUAVE }, quieto)));
    encolhe.set(depois(C.espera, anima(1, C.largura, quieto)));
    texto.set(depois(C.espera + 240, anima(1, { duracao: 240, curva: SUAVE }, quieto)));
    risca.set(depois(C.espera + 340, anima(1, C.risca, quieto)));
    // Uma vez, quando a largura do texto é conhecida.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ate]);
  // Um texto mais largo que as casas encosta na borda do campo em vez de passar dela.
  const desvio = encosta && ate > de ? (ate - de) / 2 : 0;
  const peca = useAnimatedStyle(() => {
    const largura = de + (ate - de) * encolhe.get();
    return { opacity: aparece.get(), width: largura, left: (de - largura) / 2 + desvio * encolhe.get() };
  });
  const letras = useAnimatedStyle(() => ({ opacity: texto.get() }));
  const visto = useAnimatedProps(() => ({ strokeDashoffset: VISTO.comprimento * (1 - risca.get()) }));
  return (
    <Animated.View pointerEvents="none" style={[estilos.peca, { height: altura }, peca]}>
      <Relevo sombra="card" raio={raio} style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, { borderRadius: raio, backgroundColor: C.fundo[tema] }]} />
      <Animated.View style={[estilos.dentroDaPeca, { maxWidth: cabe || undefined }, letras]} onLayout={(e) => setAte((antes) => antes || Math.ceil(e.nativeEvent.layout.width))}>
        <Svg width={C.icone} height={C.icone} viewBox="0 0 24 24" accessible={false}>
          <PathAnimado d={VISTO.d} fill="none" stroke={cor.success} strokeWidth={C.traco} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={[VISTO.comprimento, VISTO.comprimento]} animatedProps={visto} />
        </Svg>
        <Texto medidas={C} numberOfLines={1} style={estilos.encolhe}>
          {children}
        </Texto>
      </Animated.View>
    </Animated.View>
  );
}

/** Pedir outro código: a contagem e, no fim dela, o botão. */
function Reenvio({ espera, largura, escondido, desligado, aoPedir, style }: { espera: number; largura: number; escondido: boolean; desligado: boolean; aoPedir: () => void; style?: StyleProp<ViewStyle> }) {
  const { cor } = useTema();
  const { t } = useTextos();
  const [falta, setFalta] = useState(espera);
  // Pelo relógio, e não por passos: com o app atrás, os passos param.
  const fim = useRef(0);
  const acabou = useEffectEvent(() => {
    if (espera > 0) AccessibilityInfo.announceForAccessibility(t('aui.otp.canResend'));
  });
  const contando = falta > 0;
  useEffect(() => {
    if (!contando) return;
    fim.current = Date.now() + espera * 1000;
    const id = setInterval(() => {
      const resta = Math.max(0, Math.ceil((fim.current - Date.now()) / 1000));
      setFalta(resta);
      if (resta === 0) acabou();
    }, 1000);
    return () => clearInterval(id);
  }, [contando, espera]);
  const pede = () => {
    aoPedir();
    setFalta(espera);
    AccessibilityInfo.announceForAccessibility(t('aui.otp.newCode'));
  };
  if (escondido) return <View style={estilos.reenvio} />;
  return (
    <View style={[estilos.reenvio, style]}>
      {largura > 250 ? (
        <Texto medidas={R.espera} cor="muted">
          {t('aui.otp.didntGet')}
        </Texto>
      ) : null}
      {contando ? (
        <Texto medidas={R.espera} cor="muted" style={estilos.numero}>
          {`${t('aui.otp.resendIn')}\u00a0`}
          <Texto medidas={R.espera} style={estilos.numero}>
            {relogio(falta)}
          </Texto>
        </Texto>
      ) : (
        <Toque aperta={pecas.Button.aperta} raio={tokens.raio.sm} disabled={desligado} hitSlop={(tokens.medida.touchTarget - R.botao.lineHeight - 2 * R.botao.cima) / 2} accessibilityState={{ disabled: desligado }} accessibilityLabel={t('aui.otp.resend')} onPress={pede} style={[estilos.botao, { borderColor: cor.border }]}>
          {() => (
            <Texto medidas={R.botao} cor={desligado ? 'placeholder' : 'muted'}>
              {t('aui.otp.resend')}
            </Texto>
          )}
        </Toque>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  // A gaveta tem a largura das casas, e não a da tela.
  encosta: { alignSelf: 'flex-start', maxWidth: '100%' },
  centro: { alignSelf: 'center' },
  campo: { paddingVertical: P.campo, alignSelf: 'flex-start' },
  casa: { position: 'absolute', top: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  corta: { borderRadius: P.raio, overflow: 'hidden' },
  traco: { position: 'absolute', height: P.separador.altura, borderRadius: P.separador.altura },
  numero: { fontVariant: ['tabular-nums'] },
  peca: { position: 'absolute', top: 0, alignItems: 'center', justifyContent: 'center' },
  dentroDaPeca: { position: 'absolute', flexDirection: 'row', alignItems: 'center', gap: C.vao, paddingStart: C.inicio, paddingEnd: C.fim },
  encolhe: { flexShrink: 1 },
  reenvio: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: R.vao, rowGap: 4, minHeight: R.altura, marginTop: R.cima },
  reenvioNoMeio: { justifyContent: 'center' },
  botao: { borderWidth: StyleSheet.hairlineWidth, borderRadius: tokens.raio.sm, paddingVertical: R.botao.cima, paddingHorizontal: R.botao.lados },
  // As letras de verdade ficam transparentes: quem as mostra são as casas. O campo também, por causa do sublinhado que o
  // teclado do Android põe. Não chega a zero porque aí o iPhone não aceita o toque e o leitor de tela não o acha.
  // Invisível, mas tocável: abaixo de 0,01 o iPhone ignora o toque.
  toque: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, paddingVertical: 0, paddingHorizontal: 12, color: 'transparent', fontSize: 1, opacity: 0.011 },
});
