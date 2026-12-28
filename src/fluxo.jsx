// FlowChart: o que entrou, o que saiu e o que sobrou. Peça da Blipen UI, escrita aqui. Em "pairs", duas barras por período; em
// "mirror", uma para cima e outra para baixo, com o saldo no meio; em "bridge", o caminho do que se tinha ao que ficou.
import { useRef } from "react";
import { IconButton } from "@ui/icon-button-clean";
import { Rola, Sulco, classes, limita, useValor } from "./gesto.jsx";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { numero } from "./medida.js";
import { Desenho, frase } from "./miudos.jsx";

/** O que se tinha no começo de cada período. */
export const tinha = (periods, opening) => { let s = opening; return periods.map((x) => { const de = x.opening ?? s; s = de + x.in - x.out; return de; }); };

function Saldo({ x, format }) {
  const s = x.in - x.out, nome = x.name ?? x.label, parte = x.in > 0 && formatNumber(Math.abs(s) / x.in, { style: "percent", maximumFractionDigits: 0 });
  return (
    <div className="ob-saldo">
      <div className="ob-saldo__alto" data-falta={s < 0 || undefined}><small>{t(s < 0 ? "aui.flow.short" : s > 0 ? "aui.flow.left" : "aui.flow.even", { name: nome })}</small><strong><Rola v={s} chave={format(Math.abs(s))} /></strong><small className="ob-num">{parte && s !== 0 ? t(s < 0 ? "aui.flow.shortPart" : "aui.flow.leftPart", { percent: parte }) : "\u00a0"}</small></div>
      <dl>{[["in", x.in], ["out", x.out]].map(([k, v]) => <div key={k} data-lado={k}><dt><i aria-hidden="true" />{t("aui.flow." + k)}</dt><dd><Rola v={v} chave={format(v)} /></dd></div>)}</dl>
    </div>
  );
}
// tocar em um período, passar o dedo por eles ou usar as setas
function Colunas({ periods, i, escolhe, format, espelho }) {
  const eu = useRef(null), fim = periods.length - 1, topo = Math.max(1e-9, ...periods.flatMap((x) => [x.in, x.out]));
  const passa = (e) => { if (!e.buttons) return; const r = eu.current.getBoundingClientRect(); escolhe(limita(Math.floor(((e.clientX - r.left) / r.width) * periods.length), 0, fim)); };
  const tecla = (e) => { const k = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: fim }[e.key]; if (k === undefined) return; e.preventDefault(); const n = limita(k, 0, fim); escolhe(n); eu.current.querySelectorAll("button")[n].focus({ preventScroll: true }); };
  return <>
    <Saldo x={periods[i]} format={format} />
    <div className="ob-balanco__colunas" data-espelho={espelho || undefined} ref={eu} role="group" aria-label={t("aui.flow.periods")} style={{ "--quantos": periods.length }} onPointerMove={passa} onKeyDown={tecla}>
      <Sulco />
      {periods.map((x, k) => {
        const s = x.in - x.out, nome = x.name ?? x.label;
        return <button key={x.id ?? x.label} type="button" data-uso={k === i || undefined} aria-pressed={k === i} tabIndex={k === i ? 0 : -1} aria-label={`${nome}: ${t("aui.flow.in")} ${format(x.in)}, ${t("aui.flow.out")} ${format(x.out)}. ${t(s < 0 ? "aui.flow.short" : s > 0 ? "aui.flow.left" : "aui.flow.even", { name: nome })}${s ? ": " + format(Math.abs(s)) : ""}`} onClick={() => escolhe(k)}>
          <span className="ob-balanco__par"><i data-lado="in" style={{ "--v": x.in / topo }} /><i data-lado="out" style={{ "--v": x.out / topo }} />{espelho && <em style={{ "--s": s / topo }} />}</span><small>{x.label}</small></button>;
      })}
    </div>
    {espelho && <p className="ob-balanco__chave"><em aria-hidden="true" />{t("aui.flow.balance")}</p>}
  </>;
}
function Ponte({ periods, i, escolhe, format, curto, opening }) {
  const x = periods[i], fim = periods.length - 1, de = tinha(periods, opening)[i], alto = de + x.in, ficou = alto - x.out, nome = x.name ?? x.label;
  const chao = Math.min(0, de, ficou), teto = Math.max(alto, de, 0), p = (n) => ((n - chao) / (teto - chao || 1)) * 100;
  const barras = [["had", 0, de, de], ["in", de, alto, alto], ["out", alto, ficou, ficou], ["has", 0, ficou, null]], valor = { had: de, in: x.in, out: x.out, has: ficou }, sinal = { in: "+", out: "−" };
  return <>
    <div className="ob-balanco__mes"><IconButton icon={<Desenho nome="back" />} label={t("aui.flow.prev")} disabled={!i} onClick={() => escolhe(i - 1)} /><b aria-live="polite">{nome}</b><IconButton className="ob-fotos__adiante" icon={<Desenho nome="back" />} label={t("aui.flow.next")} disabled={i === fim} onClick={() => escolhe(i + 1)} /></div>
    <div className="ob-ponte" role="img" aria-label={`${nome}: ${barras.map(([k]) => `${t("aui.flow." + k)} ${format(valor[k])}`).join(", ")}`}>
      {barras.map(([k, a, b, liga]) => { const y = p(Math.min(a, b)), h = p(Math.max(a, b)) - y; return <div key={k} data-lado={k}><span className="ob-ponte__area"><b className="ob-num" style={{ bottom: `calc(${y + h}% + 7px)` }}>{sinal[k]}{curto(valor[k])}</b><i style={{ bottom: y + "%", height: h + "%" }} />{liga !== null && <u style={{ bottom: p(liga) + "%" }} />}</span><small>{t("aui.flow." + k)}</small></div>; })}
    </div>
    <p className="ob-parte__diz" role="status">{ficou === de ? t("aui.flow.same") : frase(ficou > de ? "aui.flow.more" : "aui.flow.less", { amount: <b>{format(Math.abs(ficou - de))}</b> })}</p>
  </>;
}

/** Entradas e saídas de cada período. Começa no último. */
export function FlowChart({ periods, variant = "pairs", value, defaultValue, onChange, opening = 0, label, format = numero, formatShort, className, ...rest }) {
  useLocale();
  const id = (x) => x.id ?? x.label, [v, setV] = useValor(value, defaultValue, onChange), qual = periods.findIndex((x) => id(x) === v), i = qual < 0 ? periods.length - 1 : qual, comum = { periods, i, format, escolhe: (k) => setV(id(periods[k])) };
  return (
    <div {...rest} role="group" aria-label={label} className={classes("ob-balanco", className)}>
      {!periods.length ? <p className="ob-parte__diz">{t("aui.trend.empty")}</p> : variant === "bridge" ? <Ponte {...comum} curto={formatShort ?? format} opening={opening} /> : <Colunas {...comum} espelho={variant === "mirror"} />}
    </div>
  );
}
