import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { Base, FLUTUA, useCorAnimada, useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { Relevo } from '../interno/Relevo';
import { Surge } from '../interno/Surge';
import { TextoEquilibrado } from '../interno/Texto';
import { useAnuncia } from '../interno/useAnuncia';
import { Button } from './Button';
import { Icon } from './Icon';

const P = pecas.CodeScanner;
const A = pecas.Apps;
const VAI_E_VOLTA = { duracao: P.varre.duracao, curva: [0.42, 0, 0.58, 1] } as const;

export type CodeScannerProps = {
  /** Procurando, leu, ou sem acesso à câmera. */
  state?: 'scanning' | 'found' | 'blocked';
  /** A imagem da câmera: a visão que o app usa para ler. Ela ocupa a janela inteira. */
  children?: ReactNode;
  hint?: string;
  foundText?: string;
  /** A saída de quem não consegue ler. Sem ela, não há botão. */
  onType?: () => void;
  typeLabel?: string;
  /** Abre os ajustes do aparelho. Só aparece em "blocked". */
  onSettings?: () => void;
  blockedTitle?: string;
  blockedText?: string;
  style?: StyleProp<ViewStyle>;
};

/** A câmera em uma janela afundada, com a linha que varre. A câmera e a leitura são do app. */
export function CodeScanner({ state = 'scanning', children, hint, foundText, onType, typeLabel, onSettings, blockedTitle, blockedText, style }: CodeScannerProps) {
  const { t } = useTextos();
  const leu = state === 'found';
  const sem = state === 'blocked';
  const diz = leu ? (foundText ?? t('aui.scan.found')) : (hint ?? t('aui.scan.hint'));
  const titulo = blockedTitle ?? t('aui.scan.blocked');
  useAnuncia(sem ? titulo : diz);
  const digita = onType ? (
    <Button size={sem ? 'md' : 'sm'} variant="secondary" onClick={onType}>
      {typeLabel ?? t('aui.scan.type')}
    </Button>
  ) : null;
  if (sem) {
    const I = pecas.TimedRequest.icone;
    return (
      <View style={[estilos.base, style]}>
        <Relevo sombra="insetSm" raio={I.tamanho / 2} style={estilos.icone}>
          <Icon name="camera" size={I.desenho} color="accent" />
        </Relevo>
        <View style={estilos.junto}>
          <TextoEquilibrado medidas={P.titulo} accessibilityRole="header" style={estilos.noMeio}>
            {titulo}
          </TextoEquilibrado>
          <TextoEquilibrado medidas={P.dica} cor="muted" style={estilos.noMeio}>
            {blockedText ?? t(onType ? 'aui.scan.blockedType' : 'aui.scan.blockedText')}
          </TextoEquilibrado>
        </View>
        {onSettings || digita ? (
          <View style={estilos.pe}>
            {onSettings ? <Button onClick={onSettings}>{t('aui.scan.settings')}</Button> : null}
            {digita}
          </View>
        ) : null}
      </View>
    );
  }
  return (
    <View style={[estilos.base, style]}>
      <View style={estilos.janela}>
        <Relevo sombra="inset" raio={P.janela.raio} style={StyleSheet.absoluteFill} />
        <Camera>{children}</Camera>
        {leu ? (
          <View pointerEvents="none" style={estilos.camada}>
            <Surge mexe movimento={A.surge} de={A.surge.de}>
              <Base cor={FLUTUA}>
                <Relevo sombra="popover" fundo="overlay" raio={P.ok.tamanho / 2} style={estilos.ok}>
                  <Icon name="check" size={P.ok.icone} color="accent" />
                </Relevo>
              </Base>
            </Surge>
          </View>
        ) : (
          <Varre />
        )}
      </View>
      <TextoEquilibrado medidas={leu ? { ...P.dica, fontWeight: P.dica.forte } : P.dica} cor={leu ? 'ink' : 'muted'} style={estilos.noMeio}>
        {diz}
      </TextoEquilibrado>
      {digita}
    </View>
  );
}

function Camera({ children }: { children: ReactNode }) {
  const fundo = useCorAnimada('borderStrong', 'backgroundColor');
  return (
    <Animated.View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[estilos.camera, fundo]}>
      {children}
    </Animated.View>
  );
}

/** A linha que varre a janela, sem parar. Com movimento reduzido, fica no meio. */
function Varre() {
  const { quieto } = useTema();
  const [altura, setAltura] = useState(0);
  const vai = useSharedValue(0);
  useEffect(() => {
    if (quieto) {
      vai.set(0.5);
      return;
    }
    vai.set(0);
    vai.set(withRepeat(anima(1, VAI_E_VOLTA, false), -1, true));
    return () => cancelAnimation(vai);
  }, [quieto, vai]);
  const anda = useAnimatedStyle(() => ({ transform: [{ translateY: vai.get() * Math.max(0, altura - P.varre.altura) }] }));
  return (
    <View pointerEvents="none" style={estilos.varre} onLayout={(e) => setAltura(e.nativeEvent.layout.height)}>
      <Animated.View style={[estilos.linha, useCorAnimada('primary', 'backgroundColor'), anda]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { alignItems: 'center', gap: P.vao },
  noMeio: { textAlign: 'center' },
  icone: { width: pecas.TimedRequest.icone.tamanho, height: pecas.TimedRequest.icone.tamanho, alignItems: 'center', justifyContent: 'center' },
  junto: { gap: P.junto },
  pe: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: P.pe },
  janela: { width: '100%', maxWidth: P.janela.largura, aspectRatio: 1, padding: P.janela.dentro },
  camera: { flex: 1, borderRadius: P.janela.camera, overflow: 'hidden' },
  camada: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  ok: { width: P.ok.tamanho, height: P.ok.tamanho, alignItems: 'center', justifyContent: 'center' },
  varre: { position: 'absolute', top: P.varre.cima, right: P.varre.lados, bottom: P.varre.cima, left: P.varre.lados },
  linha: { height: P.varre.altura, borderRadius: P.varre.altura / 2 },
});
