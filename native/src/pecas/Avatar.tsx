import { useEffect, useState } from 'react';
import { Image, StyleSheet, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withDelay, withRepeat } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { Texto } from '../interno/Texto';
import { Icon } from './Icon';

const P = pecas.Avatar;
export type AvatarSize = 20 | 24 | 32 | 40;
const CORES = { online: 'green', away: 'amber', busy: 'red' } as const satisfies Record<string, NomeDaCor>;

export type AvatarProps = {
  /** O nome. As iniciais saem dele, e é o que o leitor de tela diz. */
  name?: string;
  /** O endereço da foto, ou um `require`. Enquanto ela carrega, ou se falhar, ficam as iniciais. */
  src?: string | ImageSourcePropType;
  size?: AvatarSize;
  /** Padrão: pessoa em círculo, agente em quadrado. */
  shape?: 'circle' | 'square';
  status?: 'online' | 'away' | 'busy';
  /** `agent`: um desenho de quadradinhos no lugar das iniciais, sempre o mesmo para o mesmo `seed`. */
  kind?: 'person' | 'agent';
  seed?: string;
  /** A cor do desenho do agente. */
  color?: string;
  /** O agente está trabalhando: os quadradinhos piscam. */
  working?: boolean;
  /** O nome para o leitor de tela, no lugar de `name`. */
  'aria-label'?: string;
  style?: StyleProp<ViewStyle>;
};

/** A conta ou a pessoa: a foto, ou as iniciais do nome. Lisa, porque não é um botão. */
export function Avatar({ name, src, size = 32, shape, status, kind = 'person', seed, color, working = false, 'aria-label': rotulo, style }: AvatarProps) {
  const { cor, tema } = useTema();
  const { t } = useTextos();
  const [falhou, setFalhou] = useState<AvatarProps['src']>();
  const [chegou, setChegou] = useState<AvatarProps['src']>();
  const M = P.tamanhos[size];
  const agente = kind === 'agent';
  const quadrado = (shape ?? (agente ? 'square' : 'circle')) === 'square';
  const raio = quadrado ? size * P.quadrado : size / 2;
  const quem = name?.trim();
  const diz = rotulo ?? (quem ? (status ? `${quem}, ${t(`aui.avatar.${status}`)}` : quem) : undefined);
  const letras = iniciais(name ?? '');
  const foto = src && falhou !== src ? src : undefined;
  const pronta = foto !== undefined && chegou === foto;
  const fora = quadrado ? -P.foraDoQuadrado : 0;
  return (
    <View
      style={[{ width: size, height: size }, style]}
      accessible={diz !== undefined}
      accessibilityRole={diz === undefined ? undefined : 'image'}
      accessibilityLabel={diz}
      accessibilityElementsHidden={diz === undefined}
      importantForAccessibility={diz === undefined ? 'no-hide-descendants' : 'yes'}
    >
      <View style={[StyleSheet.absoluteFill, estilos.rosto, { borderRadius: raio }]}>
        {agente ? (
          <Desenho casas={padrao((seed ?? name ?? '').trim() || 'agent')} lado={M.quadrado} vao={M.vao} cor={color ?? P.marca[tema]} pulsa={working} />
        ) : pronta ? null : letras ? (
          <Texto medidas={{ fontSize: M.fontSize, lineHeight: size, fontWeight: P.fontWeight, letterSpacing: 0 }} allowFontScaling={false}>
            {letras}
          </Texto>
        ) : (
          <Icon name="sem-nome" size={size * P.semNome} />
        )}
        {foto ? <Foto src={foto} pronta={pronta} aoChegar={() => setChegou(foto)} aoFalhar={() => setFalhou(foto)} /> : null}
        {agente || pronta ? <View style={[StyleSheet.absoluteFill, { borderRadius: raio, borderWidth: P.borda.grosso, borderColor: P.borda[tema] }]} /> : null}
      </View>
      {status ? (
        <View
          style={{
            position: 'absolute', end: fora - P.anel, bottom: fora - P.anel, width: M.ponto + 2 * P.anel, height: M.ponto + 2 * P.anel,
            borderRadius: M.ponto, borderWidth: P.anel, borderColor: cor.page, backgroundColor: cor[CORES[status]],
          }}
        />
      ) : null}
    </View>
  );
}

