import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import type { NomeDaCor } from '../base/tokens';
import { Relevo } from '../interno/Relevo';
import { TextoEquilibrado } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { BlipenMark } from './BlipenMark';
import { Icon } from './Icon';
import { Spinner } from './Spinner';

const P = pecas.Button;
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
const CORES: Record<ButtonVariant, { texto: NomeDaCor; icone: NomeDaCor }> = {
  primary: { texto: 'accent', icone: 'primary' },
  secondary: { texto: 'ink', icone: 'muted' },
  ghost: { texto: 'muted', icone: 'muted' },
  destructive: { texto: 'danger', icone: 'danger' },
};

export type ButtonProps = {
  children: string;
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  /** O nome de um ícone do conjunto, `"blipen"` para o símbolo, ou um elemento. */
  icon?: NomeDoIcone | 'blipen' | ReactNode;
  iconRight?: NomeDoIcone | 'blipen' | ReactNode;
  disabled?: boolean;
  /** Ocupado: o giro entra no lugar do ícone, e o botão não aceita toque. */
  loading?: boolean;
  /** O nome para o leitor de tela, quando não é o texto. */
  'aria-label'?: string;
  /** O botão abre e fecha algo embaixo dele: o leitor de tela diz se está aberto. */
  'aria-expanded'?: boolean;
  /** O botão liga e desliga algo: ligado, ele fica afundado e laranja. */
  'aria-pressed'?: boolean;
  onClick?: () => void;
  /** Para o botão que fica dentro de outra peça da biblioteca: outra altura, outra letra ou até quanto ela cresce. */
  medidas?: Partial<Record<'altura' | 'fontSize' | 'teto', number>>;
  style?: StyleProp<ViewStyle>;
};

/** O botão: uma pílula que afunda ao toque. O nome que não cabe quebra em outra linha, e o botão cresce para baixo. */
export function Button({ children, variant = 'primary', size = 'md', icon, iconRight, disabled = false, loading = false, 'aria-label': nome, 'aria-expanded': aberto, 'aria-pressed': ligado, onClick, medidas, style }: ButtonProps) {
  const M = { ...P[size], ...medidas };
  const { texto, icone } = CORES[variant];
  const { fontScale } = useWindowDimensions();
  // A metade da altura de uma linha, com a letra do aparelho. Com duas linhas, a curva não cresce.
  const raio = Math.max(M.altura, M.lineHeight * fontScale + 2 * P.respiro) / 2;
  const recuo = (tem: unknown) => M.lados - (tem ? P.recuoDoIcone : 0);
  const desenha = (qual: ButtonProps['icon']) =>
    qual === 'blipen' ? <BlipenMark size={14} /> : typeof qual === 'string' ? <Icon name={qual as NomeDoIcone} size={M.icone} color={icone} /> : qual;
  return (
    <Toque
      papel={loading ? 'nenhum' : ligado !== undefined ? 'escolha' : variant === 'primary' || variant === 'destructive' ? 'firme' : 'botao'}
      aperta={P.aperta}
      raio={raio}
      disabled={disabled}
      accessibilityLabel={nome ?? children}
      accessibilityRole={ligado === undefined ? 'button' : 'togglebutton'}
      accessibilityState={{ disabled: disabled || loading, busy: loading, expanded: aberto, ...(ligado !== undefined && { checked: ligado }) }}
      onPress={loading ? undefined : onClick}
      style={[estilos.base, style, disabled && { opacity: P.desligado }]}
    >
      {(apertada) => (
        <Encolhe apertada={apertada} parado={loading}>
          <Relevo sombra={disabled ? undefined : ligado ? 'insetSm' : variant === 'primary' ? 'card' : 'raisedSm'} outra={loading ? undefined : 'insetSm'} quanto={apertada} raio={raio} style={StyleSheet.absoluteFill} />
          <View style={[estilos.dentro, { minHeight: M.altura, paddingVertical: P.respiro, gap: M.vao, paddingStart: recuo(icon), paddingEnd: recuo(iconRight) }]}>
            {loading && icon ? <Spinner color={variant === 'destructive' ? 'danger' : undefined} /> : desenha(icon)}
            <TextoEquilibrado medidas={{ ...M, fontWeight: variant === 'primary' ? P.pesoDoPrincipal : P.peso, letterSpacing: 0 }} cor={loading ? 'muted' : ligado ? 'accent' : texto} maxFontSizeMultiplier={medidas?.teto} style={estilos.nome}>
              {children}
            </TextoEquilibrado>
            {desenha(iconRight)}
          </View>
        </Encolhe>
      )}
    </Toque>
  );
}

function Encolhe({ apertada, parado, children }: { apertada: SharedValue<number>; parado: boolean; children: ReactNode }) {
  const style = useAnimatedStyle(() => ({ transform: [{ scale: parado ? 1 : 1 - (1 - P.apertado) * apertada.get() }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

const estilos = StyleSheet.create({
  base: { flexShrink: 1, maxWidth: '100%' },
  dentro: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  nome: { flexShrink: 1, textAlign: 'center' },
});
