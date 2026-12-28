import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type TextStyle, type ViewInstance } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, type AnimatedStyle } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { Badge } from '../pecas/Badge';
import type { EstadoDaVoz } from './contasDaVoz';
import { contaLinhas, menorLargura, Texto, TextoEquilibrado } from './Texto';
import { useAnda } from './useAnda';
import { useAnuncia } from './useAnuncia';
import { useCorEntre } from './useCorEntre';

const P = pecas.VoiceDial;
/** A largura de um algarismo e a de um espaço na Inter, em relação ao tamanho da letra. */
const ALGARISMO = 0.63;
const ESPACO = 0.28;

/** Em que ponto a conversa está e, embaixo, as palavras. Alguém começou a falar: elas começam do zero. */
export function Fala({ estado, text, hint }: { estado: EstadoDaVoz; text?: string; hint?: string }) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const { fontScale } = useWindowDimensions();
  const [fala, setFala] = useState({ estado, vez: 0 });
  if (fala.estado !== estado) setFala({ estado, vez: fala.vez + (estado === 'listening' || estado === 'speaking' ? 1 : 0) });
  const onde = t(`aui.voice.${estado}`);
  useAnuncia(onde);
  const cor = useCorEntre('ink', 'muted', useAnda(estado === 'idle' || estado === 'thinking' ? 1 : 0, P.cor, quieto), 'color');
  const dito = text?.trim();
  const maxWidth = P.fala.algarismos * ALGARISMO * P.fala.fontSize * fontScale;
  return (
    <View style={estilos.fala}>
      <Badge tone={estado === 'idle' ? 'neutral' : 'info'} dot style={estilos.selo}>
        {onde}
      </Badge>
      {dito ? (
        <Palavras key={fala.vez} texto={dito} maxWidth={maxWidth} cor={cor} />
      ) : estado === 'idle' ? (
        <TextoEquilibrado medidas={P.fala} tinta={cor} style={[estilos.dica, { maxWidth }]}>
          {hint ?? t('aui.voice.hint')}
        </TextoEquilibrado>
      ) : null}
    </View>
  );
}

const separa = (texto: string) => texto.split(/\s+/);

/** As palavras entram uma a uma. Quando o texto cresce, só as novas se movem. As linhas têm tamanho parecido, como no `TextoEquilibrado`. */
function Palavras({ texto, maxWidth, cor }: { texto: string; maxWidth: number; cor: AnimatedStyle<TextStyle> }) {
  const [lido, setLido] = useState({ texto, antes: 0 });
  if (lido.texto !== texto) setLido({ texto, antes: separa(lido.texto).length });
  const { width, fontScale } = useWindowDimensions();
  const espaco = ESPACO * P.fala.fontSize * fontScale;
  const fora = useRef<ViewInstance>(null);
  const linha = useRef<ViewInstance>(null);
  const [largura, setLargura] = useState<number>();
  // Antes de a tela ser desenhada: a palavra nova já aparece na linha certa.
  useLayoutEffect(() => {
    const cabe = Math.min(maxWidth, fora.current?.getBoundingClientRect?.().width ?? 0);
    const palavras = Array.from(linha.current?.children ?? [], (p) => ({ largura: p.getBoundingClientRect().width, espaco }));
    if (!cabe || !palavras.length) return;
    const linhas = contaLinhas(palavras, cabe);
    setLargura(linhas === 1 ? undefined : Math.min(cabe, Math.ceil(menorLargura(palavras, linhas, cabe)) + 1));
  }, [espaco, maxWidth, texto, width]);
  return (
    <View ref={fora} collapsable={false} style={estilos.fora}>
      <View ref={linha} accessible accessibilityRole="text" accessibilityLabel={texto} style={[estilos.palavras, { columnGap: espaco, maxWidth: largura ?? maxWidth }]}>
        {separa(texto).map((palavra, i) => (
          <Palavra key={i} espera={Math.max(0, i - lido.antes) * P.palavra.passo} cor={cor}>
            {palavra}
          </Palavra>
        ))}
      </View>
    </View>
  );
}

function Palavra({ espera, cor, children }: { espera: number; cor: AnimatedStyle<TextStyle>; children: string }) {
  const { quieto } = useTema();
  // A espera de quando ela chegou: não muda com as seguintes.
  const [atraso] = useState(quieto ? null : espera);
  const chegou = useSharedValue(atraso === null ? 1 : 0);
  useEffect(() => {
    if (atraso !== null) chegou.set(withDelay(atraso, anima(1, P.palavra, false)));
  }, [atraso, chegou]);
  const aparece = useAnimatedStyle(() => ({ opacity: chegou.get() }));
  return (
    <Animated.View style={aparece}>
      <Texto medidas={P.fala} tinta={cor} style={estilos.palavra}>
        {children}
      </Texto>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  fala: { width: '100%', minHeight: P.fala.altura, alignItems: 'center', gap: P.fala.vao },
  selo: { alignSelf: 'center' },
  dica: { textAlign: 'center' },
  fora: { width: '100%', alignItems: 'center' },
  palavras: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  palavra: { textAlign: 'center' },
});
