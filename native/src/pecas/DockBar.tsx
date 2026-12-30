import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, FLUTUA, useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { Abre } from '../interno/Abre';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { Redondo } from '../interno/Redondo';
import { Relevo } from '../interno/Relevo';
import { Sulco, useLugares } from '../interno/Sulco';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useFora } from '../interno/useFora';
import { useValor } from '../interno/useValor';
import { Icon } from './Icon';
import { DentroDaBarra, NomeGrande, TabItem, useAbaSegurada, type TabItemProps } from './TabItem';

const P = pecas.DockBar;
const A = pecas.Apps;
const ABAS = pecas.TabItem;

export type DockBarItem = Omit<TabItemProps, 'current'> & { id: string };
export type DockBarAction = {
  id: string;
  label: string;
  /** O que ela pede, em poucas palavras. */
  description?: string;
  icon?: Desenhavel;
  onSelect?: () => void;
};
export type DockBarProps = {
  /** De duas a quatro abas, sempre com nome. */
  items: readonly DockBarItem[];
  /** O `id` da aba aberta. Com ele, passe também `onChange`. */
  value?: string;
  /** Sem ele, começa na primeira. */
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** O que o botão + mostra. Sem elas, não há botão. */
  actions?: readonly DockBarAction[];
  /** O nome da barra para o leitor de tela. */
  label?: string;
  /** O nome do botão + para o leitor de tela. Sem ele, "Criar". */
  actionsLabel?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** O lugar dela na tela. Presa embaixo, ela cresce para cima. */
  style?: StyleProp<ViewStyle>;
};

/** A barra de abas com o botão de criar ao lado. */
export function DockBar({ items, value, defaultValue, onChange, actions = [], label, actionsLabel, open, defaultOpen = false, onOpenChange, style }: DockBarProps) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const margens = useSafeAreaInsets();
  const [aba, setAba] = useValor<string | undefined>(value, defaultValue ?? items[0]?.id, (id) => (id === undefined ? undefined : onChange?.(id)));
  const [aberto, setAberto] = useValor(open, defaultOpen, onOpenChange);
  const [mira, setMira] = useState<string | null>(null);
  const [toca, setToca] = useState<string | null>(null);
  const tocada = useRef<string | null>(null);
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(relogio.current), []);
  const nome = actionsLabel ?? t('aui.dock.create');

  // Fechada, ela esquece o que estava marcado.
  const [estava, setEstava] = useState(aberto);
  if (estava !== aberto) {
    setEstava(aberto);
    if (!aberto) {
      setMira(null);
      setToca(null);
    }
  }
  useEffect(() => {
    if (!aberto) tocada.current = null;
  }, [aberto]);
  const fecha = () => {
    clearTimeout(relogio.current);
    setAberto(false);
  };
  const fora = useFora(aberto, fecha);

  const faz = (x: DockBarAction) => {
    if (tocada.current !== null) return;
    tocada.current = x.id;
    setMira(x.id);
    setToca(x.id);
    // O sulco chega à opção, e só então a barra se recolhe.
    relogio.current = setTimeout(
      () => {
        setAberto(false);
        x.onSelect?.();
      },
      quieto ? 0 : P.chega,
    );
  };
  const abre = (x: DockBarItem | undefined) => {
    if (!x) return;
    x.onClick?.();
    if (x.id !== aba) setAba(x.id);
    if (aberto) fecha();
  };

  const opcoes = useLugares();
  const abas = useLugares();
  const funda = useAnda(mira === null ? 0 : 1, A.padrao, quieto);
  const giro = useAnda(aberto ? 1 : 0, A.calmo, quieto);
  const gira = useAnimatedStyle(() => ({ transform: [{ rotate: `${P.mais.gira * giro.get()}deg` }] }));

  const { barra, segurou, vista, ...toques } = useAbaSegurada(items.length, (i) => abre(items[i]));
  const recuada = useSharedValue(0);
  const dentro = useMemo(() => ({ recuada, segurou }), [recuada, segurou]);
  const vistaAgora = vista === null ? undefined : items[vista];
  return (
    <Base cor={FLUTUA}>
      <View {...fora} style={[estilos.doca, { marginBottom: margens.bottom }, style]}>
        <View style={estilos.barra}>
          <Relevo sombra="popover" fundo="overlay" raio={P.raio} style={StyleSheet.absoluteFill} />
          <View style={estilos.dentro}>
            {actions.length > 0 ? (
              <Abre aberto={aberto} style={estilos.itens}>
                <Sulco alvo={mira === null ? undefined : opcoes.lugares[mira]} raio={P.item.raio} fundo={funda} cor="overlay" />
                {actions.map((x, i) => (
                  <Opcao key={x.id} i={i} aberto={aberto} onLayout={opcoes.mede(x.id)}>
                    <Toque
                      papel="linha"
                      aperta={A.aperta}
                      raio={P.item.raio}
                      afasta={-pecas.foco.grosso}
                      accessibilityLabel={x.description ? `${x.label}. ${x.description}` : x.label}
                      onAperta={(sim) => {
                        if (tocada.current === null) setMira(sim ? x.id : null);
                      }}
                      onPress={() => faz(x)}
                    >
                      {() => (
                        <View style={estilos.item}>
                          <View style={estilos.marca}>
                            <Desenho nome={x.icon} size={P.item.icone} color={mira === x.id ? 'accent' : 'muted'} />
                          </View>
                          <View style={estilos.textos}>
                            <Texto medidas={P.item.nome} cor={toca === x.id ? 'accent' : 'ink'}>
                              {x.label}
                            </Texto>
                            {x.description ? (
                              <Texto medidas={P.item.detalhe} cor="muted">
                                {x.description}
                              </Texto>
                            ) : null}
                          </View>
                        </View>
                      )}
                    </Toque>
                  </Opcao>
                ))}
              </Abre>
            ) : null}
            <View ref={barra} collapsable={false} accessibilityRole="tablist" accessibilityLabel={label} style={estilos.abas} {...toques}>
              <Sulco alvo={aba === undefined ? undefined : abas.lugares[aba]} raio={ABAS.aba.raio} cor="overlay" movimento={ABAS.desliza} />
              <DentroDaBarra value={dentro}>
                {items.map((x) => (
                  <View key={x.id} style={estilos.aba} onLayout={abas.mede(x.id)}>
                    <TabItem icon={x.icon} label={x.label} badge={x.badge} current={x.id === aba} onClick={() => abre(x)} />
                  </View>
                ))}
              </DentroDaBarra>
            </View>
          </View>
          {vistaAgora ? <NomeGrande {...vistaAgora} style={estilos.nomeGrande} /> : null}
        </View>
        {actions.length > 0 ? (
          <Redondo rotulo={aberto ? t('aui.close') : nome} tamanho={P.mais.tamanho} sombra="popover" estado={{ expanded: aberto }} onClick={() => (aberto ? fecha() : setAberto(true))}>
            <Animated.View style={gira}>
              <Icon name="plus" size={P.mais.icone} color="primary" />
            </Animated.View>
          </Redondo>
        ) : null}
      </View>
    </Base>
  );
}

