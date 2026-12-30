import { useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { useTextos } from '../idiomas/i18n';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { CamadaDoEstado, Gaveta, gavetaDaPeca } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Surge } from '../interno/Surge';
import { LARGURA_DA_PALAVRA, palavraMaisLonga, Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useAnuncia } from '../interno/useAnuncia';
import { Button } from './Button';
import { Spinner } from './Spinner';

const P = pecas.ActionButton;
/** O que não é letra em uma linha com os dois: as margens de cada um, o sinal e o vão. */
const SEM_LETRA = 2 * P.lados + P.icone + P.vao + P.desfaz.vao + 2 * pecas.Button.lg.lados;

export type ActionButtonProps = {
  /** O que o botão faz: "Adicionar ao calendário". */
  children: string;
  icon?: Desenhavel;
  /** Faz. Se devolver uma promessa, a peça espera; se ela falhar, a peça avisa e deixa tentar de novo. */
  onAction: () => unknown;
  /** Volta ao que era. Sem ela, não há botão Desfazer. */
  onUndo?: () => unknown;
  /** Enquanto faz: "Adicionando". Sem ele, o rótulo continua. */
  busyLabel?: string;
  /** O que se lê depois: "No seu calendário". Sem ele, "Pronto". */
  doneLabel?: string;
  /** O que houve e o que fazer. Uma função recebe o erro. Sem ele, "Não deu certo agora. Tente de novo." */
  errorText?: string | ((error: unknown) => string);
  /** Já estava feito quando a tela abriu. */
  defaultDone?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Um botão que vira a resposta do que fez: feito, ele afunda, e ao lado se abre o Desfazer. */
export function ActionButton({ children, icon = 'plus', onAction, onUndo, busyLabel, doneLabel, errorText, defaultDone = false, disabled = false, style }: ActionButtonProps) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const bate = useBate();
  const [fase, setFase] = useState<'livre' | 'faz' | 'feito' | 'desfaz'>(defaultDone ? 'feito' : 'livre');
  const [erro, setErro] = useState<string | null>(null);
  const [mexeu, setMexeu] = useState(false);
  const preso = useRef(false);
  const feito = fase === 'feito' || fase === 'desfaz';
  const fazendo = fase === 'faz';
  const faz = async (acao: (() => unknown) | undefined, indo: 'faz' | 'desfaz', depois: 'feito' | 'livre') => {
    if (preso.current || disabled) return;
    preso.current = true;
    setMexeu(true);
    setErro(null);
    setFase(indo);
    try {
      await acao?.();
      setFase(depois);
    } catch (e) {
      bate('erro');
      setErro((typeof errorText === 'function' ? errorText(e) : errorText) ?? t('aui.ask.failed'));
      setFase(indo === 'faz' ? 'livre' : 'feito');
    } finally {
      preso.current = false;
    }
  };
  const pronto = doneLabel ?? t('aui.ask.done');
  const tenta = erro !== null && !feito;
  const rotulo = feito ? pronto : fazendo ? (busyLabel ?? children) : tenta ? t('aui.action.retry') : children;
  // O erro é dito pela gaveta.
  useAnuncia(!mexeu || erro ? null : fazendo || fase === 'feito' ? rotulo : null);
  // Com o Desfazer ao lado, a letra cresce até onde a palavra mais longa de cada um ainda cabe inteira.
  const { fontScale } = useWindowDimensions();
  const [largura, setLargura] = useState(0);
  const letras = palavraMaisLonga(pronto).length * P.letra.fontSize + t('aui.ask.undo').length * P.desfaz.fontSize;
  const teto = largura && onUndo && fontScale > 1 ? Math.max(1, (largura - SEM_LETRA) / (LARGURA_DA_PALAVRA * letras)) : undefined;
  const fundo = useAnda(feito ? 1 : 0, P.aperta, quieto);
  return (
    <View style={style} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      <Gaveta error={erro} medidas={gavetaDaPeca}>
        {(invalido) => (
          <View style={estilos.linha}>
            {/* A mesma folga do Desfazer: o leitor de tela do iPhone começa pela caixa que está mais acima. */}
            <View collapsable={false} style={estilos.caixa}>
              {/* Feito, continua o mesmo elemento: o leitor de tela não perde o lugar. */}
              <Toque
                // Feito, ele fica afundado: uma batida só. Quem bate de novo é a falha.
                papel="escolha"
                aperta={P.aperta}
                raio={P.raio}
                afasta={pecas.foco.grosso}
                // Feito, ele é um texto, e não um botão desligado.
                disabled={feito ? undefined : disabled || fazendo}
                pointerEvents={feito ? 'none' : 'auto'}
                accessibilityRole={feito ? 'text' : 'button'}
                accessibilityLabel={rotulo}
                accessibilityState={feito ? undefined : { disabled: disabled || fazendo, busy: fazendo }}
                onPress={() => {
                  if (!feito) void faz(onAction, 'faz', 'feito');
                }}
                style={[estilos.peca, disabled && { opacity: P.desligado }]}
              >
                {(apertada) => (
                  <>
                    {disabled ? null : <Fundo apertada={apertada} feito={fundo} invalido={invalido} />}
                    <Surge key={feito ? 'feito' : `${fase}${tenta}`} mexe={mexeu} movimento={P.entra} style={estilos.dentro}>
                      {fazendo ? <Spinner /> : <Desenho nome={feito ? 'check' : tenta ? 'refresh' : icon} size={P.icone} color="primary" />}
                      <Texto medidas={{ ...P.letra, fontWeight: feito || fazendo ? P.pesoDaResposta : P.letra.fontWeight }} cor={feito || fazendo ? 'ink' : 'accent'} maxFontSizeMultiplier={feito ? teto : undefined} style={estilos.texto}>
                        {rotulo}
                      </Texto>
                    </Surge>
                  </>
                )}
              </Toque>
            </View>
            {onUndo ? <Desfazer aberto={feito} desfaz={fase === 'desfaz'} teto={teto} disabled={disabled} onClick={() => void faz(onUndo, 'desfaz', 'livre')} /> : null}
          </View>
        )}
      </Gaveta>
    </View>
  );
}

