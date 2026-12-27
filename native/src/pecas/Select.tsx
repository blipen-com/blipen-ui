import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { NomeDoIcone } from '../base/icones';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, useBase, useCorAnimada, useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { CamadaDoEstado, Gaveta, gavetaDoCampo } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { useCamadaDeCima } from '../interno/Sobreposta';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useValor } from '../interno/useValor';
import { Icon } from './Icon';

const P = pecas.Select;
/** O VoiceOver não conhece estes papéis no React Native e leria só o texto: no iPhone são botões. */
const PAPEL = Platform.OS === 'ios' ? ({ campo: 'button', opcao: 'button' } as const) : ({ campo: 'combobox', opcao: 'menuitem' } as const);
const LETRA = { fontSize: P.fontSize, lineHeight: P.lineHeight } as const;
/** O tanto que uma altura cresce com a letra do aparelho. */
const comLetra = (altura: number, texto: number, fontScale: number) => altura + Math.max(0, fontScale - 1) * texto;

export type SelectOption<V extends string | number = string> = {
  value: V;
  label: string;
  /** Uma frase embaixo do nome, na lista. */
  description?: string;
  icon?: NomeDoIcone;
  disabled?: boolean;
};
export type SelectProps<V extends string | number = string> = {
  options: readonly SelectOption<V>[];
  value?: V | null;
  defaultValue?: V | null;
  onChange?: (value: V, option: SelectOption<V>) => void;
  /** Sem escolha. Padrão: "Escolha…", no idioma em uso. */
  placeholder?: string;
  label?: string;
  hint?: string;
  /** O aviso, que abre a gaveta. `true` só marca o campo como errado. */
  error?: string | boolean | null;
  /** Escreve "Opcional" ao lado do nome. */
  optional?: boolean;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  /** O nome para o leitor de tela, quando não há `label`. */
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};
type Opcao = SelectOption<string | number>;
type Lugar = { x: number; y: number; largura: number; altura: number };

