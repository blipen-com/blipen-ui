import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { StyleSheet, View, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useFuncoes } from '../base/funcoes';
import { animaDepois } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { Relevo } from '../interno/Relevo';
import { Texto } from '../interno/Texto';
import { useAnuncia } from '../interno/useAnuncia';
import { Button } from './Button';

const P = pecas.Receipt;
const F = P.papel;
const TOM = { done: 'success', pending: 'warning', failed: 'danger' } as const;
/** Um pouco do papel sobe com os dentes, para não aparecer um fio entre os dois. */
const EMENDA = 1;
/** Os dentes de baixo, em uma caixa de `quantos` por `dente`. */
const DENTES = `M0 0H${F.quantos}V${EMENDA}${Array.from({ length: F.quantos }, (_, i) => `L${F.quantos - 1 - i} ${EMENDA + (i % 2 ? 0 : F.dente)}`).join('')}Z`;

export type ReceiptRow = { id?: string | number; label: string; value: string };
export type ReceiptProps = {
  status?: 'done' | 'pending' | 'failed';
  /** Como ficou: "Assinado". Sem ele, "Enviado", "Em análise" ou "Não enviado". */
  statusLabel?: string;
  /** O que se lê grande: o valor, ou o nome do que foi feito. */
  title: string;
  detail?: string;
  rows?: readonly ReceiptRow[];
  /** O botão de copiar. Precisa de `funcoes.copiar` na `BlipenUI`. */
  copyable?: boolean;
  /** Tenta de novo o que não deu certo. A peça espera a promessa. */
  onRetry?: () => unknown;
  /** Outros botões, ao lado do de copiar. */
  actions?: ReactNode;
  /** O alto do papel. Serve para levar o foco do leitor de tela até ele quando a tela troca. */
  ref?: Ref<ViewInstance>;
  style?: StyleProp<ViewStyle>;
};

/** O comprovante, em um papel que sai da fenda. O que não deu certo se tenta de novo ali mesmo. */
export function Receipt({ status = 'done', statusLabel, title, detail, rows = [], copyable = true, onRetry, actions, ref, style }: ReceiptProps) {
  const { t } = useTextos();
  const { copiar } = useFuncoes();
  const diz = statusLabel ?? t(`aui.receipt.${status}`);
  const resumo = `${diz}: ${title}`;
  const [copiou, setCopiou] = useState<boolean | null>(null);
  const [tenta, setTenta] = useState(false);
  const [dito, setDito] = useState<string | null>(null);
  const [antes, setAntes] = useState(status);
  if (antes !== status) {
    setAntes(status);
    setCopiou(null);
    setDito(resumo);
  }
  useAnuncia(dito);
  const vivo = useRef(true);
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    vivo.current = true;
    return () => {
      vivo.current = false;
      clearTimeout(relogio.current);
    };
  }, []);
  const copia = async () => {
    let foi = true;
    try {
      await copiar?.([resumo, detail, ...rows.map((r) => `${r.label}: ${r.value}`)].filter(Boolean).join('\n'));
    } catch {
      foi = false;
    }
    if (!vivo.current) return;
    setCopiou(foi);
    setDito(t(foi ? 'aui.copied' : 'aui.receipt.copyFailed'));
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => {
      setCopiou(null);
      setDito(null);
    }, P.copiou);
  };
  const denovo = async () => {
    if (tenta) return;
    setTenta(true);
    setDito(null);
    try {
      await onRetry?.();
    } catch {
      if (vivo.current) setDito(resumo);
    } finally {
      if (vivo.current) setTenta(false);
    }
  };
  const falhou = status === 'failed';
  const comCopia = !falhou && copyable && !!copiar;
  const comNovo = falhou && !!onRetry;
  return (
    <View style={[estilos.base, style]}>
      <View>
        <Relevo sombra="inset" raio={P.fenda.raio} style={estilos.fenda} />
        <View style={estilos.sai}>
          <Papel key={status}>
            <View ref={ref} accessible accessibilityRole="summary" accessibilityLabel={[t('aui.receipt.label'), resumo, detail].filter(Boolean).join('. ')} style={estilos.alto}>
              <Texto medidas={P.alto.estado} cor={TOM[status]} style={estilos.noMeio}>
                {diz}
              </Texto>
              <Texto medidas={P.alto.titulo} style={[estilos.noMeio, estilos.algarismos]}>
                {title}
              </Texto>
              {detail ? (
                <Texto medidas={P.alto.detalhe} cor="muted" style={estilos.noMeio}>
                  {detail}
                </Texto>
              ) : null}
            </View>
            {rows.length > 0 ? (
              <View>
                {rows.map((r, i) => (
                  <Dado key={r.id ?? r.label} {...r} ultimo={i === rows.length - 1} />
                ))}
              </View>
            ) : null}
          </Papel>
        </View>
      </View>
      {comCopia || comNovo || actions ? (
        <View style={estilos.pe}>
          {comNovo ? (
            <Button size="sm" variant="secondary" icon="refresh" loading={tenta} onClick={() => void denovo()}>
              {t('aui.action.retry')}
            </Button>
          ) : null}
          {comCopia ? (
            <Button size="sm" variant="secondary" icon={copiou ? 'check' : 'copy'} onClick={() => void copia()}>
              {copiou === null ? t('aui.receipt.copy') : t(copiou ? 'aui.copied' : 'aui.receipt.copyFailed')}
            </Button>
          ) : null}
          {actions}
        </View>
      ) : null}
    </View>
  );
}

