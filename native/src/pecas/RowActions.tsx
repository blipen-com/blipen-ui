import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { BackHandler, I18nManager, Platform, Pressable, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { useFuncoes } from '../base/funcoes';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, FLUTUA, useBase, useTema } from '../base/tema';
import { useBate } from '../base/toque';
import { useTextos } from '../idiomas/i18n';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { Linhao } from '../interno/Linhao';
import { Redondo } from '../interno/Redondo';
import { Relevo } from '../interno/Relevo';
import { useCamadaDeCima } from '../interno/Sobreposta';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useApaga } from '../interno/useApaga';
import { useFora } from '../interno/useFora';

const P = pecas.RowActions;
const A = pecas.Apps;
/** O que o dedo anda antes de a linha ir com ele. Menos que isto é um toque; para cima ou para baixo, é a tela que rola. */
const FOLGA = 10;
/** Para que lado a linha desliza: o começo do texto. */
const LADO = I18nManager.isRTL ? 1 : -1;
/** O VoiceOver não conhece o item de menu do React Native. */
const PAPEL = Platform.OS === 'ios' ? 'button' : 'menuitem';

export type RowActionsItem = { id: string | number; title: string; detail?: string; icon?: Desenhavel };
export type RowActionsAction<T extends RowActionsItem = RowActionsItem> = {
  id: string;
  label: string;
  icon: Desenhavel;
  /** Vermelha: apagar, remover. */
  danger?: boolean;
  /** O que se lê no lugar da linha: "Corrida apagada". Com ele, há o Desfazer, e `onSelect` só é chamada quando o prazo acaba. */
  doneLabel?: string | ((item: T) => string);
  /** Com `doneLabel`, tire aqui a linha de `items`. Se a promessa falhar, a linha volta. */
  onSelect?: (item: T) => unknown;
};
export type RowActionsProps<T extends RowActionsItem = RowActionsItem> = {
  items: readonly T[];
  /** Uma ou duas em "swipe"; até cinco em "hold". */
  actions: readonly RowActionsAction<T>[];
  /** Como as ações aparecem: ao deslizar a linha ou ao segurar. */
  variant?: 'swipe' | 'hold';
  /** O toque na linha. Sem ela, o toque abre as ações. */
  onOpen?: (item: T) => void;
  /** O nome da lista para o leitor de tela. */
  label?: string;
  style?: StyleProp<ViewStyle>;
};

type PropsDaLinha<T extends RowActionsItem> = {
  item: T;
  actions: readonly RowActionsAction<T>[];
  aberta: boolean;
  /** Há outra linha aberta: o toque nesta só a fecha. */
  outra: boolean;
  onAbre: (sim: boolean) => void;
  onFaz: (acao: RowActionsAction<T>) => void;
  onToca?: () => void;
};
/** Quem usa o leitor de tela não desliza nem segura: as ações vêm no menu dele. */
const paraOLeitor = <T extends RowActionsItem>(actions: readonly RowActionsAction<T>[], onFaz: (acao: RowActionsAction<T>) => void) => ({
  accessibilityActions: actions.map((a) => ({ name: a.id, label: a.label })),
  onAccessibilityAction: ({ nativeEvent: { actionName } }: { nativeEvent: { actionName: string } }) => {
    const acao = actions.find((a) => a.id === actionName);
    if (acao) onFaz(acao);
  },
});