function Foto({ src, pronta, aoChegar, aoFalhar }: { src: string | ImageSourcePropType; pronta: boolean; aoChegar: () => void; aoFalhar: () => void }) {
  const { quieto } = useTema();
  const forca = useSharedValue(0);
  useEffect(() => {
    forca.set(anima(pronta ? 1 : 0, P.foto, quieto));
  }, [forca, pronta, quieto]);
  const aparece = useAnimatedStyle(() => ({ opacity: forca.get() }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, aparece]}>
      <Image source={typeof src === 'string' ? { uri: src } : src} resizeMode="cover" onLoad={aoChegar} onError={aoFalhar} style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

const EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;
const LETRA = /[\p{L}\p{N}]/u;
/** "III", "Jr." e semelhantes fecham o nome, mas não viram inicial. */
const SUFIXO = /^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;
type Separador = { segment: (texto: string) => Iterable<{ segment: string }> };
const Separa = (Intl as unknown as { Segmenter?: new (idioma?: string, opcoes?: { granularity: string }) => Separador }).Segmenter;
const separador = Separa ? new Separa(undefined, { granularity: 'grapheme' }) : null;
const sinais = (texto: string): string[] => (separador ? Array.from(separador.segment(texto), (s) => s.segment) : Array.from(texto));

/** As iniciais: a primeira letra da primeira e da última palavra. Um emoji no começo vale sozinho. */
export function iniciais(nome: string): string {
  const palavras = nome.trim().split(/\s+/).filter(Boolean);
  const frente = palavras[0] ? sinais(palavras[0])[0] : undefined;
  if (frente && EMOJI.test(frente) && !LETRA.test(frente)) return frente;
  const letras = palavras
    .filter((p, i) => !(i > 0 && i === palavras.length - 1 && SUFIXO.test(p)))
    .map((p) => sinais(p).find((s) => LETRA.test(s)))
    .filter((s) => s !== undefined);
  const [primeira = frente ?? ''] = letras;
  return (letras.length > 1 ? primeira + letras.at(-1) : primeira).toLocaleUpperCase();
}

/** O desenho de um agente: 3 por 3, igual dos dois lados, tirado do nome dele. Nunca com menos de cinco acesos. */
export function padrao(id: string): number[] {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let k = 0; k < 64; k++) {
    const bits = (h >> k % 26) & 63;
    const casas = [0, 1, 2].flatMap((linha) => {
      const a = (bits >> (linha * 2)) & 1;
      return [a, (bits >> (linha * 2 + 1)) & 1, a];
    });
    if (casas.filter(Boolean).length >= 5) return casas;
    h = (h * 1103515245 + 12345) >>> 0;
  }
  return [1, 0, 1, 0, 1, 0, 1, 0, 1];
}

function Desenho({ casas, lado, vao, cor, pulsa }: { casas: number[]; lado: number; vao: number; cor: string; pulsa: boolean }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: vao, width: 3 * lado + 2 * vao }}>
      {casas.map((acesa, i) => (
        <Casa key={i} acesa={acesa === 1} espera={P.pulso.ondas[i] ?? 0} lado={lado} cor={cor} pulsa={pulsa} />
      ))}
    </View>
  );
}
function Casa({ acesa, espera, lado, cor, pulsa }: { acesa: boolean; espera: number; lado: number; cor: string; pulsa: boolean }) {
  const { quieto } = useTema();
  const forca = useSharedValue(1);
  const anda = pulsa && !quieto;
  useEffect(() => {
    if (!anda) return;
    forca.set(withDelay(espera, withRepeat(anima(P.pulso.ate, { duracao: P.pulso.duracao / 2, curva: [0.42, 0, 0.58, 1] }, false), -1, true)));
    return () => {
      cancelAnimation(forca);
      forca.set(1);
    };
  }, [anda, espera, forca]);
  const style = useAnimatedStyle(() => ({ opacity: acesa ? forca.get() : anda ? P.pulso.apagado * forca.get() : 0 }));
  return <Animated.View style={[{ width: lado, height: lado, borderRadius: lado / 4, backgroundColor: cor }, style]} />;
}

const estilos = StyleSheet.create({ rosto: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' } });