/** Escolher um entre vários. O campo abre e vira a própria lista, uma peça só; ao escolher, a marca corre até a opção e só então a peça fecha. */
export function Select<V extends string | number = string>({ options, value, defaultValue = null, onChange, placeholder, label, hint, error, optional = false, size = 'md', disabled = false, 'aria-label': rotulo, style }: SelectProps<V>) {
  const { t } = useTextos();
  const { fontScale } = useWindowDimensions();
  const base = useBase();
  const mostra = useCamadaDeCima();
  const campo = useRef<ViewInstance>(null);
  const [aberta, setAberta] = useState<Lugar | null>(null);
  const [escolhido, escolhe] = useValor<V | null>(value, defaultValue);
  const atual = options.find((o) => o.value === escolhido);
  const M = P[size];
  const altura = comLetra(M.altura, P.lineHeight, fontScale);
  const dica = placeholder ?? t('aui.choose');
  const nome = rotulo ?? label ?? dica;

  const some = useCallback(() => setAberta(null), []);
  // A lista vive em outra camada: ela chama sempre o que veio por último.
  const muda = useRef<(opcao: Opcao) => void>(undefined);
  useEffect(() => {
    muda.current = (opcao) => {
      const da = opcao as SelectOption<V>;
      escolhe(da.value);
      onChange?.(da.value, da);
    };
  }, [escolhe, onChange]);
  useEffect(() => {
    if (!aberta) return;
    mostra(
      <Base cor={base}>
        <Lista label={nome} fecharComo={atual?.label ?? dica} dica={dica} lados={M.lados} options={options} value={escolhido} lugar={aberta} onChange={(opcao) => muda.current?.(opcao)} onSaiu={some} />
      </Base>,
    );
  }, [aberta, atual, base, dica, escolhido, M, mostra, nome, options, some]);
  useEffect(() => {
    if (!aberta) return;
    return () => mostra(null);
  }, [aberta, mostra]);

  const comAviso = typeof error === 'string' && error !== '';
  return (
    <View style={[estilos.base, style, disabled && { opacity: P.desligado }]}>
      {label ? (
        // O campo já diz o nome ao leitor de tela.
        <View style={estilos.topo} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Texto medidas={P.rotulo} style={estilos.nome}>
            {label}
          </Texto>
          {optional ? (
            <Texto medidas={pecas.TextField.opcional} cor="muted">
              {t('aui.optional')}
            </Texto>
          ) : null}
        </View>
      ) : null}
      <Gaveta error={error} medidas={gavetaDoCampo(altura / 2)}>
        {(invalido) => (
          <Toque
            ref={campo}
            aperta={pecas.Button.aperta}
            raio={altura / 2}
            hitSlop={Math.max(0, (tokens.medida.touchTarget - M.altura) / 2)}
            disabled={disabled}
            accessibilityRole={PAPEL.campo}
            accessibilityLabel={optional ? `${nome}, ${t('aui.optional')}` : nome}
            accessibilityHint={hint}
            accessibilityValue={{ text: atual?.label ?? (nome === dica ? '' : dica) }}
            accessibilityState={{ expanded: aberta !== null, disabled }}
            onPress={() => campo.current?.measureInWindow((x, y, largura, alto) => setAberta({ x, y, largura, altura: alto }))}
          >
            {(apertada) => (
              <>
                <CamadaDoEstado aparece={invalido} avesso>
                  <Relevo sombra="raisedSm" outra="insetSm" quanto={apertada} raio={altura / 2} style={StyleSheet.absoluteFill} />
                </CamadaDoEstado>
                <CamadaDoEstado aparece={invalido}>
                  <Relevo sombra="lid" outra="insetSm" quanto={apertada} raio={altura / 2} style={StyleSheet.absoluteFill} />
                </CamadaDoEstado>
                <Rosto opcao={atual} dica={dica} altura={altura} lados={M.lados} />
              </>
            )}
          </Toque>
        )}
      </Gaveta>
      {!comAviso && hint ? (
        <Texto medidas={P.dica} cor="muted">
          {hint}
        </Texto>
      ) : null}
    </View>
  );
}

