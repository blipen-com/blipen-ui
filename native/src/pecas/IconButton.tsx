import type { Ref } from 'react';
import { StyleSheet, View, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';

import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import type { NomeDaCor } from '../base/tokens';
import { IconeQueTroca } from '../interno/IconeQueTroca';
import { Relevo } from '../interno/Relevo';
import { Toque } from '../interno/Toque';

const P = pecas.IconButton;

export type IconButtonProps = {
  ref?: Ref<ViewInstance>;
  icon: NomeDoIcone;
  /** O que o leitor de tela diz. */
  label: string;
  variant?: 'ghost' | 'secondary' | 'primary';
  size?: 'sm' | 'md';
  /** Para um botão que liga e desliga: ligado, ele fica afundado e laranja. */
  pressed?: boolean;
  /** A cor do ícone, quando não é a de sempre. */
  color?: NomeDaCor;
  /** O desenho virado de lado: a seta de avançar é a de voltar ao contrário. */
  espelhado?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  style?: StyleProp<ViewStyle>;
};

/** Um botão redondo só com o ícone. Se o ícone muda, o novo cresce no lugar. O principal é mais alto e da cor de destaque. */
export function IconButton({ ref, icon, label, variant = 'ghost', size = 'md', pressed, color, espelhado = false, disabled = false, onClick, style }: IconButtonProps) {
  const { icone, alcance } = size === 'sm' ? P.sm : P;
  return (
    <Toque
      ref={ref}
      papel={pressed !== undefined ? 'escolha' : variant === 'primary' ? 'firme' : 'botao'}
      aperta={pecas.Button.aperta}
      raio={P.tamanho / 2}
      hitSlop={alcance}
      disabled={disabled}
      accessibilityLabel={label}
      accessibilityRole={pressed === undefined ? 'button' : 'togglebutton'}
      accessibilityState={{ disabled, ...(pressed !== undefined && { checked: pressed }) }}
      onPress={onClick}
      style={[estilos.base, style, disabled && { opacity: P.desligado }]}
    >
      {(apertada) => (
        <>
          <Relevo sombra={pressed ? 'insetSm' : variant === 'primary' ? 'card' : 'raisedSm'} outra="insetSm" quanto={apertada} raio={P.tamanho / 2} style={StyleSheet.absoluteFill} />
          <View style={espelhado && estilos.espelhado}>
            <IconeQueTroca name={icon} size={icone} color={color ?? (pressed || variant === 'primary' ? 'accent' : 'muted')} />
          </View>
        </>
      )}
    </Toque>
  );
}

const estilos = StyleSheet.create({
  espelhado: { transform: [{ scaleX: -1 }] },
  base: { width: P.tamanho, height: P.tamanho, alignItems: 'center', justifyContent: 'center' },
});
