// AmountField: um valor em dinheiro, grande, com o saldo embaixo. Peça da Blipen UI, escrita aqui. O valor é texto, na menor
// parte da moeda ("26000" são R$ 260,00): os dígitos entram pelos centavos, e o Keypad escreve no mesmo valor.
import { useId, useRef, useState } from "react";
import { useLinha } from "./corre.js";
import { classes, useValor } from "./gesto.jsx";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { frase, Gaveta } from "./miudos.jsx";

const TETO = 9, MAIOR = 10 ** TETO - 1; // dígitos
const limpa = (s) => String(s ?? "").replace(/\D/g, "").replace(/^0+/, "");

/** Como a moeda se escreve no idioma: as casas, o símbolo e o lado dele. Os algarismos são sempre 0 a 9, que é o que o campo lê. */
export function moedaNo(idioma, moeda) {
  const f = new Intl.NumberFormat(idioma, { style: "currency", currency: moeda }), casas = f.resolvedOptions().maximumFractionDigits, p = f.formatToParts(0).map((x) => x.type);
  const opcoes = { style: "currency", currency: moeda, numberingSystem: "latn" };
  return {
    casas, simbolo: f.formatToParts(0).find((x) => x.type === "currency").value, antes: p.indexOf("currency") < p.indexOf("integer"),
    numero: (v) => formatNumber(v / 10 ** casas, { minimumFractionDigits: casas, maximumFractionDigits: casas, numberingSystem: "latn" }),
    inteiro: (v) => formatNumber(v / 10 ** casas, opcoes), curto: (v) => formatNumber(v / 10 ** casas, { ...opcoes, trailingZeroDisplay: "stripIfInteger" }),
  };
}

/** Os dígitos: o que muda rola, para cima quando o valor cresce e para baixo quando diminui. Na abertura da página, já é o certo. */
function Numero({ v, moeda }) {
  const [p, setP] = useState({ v, mexeu: false, desce: false });
  if (p.v !== v) setP({ v, mexeu: true, desce: v < p.v });
  const texto = moeda.numero(v), simbolo = <small>{moeda.simbolo}</small>;
  return (
    <span className="ob-valor__numero" data-flight="from" data-vazio={!v || undefined} data-mexeu={p.mexeu || undefined} data-desce={p.desce || undefined} style={{ "--letras": texto.length + moeda.simbolo.length * 0.6 }} aria-hidden="true">
      {moeda.antes && simbolo}<span>{[...texto].map((c, i) => <i key={texto.length - i + c}>{c}</i>)}</span>{!moeda.antes && simbolo}
    </span>
  );
}
// o cursor fica no fim, porque os dígitos entram pelos centavos. Só vale escolher tudo, para apagar ou escrever por cima
const noFim = (e) => { const n = e.target, f = n.value.length; if (n.selectionEnd !== f || (n.selectionStart !== f && n.selectionStart !== 0)) n.setSelectionRange(f, f); };

/** Um valor em dinheiro, com quanto sobra do saldo e os atalhos que somam. */
export function AmountField({ value, defaultValue = "", onChange, currency, balance, steps, label, error, disabled = false, className, style, ref, ...rest }) {
  const idioma = useLocale(), moeda = moedaNo(idioma, currency), id = useId(), barra = useRef(null);
  const [bruto, muda] = useValor(value, defaultValue, onChange), v = Number(limpa(bruto)), resta = balance - v;
  const poe = (n) => muda(n > 0 ? String(Math.min(MAIOR, n)) : "");
  useLinha(barra, balance > 0 ? Math.min(1, v / balance) : v ? 1 : 0, (el) => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }));
  const falha = error || (resta < 0 ? t("aui.amount.over", { amount: moeda.inteiro(balance) }) : null);
  return (
    <div className={classes("ob-valor", className)} style={style} data-disabled={disabled || undefined}>
      <span className="ob-sr" role="status">{falha}</span>
      <Gaveta erro={falha}>
        <div className="ob-valor__campo">
          <Numero v={v} moeda={moeda} />
          <input
            {...rest} ref={ref} type="text" inputMode="numeric" autoComplete="off" disabled={disabled} aria-label={label ?? t("aui.amount.label")} aria-invalid={Boolean(falha) || undefined} aria-describedby={id}
            value={moeda.numero(v)} onChange={(e) => { const d = limpa(e.target.value); if (d.length <= TETO) muda(d); }} onSelect={noFim}
          />
        </div>
      </Gaveta>
      <div className="ob-valor__saldo">
        <span ref={barra} className="ob-barra__trilho" aria-hidden="true" />
        <div id={id}><span>{frase(resta < 0 ? "aui.amount.short" : "aui.amount.left", { amount: <b>{moeda.inteiro(Math.abs(resta))}</b> })}</span> <span>{t("aui.amount.balance", { amount: moeda.inteiro(balance) })}</span></div>
      </div>
      <div className="ob-valor__atalhos">
        {steps?.map((n) => <button key={n} type="button" disabled={disabled} aria-label={t("aui.amount.add", { amount: moeda.curto(n) })} onClick={() => poe(v + n)}>+ {moeda.curto(n)}</button>)}
        <button type="button" disabled={disabled || balance <= 0} aria-label={t("aui.amount.allLabel")} onClick={() => poe(balance)}>{t("aui.amount.all")}</button>
      </div>
    </div>
  );
}
