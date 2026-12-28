import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { duracao, emMinutos, emOrdem, escreveHora } from '../interno/contasDoDia';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { Surge } from '../interno/Surge';
import { cresceAte, Texto, tetoDaLetra } from '../interno/Texto';
import { useAnuncia } from '../interno/useAnuncia';

const P = pecas.DayStrip;
/** A largura média de um algarismo da Inter, com o ":" junto, em relação ao tamanho dele. */
const ALGARISMO = 0.58;

export type DayStripItem = {
  id?: string | number;
  /** A hora, como "07:30", em 24 horas. */
  time: string;
  /** O nome, em uma ou duas palavras. */
  label: string;
  icon?: Desenhavel;
  /** A hora de antes, se ela mudou. */
  was?: string;
};
export type DayStripProps = {
  /** Em qualquer ordem. De um a quatro; se forem mais, aparecem o que acabou de passar e os três seguintes. */
  items?: readonly DayStripItem[];
  /** A hora de agora, como "06:10" ou uma data. Sem ela, o relógio do aparelho. */
  now?: string | Date;
  /** O nome da lista para o leitor de tela. */
  label?: string;
  /** O que se lê quando não há mais nada. Sem ele, "Nada mais por hoje". */
  doneText?: string;
  loading?: boolean;
  /** Escreve a hora. Sem ela, o formato do idioma em uso. */
  format?: (time: string) => string;
  style?: StyleProp<ViewStyle>;
};

/** O relógio do aparelho, em minutos. Parado quando o app dá a hora. */
function useRelogio(parado: boolean): number {
  const [agora, setAgora] = useState(() => emMinutos(new Date())!);
  useEffect(() => {
    if (parado) return;
    const olha = () => setAgora(emMinutos(new Date())!);
    const id = setInterval(olha, P.olha);
    return () => clearInterval(id);
  }, [parado]);
  return agora;
}

/** De um a quatro compromissos do dia, lado a lado, com uma linha que diz quanto falta para o próximo. */
export function DayStrip({ items = [], now, label, doneText, loading = false, format, style }: DayStripProps) {
  const { locale, t } = useTextos();
  const { width } = useWindowDimensions();
  const [largura, setLargura] = useState(width);
  const relogio = useRelogio(now !== undefined);
  const agora = now === undefined ? relogio : emMinutos(now);
  const lista = loading ? [] : emOrdem(items, agora);

  const partes = (hora: string) => {
    const min = emMinutos(hora);
    return min === null || format ? { relogio: min === null ? hora : format!(hora) } : escreveHora(min, locale);
  };
  const escreve = (hora: string) => Object.values(partes(hora)).filter(Boolean).join(' ');

  const mudou = lista.find((x) => x.was != null && !x.passou);
  const prox = lista.find((x) => x.proximo);
  const troca = mudou && { name: mudou.label, was: `${escreve(mudou.was!)} ${t('aui.ask.becomes')}`, time: escreve(mudou.time) };
  useAnuncia(loading ? t('aui.loading') : troca ? t('aui.day.changed', troca) : null);

  const colunas = loading ? Math.min(P.cabem, items.length || 3) : lista.length;
  const daColuna = largura / Math.max(1, colunas);
  const forte = (texto: string) => (
    <Texto medidas={{ ...P.pe, fontWeight: P.pe.forte }}>{texto}</Texto>
  );
  return (
    <View style={style} accessibilityState={{ busy: loading }} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      {loading ? (
        <View style={estilos.colunas} accessible accessibilityLabel={t('aui.loading')}>
          {Array.from({ length: colunas }, (_, i) => <Vazia key={i} primeira={i === 0} />)}
        </View>
      ) : lista.length > 0 ? (
        <View style={estilos.colunas} accessibilityRole="list" accessibilityLabel={label}>
          {lista.map((x, i) => (
            <Coluna key={x.id ?? i} primeira={i === 0} nome={[escreve(x.time), x.label, x.passou && t('aui.day.past')].filter(Boolean).join(', ')}>
              <View style={estilos.icone}>
                <Desenho nome={x.icon} size={P.icone.tamanho} color={x.proximo ? 'accent' : 'muted'} />
              </View>
              <Hora {...partes(x.time)} largura={daColuna} passou={x.passou} />
              <Nome largura={daColuna}>{x.label}</Nome>
            </Coluna>
          ))}
        </View>
      ) : null}
      <Texto medidas={P.pe} cor="muted" accessibilityLabel={!loading && troca ? t('aui.day.changed', troca) : undefined} style={estilos.pe}>
        {loading
          ? ' '
          : mudou && troca
            ? frase(t('aui.day.changed'), { name: forte(troca.name), was: <Texto medidas={P.pe} cor="muted" style={estilos.riscado}>{escreve(mudou.was!)}</Texto>, time: forte(troca.time) })
            : prox
              ? frase(t('aui.day.in'), { name: forte(prox.label), time: duracao(prox.min! - agora!, locale) })
              : agora !== null || !items.length
                ? (doneText ?? t('aui.day.done'))
                : ' '}
      </Texto>
    </View>
  );
}