/** Solto, em relevo; apertado ou feito, no fundo; com um erro, a tampa da gaveta. */
function Fundo({ apertada, feito, invalido }: { apertada: SharedValue<number>; feito: SharedValue<number>; invalido: SharedValue<number> }) {
  const quanto = useDerivedValue(() => Math.max(apertada.get(), feito.get()));
  return (
    <>
      <CamadaDoEstado aparece={invalido} avesso>
        <Relevo sombra="card" outra="insetSm" quanto={quanto} raio={P.raio} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
      <CamadaDoEstado aparece={invalido}>
        <Relevo sombra="lid" outra="insetSm" quanto={apertada} raio={P.raio} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
    </>
  );
}

/** Abre-se ao lado, até a largura do botão. A folga em volta deixa a sombra dele passar. */
function Desfazer({ aberto, desfaz, teto, disabled, onClick }: { aberto: boolean; desfaz: boolean; teto?: number; disabled: boolean; onClick: () => void }) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const largura = useSharedValue(0);
  const abre = useAnda(aberto ? 1 : 0, P.desfaz.abre, quieto);
  const aparece = useAnda(aberto ? 1 : 0, P.desfaz.aparece, quieto);
  const caixa = useAnimatedStyle(() => ({ width: largura.get() * abre.get(), marginEnd: -P.desfaz.folga * abre.get(), opacity: aparece.get() }));
  return (
    <Animated.View pointerEvents={aberto ? 'auto' : 'none'} accessibilityElementsHidden={!aberto} importantForAccessibility={aberto ? 'auto' : 'no-hide-descendants'} style={[estilos.desfaz, caixa]}>
      <View style={estilos.medido} onLayout={(e) => largura.set(e.nativeEvent.layout.width)}>
        <Button variant="secondary" size="lg" medidas={{ altura: P.desfaz.altura, fontSize: P.desfaz.fontSize, teto }} loading={desfaz} disabled={disabled} onClick={onClick}>
          {t('aui.ask.undo')}
        </Button>
      </View>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center' },
  caixa: { flex: 1, marginVertical: -P.desfaz.folga, paddingVertical: P.desfaz.folga },
  peca: { minHeight: P.altura, paddingVertical: P.cima, paddingHorizontal: P.lados, justifyContent: 'center' },
  dentro: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: P.vao },
  texto: { flexShrink: 1, textAlign: 'center' },
  // Em linha, o de dentro tem a largura dele, e não a da caixa que ainda está fechada.
  desfaz: { flexDirection: 'row', alignSelf: 'stretch', overflow: 'hidden', marginVertical: -P.desfaz.folga },
  medido: { position: 'absolute', start: 0, top: 0, bottom: 0, justifyContent: 'center', paddingStart: P.desfaz.vao, paddingEnd: P.desfaz.folga },
});
