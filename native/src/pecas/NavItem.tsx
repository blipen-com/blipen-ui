import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import { useTextos } from '../idiomas/i18n';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { Icon } from './Icon';

const P = pecas.NavItem;

export type NavItemProps = {
  icon?: NomeDoIcone;
  label?: string;
  /** O nome, no lugar de `label`. */
  children?: string;
  /** No fim da linha, mais discreto: uma quantidade ou o nome do que está escolhido. */
  count?: number | string | null;
  /** O lugar aberto agora: a linha fica afundada. */
  current?: boolean;
  onClick?: () => void;
  style?: StyleProp<ViewStyle>;
};

/** Um caminho ou uma ação em uma linha: ícone, nome e conta. Várias ficam dentro de `Acoes`. Com a letra grande, o que não cabe desce. */
export function NavItem({ icon, label, children, count, current = false, onClick, style }: NavItemProps) {
  const { formatNumber } = useTextos();
  const maior = useWindowDimensions().fontScale > 1;
  const nome = label ?? children ?? '';
  const conta = typeof count === 'number' ? formatNumber(count) : count;
  const linhas = maior ? undefined : 1;
  return (
    <Toque papel="linha" aperta={P.aperta} raio={P.altura / 2} accessibilityLabel={conta ? `${nome}, ${conta}` : nome} accessibilityState={{ selected: current }} onPress={onClick} style={style}>
      {(apertada) => (
        <Relevo sombra={current ? 'insetSm' : 'raisedSm'} outra="insetSm" quanto={apertada} raio={P.altura / 2} style={[estilos.linha, maior && estilos.quebra]}>
          {icon ? <Icon name={icon} color={current ? 'accent' : 'ink'} /> : null}
          <Texto medidas={{ ...P.nome, fontWeight: current ? P.pesoDoAtual : P.nome.fontWeight }} numberOfLines={linhas} style={[estilos.nome, maior && estilos.nomeQueQuebra]}>
            {nome}
          </Texto>
          {conta ? (
            <Texto medidas={P.conta} cor={current ? 'accent' : 'ink'} numberOfLines={linhas} style={estilos.conta}>
              {conta}
            </Texto>
          ) : null}
        </Relevo>
      )}
    </Toque>
  );
}

/** As linhas, uma embaixo da outra, com o espaço do cartão do celular. */
export const Acoes = ({ children }: { children: ReactNode }) => <View style={estilos.acoes}>{children}</View>;

const estilos = StyleSheet.create({
  acoes: { gap: P.entre },
  linha: { flexDirection: 'row', alignItems: 'center', gap: P.vao, minHeight: P.altura, paddingHorizontal: P.lados },
  quebra: { flexWrap: 'wrap', minHeight: P.grande.altura, paddingVertical: P.grande.cima },
  nome: { flex: 1, minWidth: 0 },
  nomeQueQuebra: { flexGrow: 1, flexShrink: 1, flexBasis: `${P.grande.nome * 100}%` },
  conta: { flexShrink: 1, maxWidth: `${P.conta.largura * 100}%`, marginStart: 'auto', fontVariant: ['tabular-nums'] },
});