/** A frase inteira de uma chave, com partes em destaque no lugar de {nome}: cada idioma põe as partes na sua ordem. */
const frase = (texto: string, partes: Record<string, ReactNode>) => texto.split(/\{(\w+)\}/).map((p, i) => <Fragment key={i}>{i % 2 ? partes[p] : p}</Fragment>);

function Coluna({ primeira, nome, children }: { primeira: boolean; nome?: string; children: ReactNode }) {
  const { cor } = useTema();
  return (
    <View accessible={nome !== undefined} accessibilityRole={nome === undefined ? undefined : 'text'} accessibilityLabel={nome} style={[estilos.coluna, !primeira && { borderStartWidth: tokens.medida.borderWidth, borderStartColor: cor.border }]}>
      {children}
    </View>
  );
}

/** A hora. Quando muda, a nova sobe no lugar da antiga. "AM" e "PM" ficam pequenos, ao lado do número ou embaixo dele. */
function Hora({ relogio, turno, largura, passou }: { relogio: string; turno?: string; largura: number; passou: boolean }) {
  const escrita = `${relogio}${turno ?? ''}`;
  const [vista, setVista] = useState({ escrita, vez: 0 });
  if (vista.escrita !== escrita) setVista({ escrita, vez: vista.vez + 1 });
  const { minimo, maximo, parte, linha, espaco } = P.hora;
  const fontSize = Math.min(maximo, Math.max(minimo, largura * parte));
  const lineHeight = fontSize * linha;
  const cresce = Math.max(1, cresceAte(largura - 2 * P.coluna.lados, fontSize, relogio.length * ALGARISMO));
  const cor = passou ? 'muted' : 'ink';
  return (
    <Surge key={vista.vez} mexe={vista.vez > 0} movimento={P.muda} de={P.muda.de * lineHeight} style={estilos.hora}>
      <Texto medidas={{ fontSize, lineHeight, fontWeight: passou ? P.hora.pesoDoQuePassou : P.hora.fontWeight, letterSpacing: fontSize * espaco }} cor={cor} maxFontSizeMultiplier={cresce} style={estilos.algarismos}>
        {relogio}
      </Texto>
      {turno ? (
        <Texto medidas={{ ...P.hora.turno, lineHeight: P.hora.turno.fontSize * linha, letterSpacing: 0 }} cor={cor} maxFontSizeMultiplier={cresce}>
          {turno}
        </Texto>
      ) : null}
    </Surge>
  );
}

function Nome({ largura, children }: { largura: number; children: string }) {
  const { fontScale } = useWindowDimensions();
  return (
    <Texto medidas={P.nome} cor="muted" maxFontSizeMultiplier={tetoDaLetra(children, largura - 2 * P.coluna.lados, P.nome, fontScale)} style={estilos.noMeio}>
      {children}
    </Texto>
  );
}

function Vazia({ primeira }: { primeira: boolean }) {
  const { cor } = useTema();
  return (
    <Coluna primeira={primeira}>
      {P.vazia.map((v, i) => (
        <View key={i} style={{ width: v.largura, maxWidth: '100%', height: v.altura, marginVertical: v.margem, marginBottom: 'baixo' in v ? v.baixo : v.margem, borderRadius: v.raio, backgroundColor: cor.subtle }} />
      ))}
    </Coluna>
  );
}

const estilos = StyleSheet.create({
  colunas: { flexDirection: 'row' },
  coluna: { flex: 1, alignItems: 'center', gap: P.coluna.vao, paddingVertical: P.coluna.cima, paddingHorizontal: P.coluna.lados },
  icone: { minHeight: P.icone.tamanho, marginBottom: P.icone.baixo },
  hora: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'center', columnGap: P.hora.vao },
  algarismos: { fontVariant: ['tabular-nums'] },
  noMeio: { textAlign: 'center' },
  pe: { marginTop: P.pe.cima, minHeight: P.pe.altura, textAlign: 'center', fontVariant: ['tabular-nums'] },
  riscado: { textDecorationLine: 'line-through' },
});
