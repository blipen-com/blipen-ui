import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';

import { pecas } from '../base/pecas';
import { useTextos } from '../idiomas/i18n';
import { LARGURA_DA_PALAVRA, palavraMaisLonga, Texto } from '../interno/Texto';
import { Button } from './Button';
import { Icon } from './Icon';

const P = pecas.LoadMore;

export type LoadMoreProps = {
  /** Busca a próxima parte e a põe na lista. A peça espera a promessa; se ela falhar, avisa e deixa tentar de novo. */
  onMore: () => Promise<unknown>;
  /** Ainda há o que buscar. Sem mais nada, o botão some. */
  hasMore: boolean;
  /** Quantas linhas estão na lista. */
  count: number;
  /** Quantas há ao todo, na resposta mais nova. Sem ele, ou se não combina com `count` e `hasMore`, não há conta. */
  total?: number | null;
  /** O botão. Sem ele, "Ver mais". */
  label?: string;
  /** O botão depois de uma falha. Sem ele, "Tentar de novo". */
  retryLabel?: string;
  /** O que houve. Uma função recebe o erro. Sem ele, "Não deu para buscar o resto." */
  errorText?: string | ((error: unknown) => string);
  /** A conta. Sem ela, "50 de 56". */
  countText?: (count: number, total: number) => string;
  /** O que o leitor de tela diz quando chegam linhas. Sem ela, "6 linhas novas". */
  addedText?: (added: number) => string;
  /** O que o leitor de tela lê no fim, quando não há conta. Sem ele, "Fim da lista". */
  endText?: string;
  style?: StyleProp<ViewStyle>;
};

// Na vez dela: a fala não corta a do botão que a pessoa acabou de tocar, nem a do foco que mudou de lugar.
const diz = (frase: string) => AccessibilityInfo.announceForAccessibilityWithOptions(frase, { queue: true });

// O ícone e a palavra mais longa. A frase cede o espaço e quebra até aqui; se nem isso cabe ao lado do botão, ele desce.
// Vai em `width`: a frase ocupa a vista da conta, e o Yoga guarda o `flexBasis` da primeira medida, que seria o dela.
const larguraMinima = (frase: string, fontScale: number) => P.icone + P.vaoDoIcone + Math.ceil(palavraMaisLonga(frase).length * LARGURA_DA_PALAVRA * P.fontSize * fontScale);

/** O fim de uma lista que vem do servidor em partes: a conta e o botão que busca o resto. As linhas são do app. */
export function LoadMore({ onMore, hasMore, count, total, label, retryLabel, errorText, countText, addedText, endText, style }: LoadMoreProps) {
  const { t, formatNumber } = useTextos();
  const { fontScale } = useWindowDimensions();
  const [buscando, setBuscando] = useState(false);
  const [falha, setFalha] = useState<{ erro: unknown } | null>(null);
  const preso = useRef(false);
  /** Quantas linhas havia no toque, até a chegada das novas ser dita. */
  const antes = useRef<number | null>(null);
  const tocou = useRef(false);
  const fim = useRef<ViewInstance>(null);
  const frase = (erro: unknown) => (typeof errorText === 'function' ? errorText(erro) : errorText) ?? t('aui.more.failed');

  const busca = async () => {
    // Dois toques no mesmo instante: o estado ainda não mudou.
    if (preso.current) return;
    preso.current = true;
    tocou.current = true;
    antes.current = count;
    setBuscando(true);
    try {
      await onMore();
      setFalha(null);
    } catch (erro) {
      antes.current = null;
      setFalha({ erro });
    }
    preso.current = false;
    setBuscando(false);
  };

  // O botão sumiu, e o foco do leitor de tela estava nele: quem segue é o fim da lista. Antes do aviso, que espera a vez.
  useEffect(() => {
    if (hasMore || !tocou.current) return;
    tocou.current = false;
    if (fim.current) AccessibilityInfo.sendAccessibilityEvent(fim.current, 'focus');
  }, [hasMore]);
  // As linhas podem chegar à tela um pouco depois de a promessa terminar.
  useEffect(() => {
    if (buscando || antes.current === null) return;
    const novas = count - antes.current;
    if (novas || !hasMore) antes.current = null;
    if (novas > 0) diz(addedText?.(novas) ?? t('aui.more.added', { count: novas }));
  }, [addedText, buscando, count, hasMore, t]);
  // Cada falha é um objeto novo: a mesma frase é dita de novo.
  const falou = useRef<object | null>(null);
  useEffect(() => {
    if (!falha || falou.current === falha) return;
    falou.current = falha;
    diz(frase(falha.erro));
  });

  const erro = hasMore ? falha : null;
  // Um total que não combina com o resto está velho: melhor sem conta do que com uma errada.
  const conta = !erro && total != null && (hasMore ? total > count : total === count) ? (countText?.(count, total) ?? t('aui.more.count', { count, total: formatNumber(total) })) : null;
  return (
    <View style={[estilos.base, !erro && conta === null && estilos.so, style]}>
      {erro ? (
        <View accessible accessibilityLabel={frase(erro.erro)} style={[estilos.falha, { width: larguraMinima(frase(erro.erro), fontScale) }]}>
          <View style={[estilos.icone, { height: P.lineHeight * fontScale }]}>
            <Icon name="alert" size={P.icone} color="danger" />
          </View>
          <Texto medidas={P} cor="danger" style={estilos.frase}>
            {frase(erro.erro)}
          </Texto>
        </View>
      ) : conta !== null || !hasMore ? (
        <View ref={fim} accessible accessibilityLabel={conta ?? endText ?? t('aui.more.end')} style={conta === null && estilos.fim}>
          {conta === null ? null : (
            <Texto medidas={P} cor="muted">
              {conta}
            </Texto>
          )}
        </View>
      ) : null}
      {hasMore ? (
        <Button variant="secondary" size="lg" loading={buscando} onClick={() => void busca()} style={erro ? estilos.aDireita : undefined}>
          {erro ? (retryLabel ?? t('aui.action.retry')) : (label ?? t('aui.more.show'))}
        </Button>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: P.vao },
  so: { justifyContent: 'flex-end' },
  falha: { flexDirection: 'row', alignItems: 'flex-start', gap: P.vaoDoIcone, flexGrow: 1, flexShrink: 1, maxWidth: '100%' },
  // Quando desce, o botão continua do lado em que estava.
  aDireita: { marginStart: 'auto' },
  icone: { justifyContent: 'center' },
  frase: { flexShrink: 1 },
  // Só o leitor de tela o encontra. Sem tamanho nenhum, ele também não o acharia.
  fim: { width: 1, height: 1 },
});