function Desliza<T extends RowActionsItem>({ item, actions, aberta, outra, onAbre, onFaz, onToca }: PropsDaLinha<T>) {
  const { quieto } = useTema();
  const { aoUsar } = useFuncoes();
  const vao = actions.length * (P.acao.tamanho + P.acao.vao);
  /** Quanto a linha deslizou, sempre para mais. */
  const x = useSharedValue(aberta ? vao : 0);
  const base = useSharedValue(0);
  useEffect(() => {
    x.set(anima(aberta ? vao : 0, A.calmo, quieto));
  }, [aberta, quieto, vao, x]);
  const bate = useBate();
  const usou = () => aoUsar?.();
  const trava = (sim: boolean) => {
    bate('passo');
    onAbre(sim);
  };
  const gesto = usePanGesture({
    activeOffsetX: [-FOLGA, FOLGA],
    failOffsetY: [-FOLGA, FOLGA],
    maxPointers: 1,
    onActivate: ({ translationX }) => {
      'worklet';
      // Começa de onde está, sem pular a folga.
      base.set(x.get() - LADO * translationX);
      scheduleOnRN(usou);
    },
    onUpdate: ({ translationX }) => {
      'worklet';
      const v = base.get() + LADO * translationX;
      x.set(v < 0 ? v / P.cede : v > vao ? vao + (v - vao) / P.cede : v);
    },
    onDeactivate: () => {
      'worklet';
      const abre = x.get() > vao * (aberta ? P.solta : P.puxa);
      x.set(anima(abre ? vao : 0, A.calmo, quieto));
      if (abre !== aberta) scheduleOnRN(trava, abre);
    },
  });
  const anda = useAnimatedStyle(() => ({ transform: [{ translateX: LADO * x.get() }] }));
  const aparece = useAnimatedStyle(() => ({ opacity: Math.min(1, Math.max(0, x.get() / P.acao.tamanho)) }));
  return (
    <View>
      <Animated.View pointerEvents={aberta ? 'auto' : 'none'} accessibilityElementsHidden={!aberta} importantForAccessibility={aberta ? 'auto' : 'no-hide-descendants'} style={[estilos.fundo, aparece]}>
        {actions.map((a) => (
          <Redondo
            key={a.id}
            rotulo={`${a.label}: ${item.title}`}
            tamanho={P.acao.tamanho}
            onClick={() => {
              onAbre(false);
              onFaz(a);
            }}
          >
            <Desenho nome={a.icon} size={A.redondo.icone} color={a.danger ? 'danger' : 'ink'} />
          </Redondo>
        ))}
      </Animated.View>
      <GestureDetector gesture={gesto}>
        <Animated.View collapsable={false} style={anda}>
          <Toque
            papel="linha"
            aperta={A.aperta}
            raio={A.linhao.raio}
            {...paraOLeitor(actions, onFaz)}
            onPress={() => {
              if (aberta || outra) onAbre(false);
              else if (onToca) onToca();
              else onAbre(true);
            }}
          >
            {(apertada) => <Linhao icon={item.icon} title={item.title} detail={item.detail} apertada={apertada} />}
          </Toque>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

type Lugar = { x: number; y: number; largura: number; altura: number };

function Segura<T extends RowActionsItem>({ item, actions, outra, onAbre, onFaz, onToca }: PropsDaLinha<T>) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const base = useBase();
  const mostra = useCamadaDeCima();
  const linha = useRef<ViewInstance>(null);
  const [lugar, setLugar] = useState<Lugar | null>(null);
  const some = useCallback(() => setLugar(null), []);
  // O menu vive em outra camada: ele chama sempre o que veio por último.
  const chama = useRef({ onAbre, onFaz });
  useEffect(() => {
    chama.current = { onAbre, onFaz };
  });
  useEffect(() => {
    if (!lugar) return;
    mostra(
      <Base cor={base}>
        <Menu
          actions={actions}
          nome={t('aui.row.actions', { name: item.title })}
          fechar={t('aui.close')}
          lugar={lugar}
          onSai={() => chama.current.onAbre(false)}
          onSaiu={(acao) => {
            some();
            if (acao) chama.current.onFaz(acao as RowActionsAction<T>);
          }}
        />
      </Base>,
    );
  }, [actions, base, item.title, lugar, mostra, some, t]);
  useEffect(() => {
    if (!lugar) return;
    return () => mostra(null);
  }, [lugar, mostra]);
  const abre = () =>
    linha.current?.measureInWindow((x, y, largura, altura) => {
      setLugar({ x, y, largura, altura });
      onAbre(true);
    });
  const bate = useBate();
  const segurou = () => {
    bate('escolhe');
    abre();
  };
  const apaga = useAnda(outra ? P.some : 1, A.padrao, quieto);
  const fraca = useAnimatedStyle(() => ({ opacity: apaga.get() }));
  return (
    <Animated.View style={fraca}>
      <Toque ref={linha} papel="linha" aperta={A.aperta} raio={A.linhao.raio} {...paraOLeitor(actions, onFaz)} delayLongPress={P.segura} onLongPress={segurou} onPress={() => (onToca ? onToca() : abre())}>
        {(apertada) => <Linhao icon={item.icon} title={item.title} detail={item.detail} apertada={apertada} />}
      </Toque>
    </Animated.View>
  );
}

type PropsDoMenu = { actions: readonly RowActionsAction<never>[]; nome: string; fechar: string; lugar: Lugar; /** Começou a sair. */ onSai: () => void; onSaiu: (acao?: RowActionsAction<never>) => void };

/** Abre para baixo da linha; para cima, quando sairia da tela. */
function Menu({ actions, nome, fechar, lugar, onSai, onSaiu }: PropsDoMenu) {
  const { quieto } = useTema();
  const { height, width } = useWindowDimensions();
  const margens = useSafeAreaInsets();
  const [altura, setAltura] = useState(0);
  const M = P.menu;
  const embaixo = lugar.y + lugar.altura + M.longe;
  const emcima = lugar.y - M.longe - altura;
  const sobe = embaixo + altura > height - margens.bottom && emcima > margens.top;
  const largura = Math.min(M.largura, lugar.largura);
  const beira = I18nManager.isRTL ? { left: lugar.x } : { right: width - lugar.x - lugar.largura };

  const abre = useSharedValue(0);
  const pronto = altura > 0;
  useEffect(() => {
    if (pronto) abre.set(anima(1, A.surge, quieto));
  }, [abre, pronto, quieto]);
  const saindo = useRef(false);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);
  const sai = useCallback(
    (acao?: RowActionsAction<never>) => {
      if (saindo.current) return;
      saindo.current = true;
      onSai();
      abre.set(anima(0, A.rapido, quieto));
      espera.current = setTimeout(() => onSaiu(acao), quieto ? 0 : A.rapido.duracao);
    },
    [abre, onSai, onSaiu, quieto],
  );
  useEffect(() => {
    const volta = BackHandler.addEventListener('hardwareBackPress', () => {
      sai();
      return true;
    });
    return () => volta.remove();
  }, [sai]);
  const de = (sobe ? 1 : -1) * A.surge.de;
  const entra = useAnimatedStyle(() => ({ opacity: abre.get(), transform: [{ translateY: de * (1 - abre.get()) }] }));
  return (
    <>
      <Pressable style={StyleSheet.absoluteFill} accessibilityRole="button" accessibilityLabel={fechar} onPress={() => sai()} />
      <Animated.View
        accessibilityRole="menu"
        accessibilityLabel={nome}
        onLayout={(e) => setAltura(e.nativeEvent.layout.height)}
        style={[estilos.menu, { width: largura, top: sobe ? emcima : embaixo }, beira, entra]}
      >
        <Base cor={FLUTUA}>
          <Relevo sombra="popover" fundo="overlay" raio={M.raio} style={StyleSheet.absoluteFill} />
          {actions.map((a) => (
            <Toque key={a.id} papel="linha" aperta={A.aperta} raio={M.item.raio} accessibilityRole={PAPEL} onPress={() => sai(a)}>
              {(apertada) => (
                <>
                  <Relevo outra="insetSm" quanto={apertada} raio={M.item.raio} style={StyleSheet.absoluteFill} />
                  <View style={estilos.item}>
                    <Texto medidas={M.item.letra} cor={a.danger ? 'danger' : 'ink'} style={estilos.nome}>
                      {a.label}
                    </Texto>
                    <Desenho nome={a.icon} size={M.item.icone} color={a.danger ? 'danger' : 'muted'} />
                  </View>
                </>
              )}
            </Toque>
          ))}
        </Base>
      </Animated.View>
    </>
  );
}

