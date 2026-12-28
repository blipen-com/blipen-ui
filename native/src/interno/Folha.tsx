import { BlurView } from 'expo-blur';
import { useEffect, useState, type ReactNode } from 'react';
import { BackHandler, Keyboard, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, useCorAnimada, useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { BORRAO_DO_IOS } from './AtrasDoVeu';
import { Relevo } from './Relevo';
import { emTrechos } from './RelevoParado';
import { useArrasto } from './useArrasto';

const P = pecas.Folha;
const V = pecas.Veu;
/** A lista começa este tanto mais em cima, por baixo do vão do alto: rente à primeira peça, cortaria a luz dela em linha reta. */
const LUZ = emTrechos(tokens.sombra.light.raisedSm).margem;
const Borrao = Animated.createAnimatedComponent(BlurView);

export type FolhaProps = {
  aberta: boolean;
  /** Quanto do véu aparece, de 0 a 1. Dê o mesmo valor ao `AtrasDoVeu` em volta da tela. */
  veu: SharedValue<number>;
  /** O alto, com o título: fica parado e serve para arrastar. Não ponha botões nele. */
  alto: ReactNode;
  /** Um texto embaixo do alto. Com a letra grande ele rola com o resto: parado, tomaria o lugar da lista em um aparelho pequeno. */
  apoio?: ReactNode;
  /** O nome do véu, que é o botão de cancelar, para o leitor de tela. Padrão: "Cancelar", no idioma. */
  cancelar?: string;
  /** Tocar no véu, arrastar para baixo ou voltar no Android. É daqui que o app põe `aberta` em `false`. */
  onFechar: () => void;
  children: ReactNode;
};

/**
 * A folha do celular: sobe de baixo, sobre a tela. A barra e o alto ficam parados e servem para arrastá-la; o que vem depois
 * rola. O arrasto é um atalho: o véu continua sendo o botão de cancelar. Com um campo dentro, ela sobe com o teclado.
 */
export function Folha({ aberta, veu, alto, apoio, cancelar, onFechar, children }: FolhaProps) {
  const { tema, quieto } = useTema();
  const { t } = useTextos();
  const { height, fontScale } = useWindowDimensions();
  const margens = useSafeAreaInsets();
  const [montada, setMontada] = useState(aberta);
  if (aberta && !montada) setMontada(true);
  const sobe = useSharedValue(0);
  const altura = useSharedValue(height);
  const { gesto, toque, acena, saidaEmCurso } = useArrasto({ sobe, veu, altura, quieto, onFechar });

  useEffect(() => {
    if (!montada) return;
    // Fechada pelo dedo, a folha já está descendo, na velocidade dele.
    const jaSai = aberta ? null : saidaEmCurso();
    if (jaSai === null) {
      sobe.set(anima(aberta ? 1 : 0, aberta ? P.sobe : P.desce, quieto));
      veu.set(anima(aberta ? 1 : 0, aberta ? V.aparece : V.some, quieto));
    }
    if (aberta) {
      const volta = BackHandler.addEventListener('hardwareBackPress', () => {
        onFechar();
        return true;
      });
      return () => volta.remove();
    }
    const id = setTimeout(() => setMontada(false), quieto ? 0 : (jaSai ?? P.desce.duracao));
    return () => clearTimeout(id);
  }, [aberta, montada, onFechar, quieto, saidaEmCurso, sobe, veu]);

  const [teclado, setTeclado] = useState(0);
  const empurra = useSharedValue(0);
  useEffect(() => {
    if (!montada) return;
    const poe = (quanto: number, duracao: number) => {
      setTeclado(quanto);
      empurra.set(anima(quanto, { ...P.sobe, duracao: duracao || P.sobe.duracao }, quieto));
    };
    const escutas =
      Platform.OS === 'ios'
        ? [Keyboard.addListener('keyboardWillChangeFrame', (e) => poe(Math.max(0, height - e.endCoordinates.screenY), e.duration))]
        : [Keyboard.addListener('keyboardDidShow', (e) => poe(e.endCoordinates.height, 0)), Keyboard.addListener('keyboardDidHide', () => poe(0, 0))];
    return () => escutas.forEach((e) => e.remove());
  }, [empurra, height, montada, quieto]);

  const folha = useAnimatedStyle(() => ({
    transform: [{ translateY: altura.get() * (1 - sobe.get()) - empurra.get() * sobe.get() + interpolate(acena.get(), [0, P.arrasta.aceno.auge, 1], [0, P.arrasta.aceno.desce, 0]) }],
  }));
  const escurece = useAnimatedStyle(() => ({ opacity: veu.get() }));
  // A opacidade não serve para o borrão do iOS: o que cresce é a força dele.
  const borra = useAnimatedProps(() => ({ intensity: BORRAO_DO_IOS * veu.get() }));
  const fundo = useCorAnimada('backdrop', 'backgroundColor');
  const pegador = useCorAnimada('borderStrong', 'backgroundColor');
  const pegado = useCorAnimada('muted', 'backgroundColor');
  const aparece = useAnimatedStyle(() => ({ opacity: toque.get() }));
  const alarga = useAnimatedStyle(() => ({ transform: [{ scaleX: quieto ? 1 : 1 + (P.pegador.alarga - 1) * toque.get() }] }));
  if (!montada) return null;

  const apoioNaLista = fontScale >= P.letraGrande;
  return (
    <GestureHandlerRootView style={StyleSheet.absoluteFill} pointerEvents={aberta ? 'auto' : 'none'} accessibilityViewIsModal>
      {Platform.OS === 'ios' ? <Borrao tint={tema} style={StyleSheet.absoluteFill} pointerEvents="none" animatedProps={borra} /> : null}
      <Animated.View style={[StyleSheet.absoluteFill, escurece]}>
        <Animated.View style={[StyleSheet.absoluteFill, fundo]} />
        <Pressable style={StyleSheet.absoluteFill} accessibilityRole="button" accessibilityLabel={cancelar ?? t('aui.cancel')} onPress={onFechar} />
      </Animated.View>
      <Animated.View style={[estilos.lugar, folha]} onLayout={(e) => altura.set(e.nativeEvent.layout.height)}>
        <Base>
          <Relevo sombra={P.sombra} raio={P.raio} style={[estilos.folha, { maxHeight: height - margens.top - P.raio - teclado }]}>
            <GestureDetector gesture={gesto}>
              <View style={estilos.puxa} collapsable={false}>
                <Animated.View style={[estilos.pegador, alarga]}>
                  <Animated.View style={[estilos.traco, pegador]} />
                  <Animated.View style={[estilos.traco, pegado, aparece]} />
                </Animated.View>
                {alto}
                {apoioNaLista ? null : apoio}
              </View>
            </GestureDetector>
            <ScrollView bounces={false} style={estilos.lista} keyboardShouldPersistTaps="handled" contentContainerStyle={[estilos.itens, { paddingBottom: P.lados + (teclado > 0 ? 0 : margens.bottom) + P.raio }]}>
              {apoioNaLista ? apoio : null}
              {children}
            </ScrollView>
          </Relevo>
        </Base>
      </Animated.View>
    </GestureHandlerRootView>
  );
}

const estilos = StyleSheet.create({
  lugar: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  // Os cantos de baixo são retos no desenho: a folha passa do fim da tela o tanto do canto.
  folha: { marginBottom: -P.raio },
  puxa: { paddingTop: P.cima, paddingHorizontal: P.lados },
  pegador: { alignSelf: 'center', width: P.pegador.largura, height: P.pegador.altura, marginBottom: P.pegador.vao },
  traco: { ...StyleSheet.absoluteFill, borderRadius: P.pegador.altura / 2 },
  lista: { flexShrink: 1, marginTop: -LUZ },
  itens: { paddingTop: LUZ, paddingHorizontal: P.lados },
});