/** O papel desce da fenda uma vez, quando aparece. A altura dele já está guardada: nada embaixo se move. */
function Papel({ children }: { children: ReactNode }) {
  const { cor, quieto } = useTema();
  const [mexe] = useState(!quieto);
  const altura = useSharedValue(0);
  const saiu = useSharedValue(mexe ? 0 : 1);
  const comecou = useRef(false);
  const desce = useAnimatedStyle(() => ({ opacity: mexe && !altura.get() ? 0 : 1, transform: [{ translateY: P.sai.de * altura.get() * (1 - saiu.get()) }] }));
  return (
    <Animated.View
      onLayout={(e) => {
        altura.set(e.nativeEvent.layout.height);
        if (comecou.current || !mexe) return;
        comecou.current = true;
        animaDepois(saiu, 1, P.sai, false);
      }}
      style={desce}
    >
      <Relevo sombra={F.sombra} fundo="overlay" raio={0} style={estilos.folha} />
      <Svg pointerEvents="none" accessible={false} width="100%" height={F.dente + EMENDA} viewBox={`0 0 ${F.quantos} ${F.dente + EMENDA}`} preserveAspectRatio="none" style={estilos.dentes}>
        <Path d={DENTES} fill={cor.overlay} />
      </Svg>
      <View style={estilos.papel}>{children}</View>
    </Animated.View>
  );
}

function Dado({ label, value, ultimo }: ReceiptRow & { ultimo: boolean }) {
  const { cor } = useTema();
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={[estilos.dado, !ultimo && { borderBottomWidth: tokens.medida.borderWidth, borderBottomColor: cor.border }]}>
      <Texto medidas={P.dado} cor="muted" style={estilos.cabe}>
        {label}
      </Texto>
      <Texto medidas={{ ...P.dado, fontWeight: P.dado.forte }} style={[estilos.cabe, estilos.algarismos]}>
        {value}
      </Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { gap: P.vao, minWidth: 0 },
  fenda: { position: 'absolute', top: 0, left: 0, right: 0, height: P.fenda.altura },
  // A folga dos lados e de baixo deixa a sombra do papel passar. O alto corta: é por onde ele sai.
  sai: { marginTop: P.fenda.cima, marginHorizontal: -P.sai.fora, paddingHorizontal: P.sai.lados, paddingBottom: P.sai.baixo, overflow: 'hidden' },
  folha: { position: 'absolute', top: 0, left: 0, right: 0, bottom: F.dente },
  dentes: { position: 'absolute', bottom: 0, left: 0, right: 0 },
  papel: { paddingTop: F.cima, paddingEnd: F.fim, paddingBottom: F.baixo, paddingStart: F.inicio, gap: F.vao },
  alto: { alignItems: 'center', gap: P.alto.vao },
  noMeio: { textAlign: 'center' },
  algarismos: { fontVariant: ['tabular-nums'] },
  dado: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignContent: 'center', justifyContent: 'space-between', columnGap: P.dado.vao, rowGap: P.dado.linha, minHeight: P.dado.altura },
  cabe: { maxWidth: '100%' },
  pe: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: P.pe.vao },
});
