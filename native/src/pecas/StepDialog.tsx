import { BlurView } from 'expo-blur';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, useCorAnimada, useTema } from '../base/tema';
import { BORRAO_DO_IOS } from '../interno/AtrasDoVeu';
import { Relevo } from '../interno/Relevo';

const P = pecas.StepDialog;
const V = pecas.Veu;
const Borrao = Animated.createAnimatedComponent(BlurView);
/** Com o teclado aberto, o que fica à vista abaixo do campo: o aviso de erro dele ou o botão que vem depois. */
const ABAIXO_DO_CAMPO = pecas.Button.lg.altura + 2 * P.vao;

export type StepDialogProps = {
  /** O nome do diálogo para o leitor de tela: o título dele. */
  'aria-label'?: string;
  /** O que fica atrás do véu, quando não há uma tela aberta: um desenho sem dados, nunca o vazio. */
  atras?: ReactNode;
  /** Sem `atras`, o diálogo fica sobre a tela viva: quanto do véu aparece, de 0 a 1. Dê o mesmo valor ao `AtrasDoVeu` em volta da tela. */
  veu?: SharedValue<number>;
  /** O passo mostrado. Quando muda, o teclado fecha e o diálogo volta ao começo. */
  passo?: string;
  /** Os erros à vista. Quando mudam, o campo em foco continua inteiro na tela. */
  erros?: unknown;
  /** O diálogo desce e, no fim, chama `onSaiu`. */
  saindo?: boolean;
  onSaiu?: () => void;
  children: ReactNode;
};

/**
 * A etapa de um fluxo: um diálogo solto, perto da base, por cima do conteúdo. Cresce para cima e, daí em diante, rola
 * inteiro. Tocar fora não fecha: ele tem campos preenchidos, ou uma chave que só aparece uma vez.
 */
export function StepDialog({ 'aria-label': nome, atras, veu: deFora, passo, erros, saindo = false, onSaiu, children }: StepDialogProps) {
  const { quieto, tema } = useTema();
  const margens = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();

  const sobe = useSharedValue(0);
  const daqui = useSharedValue(0);
  const veu = deFora ?? daqui;
  const viva = atras === undefined;
  const altura = useSharedValue(height);
  const fim = useRef(onSaiu);
  useEffect(() => {
    fim.current = onSaiu;
  }, [onSaiu]);
  // Chega uma vez e sai uma vez. Ligar ou desligar "reduzir movimento" no meio não repete nada.
  const calmo = useRef(quieto);
  useEffect(() => {
    calmo.current = quieto;
  }, [quieto]);
  useEffect(() => {
    const para = saindo ? 0 : 1;
    sobe.set(anima(para, saindo ? P.desce : P.sobe, calmo.current));
    veu.set(anima(para, saindo ? V.some : V.aparece, calmo.current));
    if (!saindo) return;
    const id = setTimeout(() => fim.current?.(), calmo.current ? 0 : P.desce.duracao);
    return () => clearTimeout(id);
  }, [saindo, sobe, veu]);
  const lugar = useAnimatedStyle(() => ({ transform: [{ translateY: (altura.get() + P.alem) * (1 - sobe.get()) }] }));
  const borra = useAnimatedProps(() => ({ intensity: BORRAO_DO_IOS * veu.get() }));
  const pagina = useCorAnimada('page', 'backgroundColor');
  const escurece = useAnimatedStyle(() => ({ opacity: veu.get() }));

  const rolagem = useRef<ScrollViewInstance>(null);
  const primeiro = useRef(true);
  useEffect(() => {
    if (primeiro.current) {
      primeiro.current = false;
      return;
    }
    // No Android o teclado continua aberto depois que o campo some.
    Keyboard.dismiss();
    rolagem.current?.scrollTo({ y: 0, animated: false });
  }, [passo]);

  // O sistema só garante que o campo apareça. O aviso de erro e o botão, logo abaixo, ficavam atrás do teclado.
  const rolou = useRef(0);
  const mostraCampo = useCallback(() => {
    const teclado = Keyboard.metrics();
    const campo = TextInput.State.currentlyFocusedInput();
    if (!teclado || !campo || !Keyboard.isVisible()) return;
    campo.measureInWindow((_x, y, _largura, alto) => {
      const falta = y + alto + ABAIXO_DO_CAMPO - teclado.screenY;
      if (falta > 0) rolagem.current?.scrollTo({ y: rolou.current + falta, animated: !quieto });
    });
  }, [quieto]);
  useEffect(() => {
    const escuta = Keyboard.addListener('keyboardDidShow', mostraCampo);
    return () => escuta.remove();
  }, [mostraCampo]);
  useEffect(() => mostraCampo(), [erros, mostraCampo]);

  // Com o teclado aberto, a base é o alto dele, e a área segura de baixo não conta.
  const [teclado, setTeclado] = useState(false);
  useEffect(() => {
    const escutas =
      Platform.OS === 'ios'
        ? // O iPhone nem sempre avisa que o teclado saiu: com um teclado físico, ele só muda de lugar, para fora da tela.
          [Keyboard.addListener('keyboardWillChangeFrame', (e) => setTeclado(e.endCoordinates.screenY < height))]
        : [Keyboard.addListener('keyboardDidShow', () => setTeclado(true)), Keyboard.addListener('keyboardDidHide', () => setTeclado(false))];
    return () => escutas.forEach((e) => e.remove());
  }, [height]);

  // No iPhone o diálogo rola por baixo da barra do aparelho, que o desfoca. No Android o texto se misturaria com a hora.
  const porBaixo = Platform.OS === 'ios' ? margens.top : 0;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, !viva && pagina]} accessibilityViewIsModal>
      {viva ? (
        Platform.OS === 'ios' ? <Borrao tint={tema} style={StyleSheet.absoluteFill} pointerEvents="none" animatedProps={borra} /> : null
      ) : (
        <View style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {atras}
        </View>
      )}
      <Animated.View style={[StyleSheet.absoluteFill, useCorAnimada('backdrop', 'backgroundColor'), escurece]} pointerEvents="none" />
      <KeyboardAvoidingView enabled={teclado} behavior="padding" style={[estilos.tela, { paddingTop: margens.top - porBaixo }]} accessibilityLabel={nome} pointerEvents={saindo ? 'none' : 'auto'}>
        <ScrollView
          ref={rolagem}
          onScroll={(e) => {
            rolou.current = e.nativeEvent.contentOffset.y;
          }}
          onFocus={() => setTimeout(mostraCampo, 50)}
          // A área encolhe com o teclado, no Android depois do aviso dele, e só então há para onde rolar.
          onLayout={mostraCampo}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[estilos.rolagem, { paddingTop: porBaixo + P.margem.cima, paddingBottom: teclado ? P.margem.baixo : Math.max(P.margem.baixo, margens.bottom) }]}
        >
          <Animated.View style={lugar} onLayout={(e) => altura.set(e.nativeEvent.layout.height)}>
            <Base>
              <Relevo sombra={P.sombra} raio={P.raio} style={[estilos.ficha, { paddingHorizontal: width <= P.estreito.ate ? P.estreito.lados : P.lados }]}>
                {children}
              </Relevo>
            </Base>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  // A `ScrollView` não pode receber `overflow: 'visible'`: o conteúdo ficaria preso à altura da tela e sobraria para cima, sem rolar.
  rolagem: { flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: P.margem.lados },
  ficha: { width: '100%', maxWidth: P.largura, alignSelf: 'center', gap: P.vao, paddingVertical: P.cima },
});
