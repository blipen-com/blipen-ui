import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { pecas } from '../base/pecas';
import { useCorAnimada } from '../base/tema';
import type { NomeDaCor } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { emMinutos, escreveHora } from '../interno/contasDoDia';
import { Relevo } from '../interno/Relevo';
import { cresceAte, Texto } from '../interno/Texto';

const P = pecas.DayList;
/** A largura média de um algarismo da Inter, com o ":" junto, em relação ao tamanho dele. */
const ALGARISMO = 0.58;
const TOM = { good: 'success', bad: 'danger' } as const satisfies Record<string, NomeDaCor>;

/** Quanto a coluna da hora cresce com a letra, no máximo: depois disso o nome ficaria sem lugar. */
const COLUNA_ATE = 1.6;
const useColuna = () => P.hora * Math.min(COLUNA_ATE, Math.max(1, useWindowDimensions().fontScale));

export type DayListItem = {
  id?: string | number;
  /** A hora, como "09:05", em 24 horas. */
  time: string;
  title: string;
  detail?: string;
  /** No fim da linha: um valor ou como terminou. */
  value?: string;
  /** Verde ou vermelho no ponto e no valor. */
  tone?: 'good' | 'bad';
};
export type DayListProps = {
  /** Na ordem em que aparecem. Dia sem nada não é mostrado. */
  days: readonly { id?: string | number; /** "Hoje", "Ontem", "12 de dezembro" */ label: string; items: readonly DayListItem[] }[];
  /** O nome da lista para o leitor de tela. */
  label?: string;
  /** O que se lê quando não há nada em dia nenhum. */
  emptyText?: string;
  /** Escreve a hora. Sem ela, o formato do idioma em uso. */
  format?: (time: string) => string;
  style?: StyleProp<ViewStyle>;
};

/** Os acontecimentos de cada dia, com a hora ao lado de um ponto no sulco. */
export function DayList({ days, label, emptyText, format, style }: DayListProps) {
  const { t } = useTextos();
  const coluna = useColuna();
  const cheios = days.filter((d) => d.items.length > 0);
  return (
    <View accessibilityLabel={label} style={[estilos.lista, style]}>
      {cheios.length ? (
        cheios.map((d) => (
          <View key={d.id ?? d.label}>
            <Texto medidas={P.titulo} accessibilityRole="header">
              {d.label}
            </Texto>
            <View accessibilityRole="list" style={estilos.dia}>
              <Relevo sombra="insetSm" raio={P.sulco.largura / 2} style={[estilos.sulco, { start: coluna + P.item.vao + (P.ponto - P.sulco.largura) / 2 }]} />
              {d.items.map((x, i) => (
                <Linha key={x.id ?? i} x={x} format={format} />
              ))}
            </View>
          </View>
        ))
      ) : (
        <Texto medidas={P.vazio} cor="muted">
          {emptyText ?? t('aui.nothingHere')}
        </Texto>
      )}
    </View>
  );
}

function Linha({ x, format }: { x: DayListItem; format?: (time: string) => string }) {
  const { locale } = useTextos();
  const { fontScale } = useWindowDimensions();
  const min = emMinutos(x.time);
  const { relogio, turno } = min === null || format ? { relogio: format && min !== null ? format(x.time) : x.time, turno: undefined } : escreveHora(min, locale);
  const tom = x.tone && TOM[x.tone];
  const miolo = useCorAnimada(tom ?? 'muted', 'backgroundColor');
  // A letra cresce até onde a hora cabe em uma linha da coluna.
  const coluna = useColuna();
  const cresce = Math.max(1, cresceAte(coluna, P.relogio.fontSize, relogio.length * ALGARISMO));
  // Com a letra grande, o valor vai para baixo do nome.
  const grande = fontScale > 1.3;
  const valor =
    x.value === undefined ? null : (
      <Texto medidas={P.valor} cor={tom ?? 'ink'} style={estilos.algarismos}>
        {x.value}
      </Texto>
    );
  return (
    <View accessible accessibilityLabel={[[relogio, turno].filter(Boolean).join(' '), x.title, x.detail, x.value].filter(Boolean).join(', ')} style={estilos.linha}>
      <View style={{ width: coluna }}>
        <Texto medidas={P.relogio} cor="muted" maxFontSizeMultiplier={cresce} style={estilos.algarismos}>
          {relogio}
        </Texto>
        {turno ? (
          <Texto medidas={P.turno} cor="muted" maxFontSizeMultiplier={cresce}>
            {turno}
          </Texto>
        ) : null}
      </View>
      <Relevo sombra="knob" raio={P.ponto / 2} style={estilos.ponto}>
        <Animated.View style={[estilos.miolo, miolo]} />
      </Relevo>
      <View style={estilos.texto}>
        <Texto medidas={P.nome}>{x.title}</Texto>
        {x.detail ? (
          <Texto medidas={P.detalhe} cor="muted">
            {x.detail}
          </Texto>
        ) : null}
        {grande ? valor : null}
      </View>
      {grande ? null : valor}
    </View>
  );
}

const estilos = StyleSheet.create({
  lista: { gap: P.vao },
  dia: { marginTop: P.longe },
  sulco: { position: 'absolute', top: P.sulco.sobra, bottom: P.sulco.sobra, width: P.sulco.largura },
  linha: { flexDirection: 'row', alignItems: 'center', gap: P.item.vao, minHeight: P.item.altura },
  algarismos: { fontVariant: ['tabular-nums'] },
  ponto: { width: P.ponto, height: P.ponto },
  miolo: { position: 'absolute', top: P.miolo, right: P.miolo, bottom: P.miolo, left: P.miolo, borderRadius: P.ponto / 2 },
  texto: { flex: 1, minWidth: 0, gap: P.item.entre, paddingVertical: P.item.cima },
});
