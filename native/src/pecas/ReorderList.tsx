import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { useTextos } from '../idiomas/i18n';
import { lugar, muda } from '../interno/contasDosApps';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';
import { useAnda } from '../interno/useAnda';
import { useCorEntre } from '../interno/useCorEntre';
import { Icon } from './Icon';

const P = pecas.ReorderList;
const A = pecas.Apps;

export type ReorderListItem = { id: string | number; label: string; detail?: string };
export type ReorderListProps<T extends ReorderListItem = ReorderListItem> = {
  /** Na ordem de agora. */
  items: readonly T[];
  /** Os `id` na ordem nova. Guarde-a e devolva `items` nela. */
  onChange?: (ids: T['id'][]) => void;
  /** O nome da lista para o leitor de tela: "Ordem de preferência". */
  label: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Uma lista que se ordena com o dedo. Quem está no caminho abre espaço, e cada linha mostra o lugar em que ficaria. */
export function ReorderList<T extends ReorderListItem>({ items, onChange, label, disabled = false, style }: ReorderListProps<T>) {
  const { t } = useTextos();
  const { aoUsar } = useFuncoes();
  const bate = useBate();
  const [alturas, setAlturas] = useState<Readonly<Record<string, number>>>({});
  const [pega, setPega] = useState<{ id: T['id']; alvo: number } | null>(null);
  // Em um arrasto rápido o dedo solta antes de a tela ser refeita: o lugar escolhido fica também aqui.
  const alvo = useRef<number | null>(null);
  const altura = (x: T) => alturas[x.id] ?? P.linha.altura;
  /** Onde cada linha começa, com a lista nesta ordem. */
  const caixas = (l: readonly T[]) => {
    let y = 0;
    return l.map((x) => {
      const de = y;
      y += altura(x) + P.vao;
      return [de, altura(x)] as const;
    });
  };
  const agora = caixas(items);
  const de = pega ? items.findIndex((x) => x.id === pega.id) : -1;
  const ordem = pega && de >= 0 ? muda(items, de, pega.alvo) : items;
  const lugares = caixas(ordem);
  const fim = agora.at(-1);

  const poe = (i: number, para: number) => {
    const x = items[i];
    if (!x || para < 0 || para >= items.length || para === i) return;
    onChange?.(muda(items, i, para).map((y) => y.id));
    AccessibilityInfo.announceForAccessibility(t('aui.order.at', { name: x.label, place: para + 1, total: items.length }));
  };
  // Cada linha fica sempre no mesmo lugar da árvore e só muda de altura na tela: assim nenhuma é refeita no meio do movimento.
  const fixas = items.map((x, i) => ({ x, i })).sort((a, b) => (String(a.x.id) < String(b.x.id) ? -1 : 1));
  return (
    <View accessibilityRole="list" accessibilityLabel={label} style={[{ height: fim ? fim[0] + fim[1] : 0 }, style]}>
      {fixas.map(({ x, i }) => {
        const em = ordem.indexOf(x);
        return (
          <Linha
            key={x.id}
            item={x}
            lugar={em}
            y={lugares[em]![0]}
            medida={alturas[x.id] !== undefined}
            pega={pega?.id === x.id}
            disabled={disabled}
            limites={fim ? [-P.sobra, fim[0] + fim[1] - altura(x) + P.sobra] : [0, 0]}
            nome={t('aui.order.at', { name: x.label, place: i + 1, total: items.length })}
            onMede={(h) => setAlturas((l) => (l[x.id] === h ? l : { ...l, [x.id]: h }))}
            onPega={() => {
              aoUsar?.();
              bate('escolhe');
              alvo.current = i;
              setPega({ id: x.id, alvo: i });
            }}
            onLeva={(dy) => {
              const novo = lugar(agora, i, dy);
              if (novo !== alvo.current) bate('passo');
              alvo.current = novo;
              setPega((p) => (p && p.id === x.id && p.alvo !== novo ? { ...p, alvo: novo } : p));
            }}
            onLarga={(fica) => {
              setPega(null);
              if (fica && alvo.current !== null) poe(i, alvo.current);
              alvo.current = null;
            }}
            onPasso={(lado) => poe(i, i + lado)}
          />
        );
      })}
    </View>
  );
}

type PropsDaLinha = {
  item: ReorderListItem;
  lugar: number;
  y: number;
  medida: boolean;
  pega: boolean;
  disabled: boolean;
  limites: readonly [number, number];
  nome: string;
  onMede: (altura: number) => void;
  onPega: () => void;
  onLeva: (dy: number) => void;
  onLarga: (fica: boolean) => void;
  onPasso: (lado: 1 | -1) => void;
};
function Linha({ item, lugar: em, y, medida, pega, disabled, limites: [menor, maior], nome, onMede, onPega, onLeva, onLarga, onPasso }: PropsDaLinha) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const alto = useSharedValue(y);
  const base = useSharedValue(y);
  const inicio = useSharedValue(0);
  const pronta = useRef(false);
  useEffect(() => {
    // Na mão, quem manda é o dedo. Antes de medir as linhas, elas já nascem no lugar.
    if (pega) return;
    alto.set(anima(y, A.calmo, quieto || !pronta.current));
    if (medida) pronta.current = true;
  }, [alto, medida, pega, quieto, y]);
  const levanta = useAnda(pega ? 1 : 0, A.rapido, quieto);
  const fundo = useCorEntre('page', 'overlay', levanta, 'backgroundColor');
  const fica = useAnimatedStyle(() => ({ transform: [{ translateY: alto.get() }] }));
  const gesto = usePanGesture({
    enabled: !disabled,
    minDistance: 0,
    maxPointers: 1,
    onBegin: ({ absoluteY }) => {
      'worklet';
      inicio.set(absoluteY);
      base.set(alto.get());
      scheduleOnRN(onPega);
    },
    onUpdate: ({ absoluteY }) => {
      'worklet';
      const novo = Math.min(maior, Math.max(menor, base.get() + absoluteY - inicio.get()));
      alto.set(novo);
      scheduleOnRN(onLeva, novo - base.get());
    },
    onFinalize: ({ canceled }) => {
      'worklet';
      scheduleOnRN(onLarga, !canceled);
    },
  });
  return (
    <Animated.View style={[estilos.lugar, pega && estilos.porCima, fica]} onLayout={(e) => onMede(e.nativeEvent.layout.height)}>
      <Relevo sombra="raisedSm" outra="popover" quanto={levanta} pinta={fundo} raio={P.linha.raio} style={estilos.linha}>
        <Relevo sombra="insetSm" pinta={fundo} raio={P.lugar.tamanho / 2} style={estilos.conta}>
          <Texto medidas={P.lugar.letra} cor={em === 0 ? 'accent' : 'muted'} maxFontSizeMultiplier={1.3} style={estilos.algarismos}>
            {t('aui.order.place', { n: em + 1 })}
          </Texto>
        </Relevo>
        <View style={estilos.texto}>
          <Texto medidas={P.nome}>{item.label}</Texto>
          {item.detail ? (
            <Texto medidas={P.detalhe} cor="muted">
              {item.detail}
            </Texto>
          ) : null}
        </View>
        <GestureDetector gesture={gesto}>
          <View
            accessible
            collapsable={false}
            accessibilityRole="adjustable"
            accessibilityLabel={nome}
            accessibilityState={{ disabled }}
            accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
            onAccessibilityAction={({ nativeEvent: { actionName } }) => {
              if (!disabled) onPasso(actionName === 'increment' ? -1 : 1);
            }}
            style={[estilos.alca, disabled && { opacity: P.alca.desligada }]}
          >
            <Afunda quanto={levanta} pinta={fundo} />
            <Icon name="grip" size={P.alca.icone} color="muted" />
          </View>
        </GestureDetector>
      </Relevo>
    </Animated.View>
  );
}
const Afunda = ({ quanto, pinta }: { quanto: ReturnType<typeof useAnda>; pinta: ReturnType<typeof useCorEntre> }) => <Relevo outra="insetSm" quanto={quanto} pinta={pinta} raio={P.alca.tamanho / 2} style={StyleSheet.absoluteFill} />;

const estilos = StyleSheet.create({
  lugar: { position: 'absolute', top: 0, left: 0, right: 0 },
  porCima: { zIndex: 1 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: P.linha.vao, minHeight: P.linha.altura, paddingTop: P.linha.cima, paddingEnd: P.linha.fim, paddingBottom: P.linha.baixo, paddingStart: P.linha.inicio },
  conta: { width: P.lugar.tamanho, height: P.lugar.tamanho, alignItems: 'center', justifyContent: 'center' },
  algarismos: { fontVariant: ['tabular-nums'] },
  texto: { flex: 1, minWidth: 0 },
  alca: { width: P.alca.tamanho, height: P.alca.tamanho, alignItems: 'center', justifyContent: 'center' },
});