/** O que se vê fechado. Com a letra grande, um nome comprido quebra e o campo cresce. */
function Rosto({ opcao, dica, altura, lados, gira }: { opcao: Opcao | undefined; dica: string; altura: number; lados: number; gira?: SharedValue<number> }) {
  const grande = useWindowDimensions().fontScale > 1;
  return (
    <View style={[estilos.rosto, { minHeight: altura, paddingStart: lados, paddingEnd: lados - P.fimMenos }, grande && { paddingVertical: P.grande.respiro }]}>
      {opcao?.icon ? <Icon name={opcao.icon} size={P.icone} color="muted" /> : null}
      <Texto medidas={grande ? { ...LETRA, lineHeight: P.fontSize * P.grande.linha } : LETRA} cor={opcao ? 'ink' : 'placeholder'} numberOfLines={grande ? undefined : 1} style={estilos.valor}>
        {opcao?.label ?? dica}
      </Texto>
      {gira ? <Seta gira={gira} /> : <Icon name="chevron-down" size={P.seta} color="muted" />}
    </View>
  );
}
function Seta({ gira }: { gira: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${180 * gira.get()}deg` }] }));
  return (
    <Animated.View style={style}>
      <Icon name="chevron-down" size={P.seta} color="muted" />
    </Animated.View>
  );
}

type PropsDaLista = { label: string; fecharComo: string; dica: string; lados: number; options: readonly Opcao[]; value: string | number | null; lugar: Lugar; onChange: (opcao: Opcao) => void; onSaiu: () => void };

function Lista({ label, fecharComo, dica, lados, options, value, lugar, onChange, onSaiu }: PropsDaLista) {
  const { quieto } = useTema();
  const janela = useWindowDimensions();
  const margens = useSafeAreaInsets();
  const { fontScale } = janela;
  const escolhida = options.findIndex((o) => o.value === value);
  const alturas = options.map(({ description }) => {
    const texto = P.lineHeight + (description ? P.opcao.descricao.lineHeight : 0);
    return comLetra(Math.max(P.opcao.altura, texto + 2 * P.opcao.cima), texto, fontScale);
  });
  const antesDe = (i: number) => alturas.slice(0, i).reduce((a, b) => a + b, 0);

  // Cobre o campo e cresce para baixo; para cima, quando embaixo não cabe.
  const cheia = lugar.altura + P.lista.cima + antesDe(options.length) + P.lista.baixo;
  const embaixo = janela.height - margens.bottom - lugar.y - P.beira;
  const emcima = lugar.y + lugar.altura - margens.top - P.beira;
  const sobe = embaixo < cheia && emcima > embaixo;
  const altura = Math.min(cheia, lugar.altura + P.teto, sobe ? emcima : embaixo);
  const largura = Math.max(lugar.largura, P.largura * Math.max(1, Math.min(fontScale, (janela.width - 2 * P.beira) / P.largura)));
  const fim = lugar.x + lugar.largura;
  const x = Math.max(P.beira, lugar.x + largura <= janela.width - P.beira ? lugar.x : Math.min(fim, janela.width - P.beira) - largura);

  const abre = useSharedValue(0);
  const gira = useSharedValue(0);
  // Para cima, as folgas da lista trocam de lado.
  const [cima, baixo] = sobe ? [P.lista.baixo, P.lista.cima] : [P.lista.cima, P.lista.baixo];
  const meio = (i: number) => cima + antesDe(i) + ((alturas[i] ?? 0) - P.marca.altura) / 2;
  const marca = useSharedValue(meio(Math.max(0, escolhida)));
  const aparece = useSharedValue(escolhida < 0 ? 0 : 1);
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined);
  const saindo = useRef(false);
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    abre.set(anima(1, P.abre, quieto));
    gira.set(anima(1, P.gira, quieto));
    // Uma lista comprida já abre com a escolhida à vista.
    const visivel = altura - lugar.altura;
    const topo = cima + antesDe(Math.max(0, escolhida));
    if (topo + (alturas[escolhida] ?? 0) > visivel) rolagem.current?.scrollTo({ y: topo - visivel / 2, animated: false });
    return () => clearTimeout(relogio.current);
    // Abre uma vez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fecha = useCallback(() => {
    if (saindo.current) return;
    saindo.current = true;
    clearTimeout(relogio.current);
    abre.set(anima(0, P.fecha, quieto));
    gira.set(anima(0, P.gira, quieto));
    relogio.current = setTimeout(onSaiu, quieto ? 0 : P.fecha.duracao);
  }, [abre, gira, onSaiu, quieto]);
  useEffect(() => {
    const volta = BackHandler.addEventListener('hardwareBackPress', () => {
      fecha();
      return true;
    });
    return () => volta.remove();
  }, [fecha]);
  const escolhe = (i: number) => {
    const opcao = options[i];
    if (!opcao || opcao.disabled || saindo.current) return;
    if (opcao.value === value) return fecha();
    onChange(opcao);
    // Sem escolha antes, a marca nasce no lugar em vez de correr até ele.
    marca.set(anima(meio(i), P.corre, quieto || escolhida < 0));
    aparece.set(anima(1, P.corre, quieto));
    clearTimeout(relogio.current);
    relogio.current = setTimeout(fecha, quieto ? 0 : P.corre.duracao);
  };

  const peca = useAnimatedStyle(() => {
    const alto = lugar.altura + (altura - lugar.altura) * abre.get();
    return { height: alto, top: sobe ? lugar.y + lugar.altura - alto : lugar.y };
  });
  const corre = useAnimatedStyle(() => ({ opacity: aparece.get(), transform: [{ translateY: marca.get() }] }));
  const corDaMarca = useCorAnimada('primary', 'backgroundColor');
  const raio = Math.min(lugar.altura / 2, P.lg.altura / 2);
  const rosto = (
    <Pressable onPress={fecha} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Rosto opcao={options[escolhida]} dica={dica} altura={lugar.altura} lados={lados} gira={gira} />
    </Pressable>
  );
  return (
    <>
      <Pressable style={StyleSheet.absoluteFill} onPress={fecha} accessibilityRole="button" accessibilityLabel={fecharComo} />
      <Animated.View style={[estilos.lista, { left: x, width: largura }, peca]}>
        <Relevo sombra={P.sombra} raio={raio} style={StyleSheet.absoluteFill} />
        <View style={[estilos.dentro, { borderRadius: raio }]}>
          {sobe ? null : rosto}
          <ScrollView ref={rolagem} bounces={false} scrollEnabled={cheia > altura + 1} showsVerticalScrollIndicator={false} accessibilityRole="list" accessibilityLabel={label}>
            <View style={[estilos.corpo, { paddingTop: cima, paddingBottom: baixo }]}>
              <Relevo sombra="insetSm" raio={P.trilho.largura / 2} style={[estilos.trilho, sobe ? { top: P.trilho.baixo, bottom: P.trilho.cima } : { top: P.trilho.cima, bottom: P.trilho.baixo }]} />
              <Animated.View style={[estilos.marca, corDaMarca, corre]} />
              {options.map((opcao, i) => {
                const esta = i === escolhida;
                return (
                  <Toque
                    key={opcao.value}
                    aperta={pecas.Button.aperta}
                    raio={P.opcao.raio}
                    disabled={opcao.disabled}
                    accessibilityRole={PAPEL.opcao}
                    accessibilityState={{ selected: esta, disabled: opcao.disabled }}
                    accessibilityLabel={opcao.description ? `${opcao.label}. ${opcao.description}` : opcao.label}
                    onPress={() => escolhe(i)}
                    style={[estilos.opcao, { minHeight: alturas[i] }]}
                  >
                    {() => (
                      <>
                        {esta ? <Relevo sombra="raisedSm" raio={P.opcao.raio} style={StyleSheet.absoluteFill} /> : null}
                        {opcao.icon ? <Icon name={opcao.icon} size={P.icone} color={esta ? 'accent' : 'muted'} /> : null}
                        <View style={estilos.textos}>
                          <Texto medidas={{ ...LETRA, fontWeight: esta ? P.opcao.pesoDaEscolhida : '400' }} cor={opcao.disabled ? 'placeholder' : esta ? 'accent' : 'ink'} numberOfLines={1}>
                            {opcao.label}
                          </Texto>
                          {opcao.description ? (
                            <Texto medidas={P.opcao.descricao} cor="muted" numberOfLines={1}>
                              {opcao.description}
                            </Texto>
                          ) : null}
                        </View>
                      </>
                    )}
                  </Toque>
                );
              })}
            </View>
          </ScrollView>
          {sobe ? rosto : null}
        </View>
      </Animated.View>
    </>
  );
}

const estilos = StyleSheet.create({
  base: { gap: P.rotulo.vao, minWidth: 0 },
  topo: { flexDirection: 'row', alignItems: 'baseline', gap: P.rotulo.vao },
  nome: { flexShrink: 1 },
  rosto: { flexDirection: 'row', alignItems: 'center', gap: P.vao },
  valor: { flexShrink: 1, flexGrow: 1 },
  lista: { position: 'absolute' },
  dentro: { flex: 1, overflow: 'hidden' },
  corpo: { paddingEnd: P.lista.lados, paddingStart: P.lista.inicio },
  trilho: { position: 'absolute', start: P.trilho.inicio, width: P.trilho.largura },
  marca: { position: 'absolute', top: 0, start: P.marca.inicio, width: P.marca.largura, height: P.marca.altura, borderRadius: P.marca.largura / 2 },
  opcao: { flexDirection: 'row', alignItems: 'center', gap: P.opcao.vao, paddingVertical: P.opcao.cima, paddingHorizontal: P.opcao.lados },
  textos: { flex: 1, minWidth: 0 },
});
