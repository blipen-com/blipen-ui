import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';

import type { NomeDoIcone } from '../base/icones';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { Icon } from '../pecas/Icon';
import { Texto, TextoParado } from './Texto';

const P = pecas.SegmentedControl;

export type SegmentedOption<V extends string | number = string> = {
  value: V;
  /** Sem ele e sem ícone, vale o próprio `value`. */
  label?: string;
  icon?: NomeDoIcone;
  count?: number | string;
  /** Uma palavra em destaque depois do nome, como "Novo". */
  badge?: string;
  disabled?: boolean;
  /** O nome para o leitor de tela, quando não é o `label`. */
  ariaLabel?: string;
};
export type Opcao = SegmentedOption<string | number>;
export type PropsDasOpcoes = {
  nome: string | undefined;
  opcoes: readonly Opcao[];
  valor: string | number | undefined;
  aoEscolher: (valor: string | number) => void;
  /** Quem troca de tela é aba; quem escolhe um valor é opção. */
  abas: boolean;
  desligado: boolean;
};

/** Até onde a letra cresce sem passar da altura do botão. */
export const TETO = P.altura / P.texto.lineHeight;
export const nomeDa = (o: Opcao): string | undefined => o.label ?? (o.icon ? undefined : String(o.value));
export const larguraDoNome = (fontScale: number) => (fontScale > 1 ? P.larguraNaLetraGrande : P.largura);

/** O que vai dentro de uma opção: ícone, nome, conta e selo. */
export function Conteudo({ opcao, cor, fontScale }: { opcao: Opcao; cor: NomeDaCor; fontScale: number }) {
  const { cor: cores } = useTema();
  const { formatNumber } = useTextos();
  const nome = nomeDa(opcao);
  const { count } = opcao;
  const conta = typeof count === 'number' ? (Number.isFinite(count) ? formatNumber(count) : '') : count;
  return (
    <View style={estilos.conteudo}>
      {opcao.icon ? <Icon name={opcao.icon} size={P.icone} color={cor} /> : null}
      {nome === undefined ? null : (
        <Texto medidas={{ ...P.texto, letterSpacing: 0 }} cor={cor} numberOfLines={1} maxFontSizeMultiplier={TETO} style={{ maxWidth: larguraDoNome(fontScale) }}>
          {nome}
        </Texto>
      )}
      {conta ? (
        <Texto medidas={{ ...P.conta, letterSpacing: 0 }} cor="muted" numberOfLines={1} maxFontSizeMultiplier={TETO} style={estilos.numero}>
          {conta}
        </Texto>
      ) : null}
      {opcao.badge ? (
        <View style={[estilos.selo, { backgroundColor: cores.accentSoft }]}>
          <TextoParado medidas={{ ...P.selo, letterSpacing: 0 }} cor="accent" numberOfLines={1} maxFontSizeMultiplier={TETO}>
            {opcao.badge}
          </TextoParado>
        </View>
      ) : null}
    </View>
  );
}

/** O leitor de tela escolhe a opção direto: para ele, a bolinha é um botão como os outros. */
export function useLeitorDeTela(): boolean {
  const [ligado, setLigado] = useState(false);
  useEffect(() => {
    let vale = true;
    void AccessibilityInfo.isScreenReaderEnabled().then((sim) => vale && setLigado(sim));
    const escuta = AccessibilityInfo.addEventListener('screenReaderChanged', setLigado);
    return () => {
      vale = false;
      escuta.remove();
    };
  }, []);
  return ligado;
}

/** O que o leitor de tela sabe de uma opção. */
export const paraOLeitor = (o: Opcao, ativa: boolean, abas: boolean, desligado: boolean) =>
  ({
    accessibilityRole: abas ? 'tab' : 'radio',
    accessibilityLabel: o.ariaLabel ?? ([nomeDa(o), o.count, o.badge].filter((x) => x !== undefined && x !== '').join(', ') || String(o.value)),
    accessibilityState: { ...(abas ? { selected: ativa } : { checked: ativa }), disabled: desligado || o.disabled === true },
  }) as const;

const estilos = StyleSheet.create({
  conteudo: { flexDirection: 'row', alignItems: 'center', gap: P.vaoDoConteudo },
  numero: { fontVariant: ['tabular-nums'] },
  selo: { minHeight: P.selo.altura, borderRadius: P.selo.raio, paddingHorizontal: P.selo.lados, justifyContent: 'center' },
});
