import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { interpolateColor, useAnimatedProps, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { anima, type Movimento } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useBase, useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { CamadaDoEstado, Gaveta } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Texto, TextoParado } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useValor } from '../interno/useValor';

const P = pecas.Checkbox;
const E = P.erro;
const K = P.cartao;
const PathAnimado = Animated.createAnimatedComponent(Path);
const GAVETA = { raio: E.raio, sobraCima: E.sobraCima, sobraLados: E.sobraLados, cima: E.cima, baixo: E.baixo, inicio: P.caixa + P.vao, fim: 0, icone: { cima: E.cima, inicio: E.icone } };

export type CheckboxProps = {
  label?: string;
  description?: string;
  /** Parte das opções de baixo está marcada: um traço no lugar do certo. */
  indeterminate?: boolean;
  /** O aviso, que abre a gaveta. `true` só pinta a caixa. */
  error?: string | boolean | null;
  /** `card`: um cartão inteiro, que afunda quando marcado. */
  variant?: 'plain' | 'card';
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  /** O nome para o leitor de tela, quando não há `label`. */
  'aria-label'?: string;
  onChange?: (checked: boolean) => void;
  style?: StyleProp<ViewStyle>;
};

/** Uma confirmação. O texto também marca, e o toque alcança a linha toda. */
export function Checkbox({ label, description, indeterminate = false, error, variant = 'plain', checked, defaultChecked = false, disabled = false, 'aria-label': rotulo, onChange, style }: CheckboxProps) {
  const { quieto } = useTema();
  const [marcada, muda] = useValor(checked, defaultChecked, onChange);
  const cartao = variant === 'card';
  const afunda = useSharedValue(marcada ? 1 : 0);
  useEffect(() => {
    afunda.set(anima(marcada ? 1 : 0, pecas.Button.aperta, quieto));
  }, [afunda, marcada, quieto]);
  const nome = rotulo ?? label;
  return (
    <View style={[error && !cartao ? estilos.justa : null, style, disabled && { opacity: P.desligado }]}>
      {typeof error === 'string' && !cartao ? (
        // Só empresta a largura do aviso à gaveta: quem o mostra é ela.
        <View style={estilos.larguraDoAviso} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <TextoParado medidas={pecas.Gaveta} numberOfLines={1}>
            {error}
          </TextoParado>
        </View>
      ) : null}
      <Gaveta error={error} medidas={cartao ? K.erro : GAVETA}>
        {(invalido) => (
          <Toque
            aperta={P.risca}
            raio={cartao ? K.raio : P.raio}
            disabled={disabled}
            accessibilityRole="checkbox"
            accessibilityLabel={description ? [nome, description].filter(Boolean).join('. ') : nome}
            accessibilityState={{ checked: indeterminate ? 'mixed' : marcada, disabled }}
            onPress={() => muda(!marcada)}
            style={cartao ? undefined : estilos.linha}
          >
            {(apertada) => {
              const dentro = (
                <>
                  <Caixa apertada={apertada} marcada={marcada && !indeterminate} parte={indeterminate} invalido={invalido} />
                  {label || description ? (
                    <View style={estilos.texto}>
                      {label ? <Texto medidas={{ ...P, fontWeight: cartao ? K.peso : '400' }}>{label}</Texto> : null}
                      {description ? (
                        <Texto medidas={P.descricao} cor="muted">
                          {description}
                        </Texto>
                      ) : null}
                    </View>
                  ) : null}
                </>
              );
              return cartao ? (
                <Relevo sombra="raisedSm" outra="insetSm" quanto={afunda} raio={K.raio} style={estilos.cartao}>
                  {dentro}
                </Relevo>
              ) : (
                dentro
              );
            }}
          </Toque>
        )}
      </Gaveta>
    </View>
  );
}

function Caixa({ apertada, marcada, parte, invalido }: { apertada: SharedValue<number>; marcada: boolean; parte: boolean; invalido: SharedValue<number> }) {
  const { claro } = useTema();
  const base = useBase();
  // Com a letra grande, a caixa desce para o meio da primeira linha.
  const desce = P.sobe + Math.max(0, (useWindowDimensions().fontScale - 1) * P.lineHeight) / 2;
  const encolhe = useAnimatedStyle(() => ({ transform: [{ scale: 1 - (1 - P.apertado) * apertada.get() }] }));
  // A caixa é a base um pouco mais escura: cor própria da peça, sem nome nos tokens.
  const [de, para] = [P.fundo[base.dark].dark, P.fundo[base.light].light];
  const fundo = useAnimatedStyle(() => ({ backgroundColor: interpolateColor(claro.get(), [0, 1], [de, para]) }));
  const S = P.sinal;
  return (
    <Animated.View style={[estilos.caixa, { marginTop: desce }, encolhe]}>
      <CamadaDoEstado aparece={invalido} avesso>
        <Relevo sombra="insetSm" raio={P.raio} pinta={fundo} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
      <CamadaDoEstado aparece={invalido}>
        <Relevo sombra={marcada ? 'insetSm' : 'insetDanger'} raio={P.raio} pinta={fundo} style={StyleSheet.absoluteFill} />
      </CamadaDoEstado>
      <View pointerEvents="none">
        <Svg width={S.tamanho} height={S.tamanho} viewBox={S.caixa} accessible={false}>
          <Sinal d={S.d} comprimento={S.comprimento} aparece={marcada} movimento={P.risca} />
          <Sinal d={S.parte.d} comprimento={S.parte.comprimento} aparece={parte} movimento={P.riscaParte} />
        </Svg>
      </View>
    </Animated.View>
  );
}

/** O certo, ou o traço, que se desenha ao marcar. */
function Sinal({ d, comprimento, aparece, movimento }: { d: string; comprimento: number; aparece: boolean; movimento: Movimento }) {
  const { claro, quieto } = useTema();
  const risca = useSharedValue(aparece ? 1 : 0);
  useEffect(() => {
    risca.set(anima(aparece ? 1 : 0, movimento, quieto));
  }, [aparece, movimento, quieto, risca]);
  const sinal = useAnimatedProps(() => ({
    strokeDashoffset: comprimento * (1 - risca.get()),
    opacity: risca.get() > 0 ? 1 : 0,
    stroke: interpolateColor(claro.get(), [0, 1], [tokens.cor.dark.accent, tokens.cor.light.accent]),
  }));
  return <PathAnimado d={d} fill="none" strokeWidth={P.sinal.traco} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={[comprimento, comprimento]} animatedProps={sinal} />;
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'flex-start', gap: P.vao },
  cartao: { flexDirection: 'row', alignItems: 'flex-start', gap: P.vao, paddingVertical: K.cima, paddingHorizontal: K.lados },
  caixa: { width: P.caixa, height: P.caixa, alignItems: 'center', justifyContent: 'center' },
  texto: { flexGrow: 1, flexShrink: 1 },
  // A gaveta de erro tem a largura do texto, e não a da tela.
  larguraDoAviso: { height: 0, overflow: 'hidden', paddingStart: GAVETA.inicio + 1 },
  justa: { alignSelf: 'flex-start', maxWidth: '100%' },
});