/** Uma lista com ações em cada linha, ao deslizar ou ao segurar. */
export function RowActions<T extends RowActionsItem>({ items, actions, variant = 'swipe', onOpen, label, style }: RowActionsProps<T>) {
  const [a, setA] = useState<T['id'] | null>(null);
  const apaga = useApaga(P.vao);
  const fora = useFora(variant === 'swipe' && a !== null, () => setA(null));
  const faz = (item: T) => (acao: RowActionsAction<T>) => {
    if (!acao.doneLabel) return void acao.onSelect?.(item);
    apaga.apaga(item.id, typeof acao.doneLabel === 'function' ? acao.doneLabel(item) : acao.doneLabel, () => acao.onSelect?.(item));
  };
  const Linha = variant === 'hold' ? Segura : Desliza;
  const linha = (x: T): ReactNode =>
    apaga.linha(x.id) ?? (
      <Linha<T> key={x.id} item={x} actions={actions} aberta={a === x.id} outra={a !== null && a !== x.id} onAbre={(sim) => setA(sim ? x.id : null)} onFaz={faz(x)} onToca={onOpen && (() => onOpen(x))} />
    );
  return (
    <View {...fora} accessibilityRole="list" accessibilityLabel={label} style={[estilos.lista, style]}>
      {items.map(linha)}
    </View>
  );
}

const estilos = StyleSheet.create({
  lista: { gap: P.vao },
  fundo: { position: 'absolute', top: 0, bottom: 0, end: 0, flexDirection: 'row', alignItems: 'center', gap: P.acao.vao },
  menu: { position: 'absolute', gap: P.menu.vao, padding: P.menu.dentro },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: P.menu.item.vao, minHeight: P.menu.item.altura, paddingTop: P.menu.item.cima, paddingEnd: P.menu.item.fim, paddingBottom: P.menu.item.baixo, paddingStart: P.menu.item.inicio },
  nome: { flexShrink: 1 },
});