/** Uma opção: sobe ao lugar um pouco depois da de cima. Ao fechar, todas saem juntas. */
function Opcao({ i, aberto, onLayout, children }: { i: number; aberto: boolean; onLayout: (e: LayoutChangeEvent) => void; children: ReactNode }) {
  const { quieto } = useTema();
  const chegou = useSharedValue(aberto ? 1 : 0);
  useEffect(() => {
    const vai = anima(aberto ? 1 : 0, A.calmo, quieto);
    chegou.set(aberto && !quieto ? withDelay(i * P.item.atraso, vai) : vai);
  }, [aberto, chegou, i, quieto]);
  const sobe = useAnimatedStyle(() => ({ opacity: chegou.get(), transform: [{ translateY: P.item.sobe * (1 - chegou.get()) }] }));
  return (
    <Animated.View onLayout={onLayout} style={sobe}>
      {children}
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  doca: { flexDirection: 'row', alignItems: 'flex-end', gap: P.vao },
  barra: { flex: 1, minWidth: 0 },
  dentro: { borderRadius: P.raio, overflow: 'hidden' },
  itens: { gap: P.itens.vao, paddingTop: P.itens.cima, paddingEnd: P.itens.fim, paddingBottom: P.itens.baixo, paddingStart: P.itens.inicio },
  item: { flexDirection: 'row', alignItems: 'center', gap: P.item.vao, minHeight: P.item.altura, paddingTop: P.item.cima, paddingEnd: P.item.fim, paddingBottom: P.item.baixo, paddingStart: P.item.inicio },
  marca: { width: P.item.marca, height: P.item.marca, alignItems: 'center', justifyContent: 'center' },
  textos: { flex: 1, minWidth: 0 },
  abas: { flexDirection: 'row', gap: ABAS.vao, padding: ABAS.dentro },
  // A aba estica pela largura: em uma caixa de cima para baixo, ficaria sem altura.
  aba: { flex: 1, minWidth: 0, flexDirection: 'row' },
  nomeGrande: { position: 'absolute', bottom: '100%', left: 0, right: 0, alignItems: 'center', paddingBottom: P.vao },
});
