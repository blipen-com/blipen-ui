import { useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput, useWindowDimensions, View, type StyleProp, type TextInputInstance, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { useAoAlcance } from '../interno/AtrasDoVeu';
import { digitaNoFim, limpaValor, moedaNo } from '../interno/contasDoEnvio';
import { frase } from '../interno/frase';
import { CamadaDoEstado, Gaveta, gavetaDaPeca } from '../interno/Gaveta';
import { Relevo } from '../interno/Relevo';
import { Reta } from '../interno/Reta';
import { Surge } from '../interno/Surge';
import { cresceAte, Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useValor } from '../interno/useValor';
import { FlightPoint } from './SendFlight';

const P = pecas.AmountField;
const N = P.numero;
const A = P.atalhos;
const MAIOR = 10 ** P.digitos - 1;
const MEDIDAS = { ...gavetaDaPeca, raio: P.campo.raio };

export type AmountFieldProps = {
  /** O valor em texto, na menor parte da moeda: "26000" são R$ 260,00. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** O código da moeda: "BRL", "EUR", "JPY". */
  currency: string;
  /** O saldo, na menor parte da moeda. */
  balance: number;
  /** Os atalhos que somam, na menor parte da moeda: `[5000, 10000]`. */
  steps?: readonly number[];
  /** O nome para o leitor de tela. Sem ele, "Valor". */
  label?: string;
  /** Um aviso do app. Acima do saldo, a peça avisa sozinha. */
  error?: string | null;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Um valor em dinheiro, grande, com quanto sobra do saldo e os atalhos que somam. */
export function AmountField({ value, defaultValue = '', onChange, currency, balance, steps, label, error, disabled = false, style }: AmountFieldProps) {
  const { t, formatNumber } = useTextos();
  const { quieto } = useTema();
  const { aoUsar } = useFuncoes();
  const aoAlcance = useAoAlcance();
  const [bruto, muda] = useValor(value, defaultValue, onChange);
  const [foco, setFoco] = useState(false);
  const campo = useRef<TextInputInstance>(null);
  const moeda = moedaNo(currency, formatNumber);
  const v = Number(limpaValor(bruto));
  const resta = balance - v;
  const escrito = moeda.numero(v);
  /** Quantas letras o campo do aparelho tem agora, antes de a tela ser refeita. */
  const noCampo = useRef(escrito.length);
  useEffect(() => {
    noCampo.current = escrito.length;
  }, [escrito]);
  /** O cursor fica no fim, porque os dígitos entram pelos centavos. */
  const vaiAoFim = () => campo.current?.setSelection(noCampo.current, noCampo.current);
  const poe = (n: number) => muda(n > 0 ? String(Math.min(MAIOR, n)) : '');
  const falha = error || (resta < 0 ? t('aui.amount.over', { amount: moeda.inteiro(balance) }) : null);
  const conta = resta < 0 ? 'aui.amount.short' : 'aui.amount.left';
  const quanto = moeda.inteiro(Math.abs(resta));
  const saldo = t('aui.amount.balance', { amount: moeda.inteiro(balance) });
  const marca = useAnda(foco ? 1 : 0, P.marca.abre, quieto);
  const laranja = useCorAnimada('primary', 'backgroundColor');
  const abre = useAnimatedStyle(() => ({ transform: [{ scaleX: marca.get() }] }));
  return (
    <View style={[estilos.base, style]}>
      <Gaveta error={falha} medidas={MEDIDAS}>
        {(invalido) => (
          <View style={estilos.campo}>
            <CamadaDoEstado aparece={invalido}>
              <Relevo sombra="lid" raio={P.campo.raio} style={StyleSheet.absoluteFill} />
            </CamadaDoEstado>
            <Numero v={v} texto={escrito} moeda={moeda} apagado={!v || disabled} />
            <Animated.View pointerEvents="none" style={[estilos.marca, laranja, abre]} />
            {/* O campo de verdade fica por cima, sem aparecer. Quem mostra que ele está em uso é a marca laranja. */}
            <TextInput
              ref={campo}
              accessibilityLabel={label ?? t('aui.amount.label')}
              accessibilityHint={`${t(conta, { amount: quanto })}. ${saldo}`}
              accessibilityState={{ disabled }}
              editable={!disabled && aoAlcance}
              keyboardType="number-pad"
              autoComplete="off"
              autoCorrect={false}
              caretHidden
              selectionColor="transparent"
              underlineColorAndroid="transparent"
              value={escrito}
              onChangeText={(texto) => {
                aoUsar?.();
                noCampo.current = texto.length;
                const d = digitaNoFim(escrito, texto);
                if (d.length <= P.digitos) muda(d);
              }}
              // Só vale escolher tudo, para escrever por cima.
              onSelectionChange={({ nativeEvent: { selection: s } }) => {
                if (s.end < noCampo.current || (s.start !== s.end && s.start > 0)) vaiAoFim();
              }}
              onFocus={() => {
                setFoco(true);
                // O iPhone põe o cursor onde foi o toque logo depois deste aviso.
                requestAnimationFrame(vaiAoFim);
              }}
              onBlur={() => setFoco(false)}
              style={estilos.entrada}
            />
          </View>
        )}
      </Gaveta>
      {/* O leitor de tela ouve a conta no campo. */}
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={estilos.saldo}>
        <Reta valor={balance > 0 ? Math.min(1, v / balance) : v ? 1 : 0} altura={P.saldo.barra} />
        <View style={estilos.conta}>
          <Texto medidas={P.saldo} cor="muted" style={estilos.algarismos}>
            {frase(t(conta), {
              amount: (
                <Texto medidas={{ ...P.saldo, fontWeight: P.saldo.forte }} style={estilos.algarismos}>
                  {quanto}
                </Texto>
              ),
            })}
          </Texto>
          <Texto medidas={P.saldo} cor="muted" style={estilos.algarismos}>
            {saldo}
          </Texto>
        </View>
      </View>
      <View style={estilos.atalhos}>
        {steps?.map((n) => (
          <Atalho key={n} nome={t('aui.amount.add', { amount: moeda.curto(n) })} disabled={disabled} onClick={() => poe(v + n)}>
            {`+ ${moeda.curto(n)}`}
          </Atalho>
        ))}
        <Atalho nome={t('aui.amount.allLabel')} disabled={disabled || balance <= 0} onClick={() => poe(balance)}>
          {t('aui.amount.all')}
        </Atalho>
      </View>
    </View>
  );
}

type Moeda = ReturnType<typeof moedaNo>;

/** Os dígitos: o que muda rola, para cima quando o valor cresce e para baixo quando diminui. A letra diminui para ele caber. */
function Numero({ v, texto, moeda, apagado }: { v: number; texto: string; moeda: Moeda; apagado: boolean }) {
  const { fontScale } = useWindowDimensions();
  const [largura, setLargura] = useState(0);
  const [visto, setVisto] = useState({ v, mexeu: false, desce: false });
  if (visto.v !== v) setVisto({ v, mexeu: true, desce: v < visto.v });
  const letras = (texto.length + moeda.simbolo.length * P.simbolo.conta) * N.largura;
  const cabe = largura > 0 ? cresceAte(largura, 1, letras) : N.maximo;
  const fontSize = Math.min(N.maximo, cabe);
  const teto = Math.max(1, cabe / fontSize);
  const altura = fontSize * N.linha;
  const daLetra = { fontSize, lineHeight: altura, fontWeight: N.fontWeight, letterSpacing: fontSize * N.espaco };
  const doSimbolo = fontSize * P.simbolo.parte;
  const simbolo = (
    <Texto medidas={{ fontSize: doSimbolo, lineHeight: altura, fontWeight: P.simbolo.fontWeight, letterSpacing: doSimbolo * P.simbolo.espaco }} cor="muted" maxFontSizeMultiplier={teto}>
      {moeda.simbolo}
    </Texto>
  );
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" onLayout={(e) => setLargura(e.nativeEvent.layout.width)} style={[estilos.meio, { minHeight: N.altura * Math.min(fontScale, teto) }]}>
      <FlightPoint side="from" style={[estilos.numero, { gap: fontSize * N.vao }]}>
        {moeda.antes ? simbolo : null}
        <View style={estilos.digitos}>
          {[...texto].map((c, i) => (
            <Surge key={`${texto.length - i}${c}`} mexe={visto.mexeu} movimento={P.muda} de={(visto.desce ? -1 : 1) * P.muda.de * altura}>
              <Texto medidas={daLetra} cor={apagado ? 'placeholder' : 'ink'} maxFontSizeMultiplier={teto} style={estilos.algarismos}>
                {c}
              </Texto>
            </Surge>
          ))}
        </View>
        {moeda.antes ? null : simbolo}
      </FlightPoint>
    </View>
  );
}

function Atalho({ nome, disabled, onClick, children }: { nome: string; disabled: boolean; onClick: () => void; children: string }) {
  const { fontScale } = useWindowDimensions();
  const altura = Math.max(A.altura, A.letra.lineHeight * fontScale);
  return (
    <Toque aperta={A.aperta} raio={altura / 2} afasta={pecas.foco.grosso} accessibilityLabel={nome} accessibilityState={{ disabled }} disabled={disabled} onPress={onClick} style={[estilos.atalho, { height: altura }, disabled && { opacity: A.desligado }]}>
      {(apertada) => (
        <>
          {disabled ? null : <Relevo sombra="raisedSm" outra="insetSm" quanto={apertada} raio={altura / 2} style={StyleSheet.absoluteFill} />}
          <Texto medidas={A.letra} numberOfLines={1} style={estilos.algarismos}>
            {children}
          </Texto>
        </>
      )}
    </Toque>
  );
}

const estilos = StyleSheet.create({
  base: { gap: P.vao, minWidth: 0 },
  campo: { paddingVertical: P.campo.cima, paddingHorizontal: P.campo.lados },
  meio: { alignItems: 'center', justifyContent: 'center' },
  numero: { flexDirection: 'row', alignItems: 'baseline' },
  // O número se lê da esquerda para a direita em qualquer idioma.
  digitos: { flexDirection: 'row', direction: 'ltr', overflow: 'hidden' },
  algarismos: { fontVariant: ['tabular-nums'] },
  marca: { position: 'absolute', bottom: P.marca.baixo, alignSelf: 'center', width: P.marca.largura, height: P.marca.altura, borderRadius: P.marca.altura },
  // Some como o campo do OtpInput: o Android não respeita a letra transparente, e com opacidade zero o iPhone não recebe o toque.
  entrada: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, padding: 0, color: 'transparent', fontSize: 1, opacity: 0.011, textAlign: 'center' },
  saldo: { gap: P.saldo.entre },
  conta: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: P.saldo.vao, rowGap: P.saldo.linha },
  atalhos: { flexDirection: 'row', flexWrap: 'wrap', columnGap: A.vao, rowGap: A.linha },
  atalho: { flexGrow: 1, minWidth: A.largura, paddingHorizontal: A.lados, alignItems: 'center', justifyContent: 'center' },
});
