import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import type { NomeDoIcone } from '../base/icones';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { Anel } from '../interno/Anel';
import { Relevo } from '../interno/Relevo';
import { cresceAte, Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { Icon } from './Icon';

const P = pecas.Dial;
/** A corda do miolo onde o número ainda cabe, e a largura média de um algarismo. */
const LARGURA_DO_MIOLO = P.miolo * 0.8;
const ALGARISMO = 0.6;

export type DialProps = {
  /** Com ele, é um medidor parado: o arco cobre `value` de `max`. Sem ele, é um botão. */
  value?: number;
  max?: number;
  /** Uma palavra embaixo do número. */
  caption?: string;
  /** Do botão. `reading`: o arco gira depressa. `done`: fecha e vira um certo. */
  state?: 'idle' | 'reading' | 'done';
  icon?: NomeDoIcone;
  /** O que o leitor de tela diz. */
  label?: string;
  onClick?: () => void;
  style?: StyleProp<ViewStyle>;
};

/** O mostrador: um sulco redondo com um botão no meio e um arco laranja. */
export function Dial({ value, ...props }: DialProps) {
  return value === undefined ? <Botao {...props} /> : <Medidor {...props} value={value} />;
}

function Medidor({ value, max = 100, caption, label, style }: DialProps & { value: number }) {
  const parte = Math.min(1, Math.max(0, value / max || 0));
  const teto = Math.max(1, cresceAte(LARGURA_DO_MIOLO, P.numero.fontSize, String(value).length * ALGARISMO));
  return (
    <View style={[estilos.base, style]} accessible accessibilityRole="image" accessibilityLabel={label ?? `${value} / ${max}`}>
      <Relevo sombra="dial" raio={P.tamanho / 2} style={StyleSheet.absoluteFill} />
      <Anel destino={parte} size={P.anel.tamanho} raio={P.anel.raio} grosso={P.anel.grosso} />
      <Relevo sombra="dialKnob" raio={P.miolo / 2} style={[estilos.miolo, estilos.icone]}>
        <Numero key={value} teto={teto}>
          {String(value)}
        </Numero>
        {caption ? (
          <Texto medidas={P.legenda} cor="muted" numberOfLines={1} maxFontSizeMultiplier={teto} style={estilos.legenda}>
            {caption}
          </Texto>
        ) : null}
      </Relevo>
    </View>
  );
}

/** Um número novo sobe no lugar do antigo. */
function Numero({ teto, children }: { teto: number; children: string }) {
  const { quieto } = useTema();
  const chega = useSharedValue(quieto ? 1 : 0);
  useEffect(() => {
    chega.set(anima(1, P.rola, quieto));
    // Uma vez: o `key` monta outro quando o número muda.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const sobe = useAnimatedStyle(() => ({ opacity: chega.get(), transform: [{ translateY: P.rola.de * P.numero.lineHeight * (1 - chega.get()) }] }));
  return (
    <Animated.View style={sobe}>
      <Texto medidas={P.numero} maxFontSizeMultiplier={teto} style={estilos.numero}>
        {children}
      </Texto>
    </Animated.View>
  );
}

function Botao({ state = 'idle', icon = 'fingerprint', label, onClick, style }: DialProps) {
  const { quieto } = useTema();
  const pronto = useSharedValue(state === 'done' ? 1 : 0);
  const aparece = useSharedValue(state === 'done' ? 1 : 0);
  useEffect(() => {
    const fim = state === 'done' ? 1 : 0;
    pronto.set(anima(fim, P.troca, quieto));
    aparece.set(anima(fim, P.some, quieto));
  }, [aparece, pronto, quieto, state]);

  const icone = useAnimatedStyle(() => ({ opacity: 1 - aparece.get(), transform: [{ scale: 1 - (1 - P.escondido) * pronto.get() }] }));
  const certo = useAnimatedStyle(() => ({ opacity: aparece.get(), transform: [{ scale: P.escondido + (1 - P.escondido) * pronto.get() }] }));

  return (
    <Toque aperta={P.sombra} raio={P.tamanho / 2} afasta={4} accessibilityLabel={label} accessibilityState={{ busy: state === 'reading' }} onPress={onClick} style={[estilos.base, style]}>
      {(apertada) => (
        <>
          <Relevo sombra="dial" raio={P.tamanho / 2} style={StyleSheet.absoluteFill} />
          <Anel destino={state === 'done' ? 'cheio' : state === 'reading' ? 'espera' : 'repouso'} size={P.anel.tamanho} raio={P.anel.raio} grosso={P.anel.grosso} />
          <Miolo apertada={apertada} pronto={state === 'done'}>
            <Animated.View style={[StyleSheet.absoluteFill, estilos.icone, icone]}>
              <Icon name={icon} size={P.icone} />
            </Animated.View>
            <Animated.View style={[StyleSheet.absoluteFill, estilos.icone, certo]}>
              <Icon name="check" size={P.icone} color="primary" />
            </Animated.View>
          </Miolo>
        </>
      )}
    </Toque>
  );
}

function Miolo({ apertada, pronto, children }: { apertada: SharedValue<number>; pronto: boolean; children: ReactNode }) {
  const { quieto } = useTema();
  const cresce = useSharedValue(pronto ? 1 : 0);
  useEffect(() => {
    cresce.set(anima(pronto ? 1 : 0, P.cresce, quieto));
  }, [cresce, pronto, quieto]);
  const style = useAnimatedStyle(() => {
    const cheio = 1 + (P.pronto - 1) * cresce.get();
    return { transform: [{ scale: cheio + (P.apertado - cheio) * apertada.get() }] };
  });
  return (
    <Animated.View style={style}>
      <Relevo sombra="dialKnob" outra="raisedSm" quanto={apertada} raio={P.miolo / 2} style={estilos.miolo}>
        <View style={StyleSheet.absoluteFill}>{children}</View>
      </Relevo>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  base: { width: P.tamanho, height: P.tamanho, alignItems: 'center', justifyContent: 'center' },
  miolo: { width: P.miolo, height: P.miolo },
  icone: { alignItems: 'center', justifyContent: 'center' },
  numero: { fontVariant: ['tabular-nums'], textAlign: 'center' },
  legenda: { maxWidth: LARGURA_DO_MIOLO, textAlign: 'center' },
});
