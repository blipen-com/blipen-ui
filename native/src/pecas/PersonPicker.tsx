import { use, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View, type ImageSourcePropType, type ScrollViewInstance, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { Relevo } from '../interno/Relevo';
import { Sulco, useLugares } from '../interno/Sulco';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useValor } from '../interno/useValor';
import { ViagemContexto } from '../interno/viagem';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

const P = pecas.PersonPicker;
const RAIO = P.moeda / 2;

export type PersonPickerPerson = {
  id: string;
  /** O nome inteiro: dele saem as iniciais, e é o que o leitor de tela diz. */
  name: string;
  /** O que se lê embaixo do rosto. Sem ele, o primeiro nome. */
  shortName?: string;
  /** O endereço da foto, ou um `require`. */
  src?: string | ImageSourcePropType;
  seed?: string;
};
export type PersonPickerProps = {
  people: readonly PersonPickerPerson[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Mostra "Outra" no fim da fila. O que ela abre é do app. */
  onOther?: () => void;
  otherLabel?: string;
  /** O nome do grupo para o leitor de tela. Sem ele, "Para quem". */
  label?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Escolha de uma pessoa entre as mais usadas, com o rosto e o primeiro nome. A fila rola de lado quando são muitas. */
export function PersonPicker({ people, value, defaultValue, onChange, onOther, otherLabel, label, disabled = false, style }: PersonPickerProps) {
  const { t } = useTextos();
  const { quieto } = useTema();
  const { fontScale } = useWindowDimensions();
  const viagem = use(ViagemContexto);
  const [qual, muda] = useValor<string | undefined>(value, defaultValue, onChange as (id: string | undefined) => void);
  const { lugares, mede } = useLugares();
  // Com letra maior, cada um fica mais largo, e a fila rola antes.
  const largura = P.largura * Math.max(1, fontScale);
  const daEscolhida = qual === undefined || !people.some((p) => p.id === qual) ? undefined : lugares[qual];
  const alvo = daEscolhida && { x: daEscolhida.x + (daEscolhida.width - P.moeda) / 2, y: daEscolhida.y, width: P.moeda, height: P.moeda };

  // Quem foi escolhido aparece inteiro.
  const rolagem = useRef<ScrollViewInstance>(null);
  const andou = useRef(0);
  const [visivel, setVisivel] = useState(0);
  const abriu = useRef(false);
  const inicio = daEscolhida?.x;
  const fim = daEscolhida && daEscolhida.x + daEscolhida.width;
  useEffect(() => {
    if (inicio === undefined || fim === undefined || !visivel) return;
    // O lugar de cada um conta a partir da folga da fila.
    const [de, ate] = [inicio + P.folga - P.mostra, fim + P.folga + P.mostra - visivel];
    const x = de < andou.current ? Math.max(0, de) : ate > andou.current ? ate : null;
    if (x !== null) rolagem.current?.scrollTo({ x, animated: abriu.current && !quieto });
    abriu.current = true;
  }, [fim, inicio, quieto, visivel]);

  return (
    <ScrollView
      ref={rolagem}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      onLayout={(e) => setVisivel(e.nativeEvent.layout.width)}
      onScroll={(e) => (andou.current = e.nativeEvent.contentOffset.x)}
      scrollEventThrottle={16}
      style={[estilos.fila, style]}
      contentContainerStyle={estilos.dentro}
    >
      <View accessibilityRole="radiogroup" accessibilityLabel={label ?? t('aui.person.label')} style={[estilos.lista, { flexGrow: people.length }]}>
        <Sulco alvo={alvo} raio={RAIO} sombra="inset" />
        {people.map((p) => {
          const sim = p.id === qual;
          return (
            <Toque
              key={p.id}
              // O fio do SendFlight chega embaixo do nome.
              ref={sim ? viagem?.para : undefined}
              collapsable={false}
              aperta={P.aperta}
              raio={P.raio}
              afasta={pecas.foco.grosso}
              accessibilityRole="radio"
              accessibilityLabel={p.name}
              accessibilityState={{ checked: sim, disabled }}
              disabled={disabled}
              onPress={() => muda(p.id)}
              onLayout={mede(p.id)}
              style={[estilos.pessoa, { width: largura }, disabled && { opacity: P.desligado }]}
            >
              {(apertada) => (
                <>
                  <Moeda apertada={apertada} sim={sim}>
                    <Avatar name={p.name} src={p.src} seed={p.seed} size={P.rosto} />
                  </Moeda>
                  <Texto medidas={{ ...P.nome, fontWeight: sim ? P.forte : P.nome.fontWeight }} cor={sim ? 'accent' : 'muted'} numberOfLines={1} style={estilos.nome}>
                    {p.shortName ?? p.name.trim().split(/\s+/)[0]}
                  </Texto>
                </>
              )}
            </Toque>
          );
        })}
      </View>
      {onOther ? (
        <Toque aperta={P.aperta} raio={P.raio} afasta={pecas.foco.grosso} accessibilityLabel={otherLabel ?? t('aui.person.otherLabel')} accessibilityState={{ disabled }} disabled={disabled} onPress={onOther} style={[estilos.pessoa, { width: largura }, disabled && { opacity: P.desligado }]}>
          {(apertada) => (
            <>
              <Moeda apertada={apertada}>
                <Icon name="plus" size={P.icone} color="muted" />
              </Moeda>
              <Texto medidas={P.nome} cor="muted" numberOfLines={1} style={estilos.nome}>
                {otherLabel ?? t('aui.person.other')}
              </Texto>
            </>
          )}
        </Toque>
      ) : null}
    </ScrollView>
  );
}

/** A moeda em volta do rosto. A escolhida não tem relevo: quem a mostra é o sulco, por baixo. */
function Moeda({ apertada, sim = false, children }: { apertada: SharedValue<number>; sim?: boolean; children: React.ReactNode }) {
  const { quieto } = useTema();
  // Só o valor vai para o estilo animado: o resto da viagem são referências, que não podem ir.
  const pulso = use(ViagemContexto)?.pulso;
  const solta = useAnda(sim ? 0 : 1, P.aperta, quieto);
  const relevo = useAnimatedStyle(() => ({ opacity: solta.get() }));
  const pulsa = useAnimatedStyle(() => ({ transform: [{ scale: sim && pulso ? pulso.get() : 1 }] }));
  return (
    // Quem diz o nome é o botão. Sem isto, o Android pararia também no rosto.
    <Animated.View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[estilos.moeda, pulsa]}>
      <Animated.View style={[StyleSheet.absoluteFill, relevo]}>
        <Relevo sombra="raisedSm" outra="insetSm" quanto={apertada} raio={RAIO} style={StyleSheet.absoluteFill} />
      </Animated.View>
      {children}
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  // A folga em volta é para as sombras, que a rolagem cortaria.
  fila: { margin: -P.folga, flexGrow: 0 },
  dentro: { flexGrow: 1, padding: P.folga, gap: P.vao },
  lista: { flexDirection: 'row', gap: P.vao },
  pessoa: { flexGrow: 1, flexShrink: 0, alignItems: 'center', gap: P.entre, paddingBottom: P.baixo },
  moeda: { width: P.moeda, height: P.moeda, alignItems: 'center', justifyContent: 'center' },
  nome: { maxWidth: '100%', textAlign: 'center' },
});
