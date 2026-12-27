// GoalGauge: quanto de uma meta já foi. Peça da Blipen UI, escrita aqui. O arco vai além da marca da meta, para o que passa
// dela também aparecer. O traço é o de sempre, em traco.js; o sulco é um desenho, porque box-shadow não segue um arco.
import { useId, useRef } from "react";
import { useCorre, useLinha } from "./corre.js";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { ehNumero, numero } from "./medida.js";

// O desenho numa caixa de 240 por 196, com o centro do arco em 120, 120. Os graus contam do alto, no sentido do relógio.
const ARCO = 240, RAIO = 96, FOLGA = 1.25; // sem `max`, a meta fica a quatro quintos do arco
const ponto = (graus, r) => { const a = (graus * Math.PI) / 180; return [120 + r * Math.sin(a), 120 - r * Math.cos(a)].map((n) => n.toFixed(2)); };
const SULCO = `M${ponto(-ARCO / 2, RAIO).join(" ")}A${RAIO} ${RAIO} 0 1 1 ${ponto(ARCO / 2, RAIO).join(" ")}`;
const LUZ = [["s", 3, "shade"], ["l", -3, "light"]];
const Afunda = ({ id }) => (
  <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
    {LUZ.map(([r, d, cor]) => [
      <feFlood key={r} style={{ floodColor: `var(--color-relief-${cor})` }} result={r} />,
      <feComposite key={r + 1} in={r} in2="SourceAlpha" operator="out" result={r + 1} />,
      <feGaussianBlur key={r + 2} in={r + 1} stdDeviation="3" result={r + 2} />,
      <feOffset key={r + 3} in={r + 2} dx={d} dy={d} result={r + 3} />,
      <feComposite key={r + 4} in={r + 3} in2="SourceAlpha" operator="in" result={r + 4} />,
    ])}
    <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="s4" /><feMergeNode in="l4" /></feMerge>
  </filter>
);
/** Quanto da meta, em porcentagem inteira. Quem ainda não chegou nunca lê 100%. */
export const porcento = (v, meta) => { const p = Number(((v / meta) * 100).toPrecision(12)); return v < meta ? Math.min(99, Math.round(p)) : Math.floor(p); };

/** Um valor em relação a uma meta: o arco se enche, uma marca mostra a meta e a linha de baixo diz o que falta. */
export function GoalGauge({ value, goal, max, label, goalLabel, format = numero, className, ...rest }) {
  useLocale();
  const arco = useRef(null), id = "ob-meta" + useId().replace(/\W/g, "");
  const tem = ehNumero(value), meta = ehNumero(goal) && goal > 0 ? goal : null;
  const teto = Math.max(meta ?? 0, ehNumero(max) ? max : (meta ?? (tem ? Math.abs(value) : 0)) * FOLGA) || 1;
  const parte = tem ? Math.max(0, Math.min(1, value / teto)) : 0, mostra = useCorre(tem ? value : null);
  useLinha(arco, (parte * ARCO) / 360, (el) => ({ raio: el.clientWidth * 0.4, grosso: el.clientWidth * 0.021, centro: el.clientWidth / 2 }), { comeco: -ARCO / 2 });

  const daMeta = (v) => t("aui.goal.of", { percent: formatNumber(porcento(v, meta) / 100, { style: "percent", maximumFractionDigits: 0 }) });
  const falta = !tem || !meta ? null : value === meta ? t("aui.goal.met") : value < meta ? t("aui.goal.left", { count: meta - value, amount: format(meta - value) }) : t("aui.goal.over", { amount: format(value - meta) });
  const texto = tem ? String(format(value)) : "—", graus = -ARCO / 2 + (ARCO * (meta ?? 0)) / teto, [x, y] = ponto(graus, 115), lado = Math.sin((graus * Math.PI) / 180);
  const [a, b] = ponto(graus, 85), [c, d] = ponto(graus, 107);
  return (
    <div
      {...rest} className={["ob-meta", className].filter(Boolean).join(" ")} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={teto} aria-valuenow={tem ? Math.max(0, Math.min(teto, value)) : 0}
      aria-valuetext={tem ? [texto, meta && daMeta(value), falta].filter(Boolean).join(", ") : t("aui.noValue")}
    >
      <div className="ob-meta__arco" style={{ "--letras": texto.length }}>
        <svg viewBox="0 0 240 196" aria-hidden="true" focusable="false"><Afunda id={id} /><path d={SULCO} filter={`url(#${id})`} /></svg>
        <span ref={arco} className="ob-meta__traco" />
        {meta && <svg viewBox="0 0 240 196" aria-hidden="true" focusable="false"><line x1={a} y1={b} x2={c} y2={d} /></svg>}
        {meta && <small className="ob-meta__nome" data-lado={lado > 0.35 ? "fim" : lado < -0.35 ? "comeco" : undefined} style={{ left: (x / 240) * 100 + "%", top: (y / 196) * 100 + "%" }}>{goalLabel ?? t("aui.goal.name")}</small>}
        <span className="ob-meta__meio"><strong>{mostra === null || !tem ? texto : format(mostra)}</strong>{tem && meta && <span>{daMeta(mostra ?? value)}</span>}</span>
      </div>
      {falta && <p className="ob-meta__falta">{falta}</p>}
    </div>
  );
}
