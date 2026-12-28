// ShareChart: de que um total é feito, com uma cor para cada parte. Peça da Blipen UI, escrita aqui. Em "ring", um anel com a
// lista; em "blocks", blocos do tamanho de cada parte; em "bubbles", bolhas. Só a escolhida fica com a cor cheia.
import { useMemo } from "react";
import { Sulco, classes, useValor } from "./gesto.jsx";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { ehNumero, numero } from "./medida.js";
import { Desenho } from "./miudos.jsx";

// a ordem foi conferida para quem não distingue cores; o nome e o valor estão sempre escritos
export const PINTA = ["purple", "amber", "teal", "red"];
const CABEM = PINTA.length;

/** Até quatro partes, cada uma com a sua cor. O que passar disso vira "Outros", em cinza. */
export function reparte(parts, outros) {
  const l = parts.map((x) => ({ ...x, value: ehNumero(x.value) && x.value > 0 ? x.value : 0 })), cor = (x, k) => ({ ...x, cor: `var(--color-${x.color ?? PINTA[k]})` });
  if (l.length <= CABEM) return l.map(cor);
  const resto = l.slice(CABEM);
  return [...l.slice(0, CABEM).map(cor), { id: "outros", label: outros, icon: "more", value: resto.reduce((a, x) => a + x.value, 0), cor: "var(--color-muted)" }];
}
/** Os blocos de um retângulo de lado 1: o primeiro à esquerda, o segundo em cima, os outros embaixo, lado a lado. */
export function blocos(l) {
  const soma = (x) => x.reduce((a, y) => a + y, 0), t = soma(l), q = [];
  if (!t) return l.map(() => [0, 0, 0, 0]);
  const a = l[0] / t, resto = t - l[0], b = resto ? l[1] / resto : 0, baixo = l.slice(2), tb = soma(baixo);
  q.push([0, 0, a, 1]);
  if (l.length > 1) q.push([a, 0, 1 - a, tb ? b : 1]);
  let x = a;
  for (const v of baixo) { const w = tb ? ((1 - a) * v) / tb : 0; q.push([x, b, w, 1 - b]); x += w; }
  return q;
}
/** Bolhas de área proporcional, juntas sem se tocar, em uma caixa de 300 por 256. */
export function bolhas(l) {
  const t = l.reduce((a, x) => a + x, 0) || 1, b = l.map((v, k) => ({ r: 104 * Math.sqrt(v / t), x: [112, 226, 196, 84, 150][k], y: [112, 92, 196, 212, 40][k] }));
  for (let n = 0; n < 260; n++) {
    for (const p of b) { p.x += (150 - p.x) * 0.02; p.y += (128 - p.y) * 0.02; }
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
      const p = b[i], q = b[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, f = (p.r + q.r + 9 - d) / 2;
      if (f > 0) { p.x -= (dx / d) * f; p.y -= (dy / d) * f; q.x += (dx / d) * f; q.y += (dy / d) * f; }
    }
  }
  // o conjunto fica no meio da caixa e, se não couber, encolhe por igual
  const lado = (k) => [Math.min(...b.map((p) => p[k] - p.r)), Math.max(...b.map((p) => p[k] + p.r))], [x0, x1] = lado("x"), [y0, y1] = lado("y"), z = Math.min(1, 300 / (x1 - x0), 256 / (y1 - y0));
  return b.map((p) => ({ r: p.r * z, x: 150 + (p.x - (x0 + x1) / 2) * z, y: 128 + (p.y - (y0 + y1) / 2) * z }));
}
const casas = (x) => Math.round(x * 100) / 100, pc = (x) => casas(x * 100) + "%";

function Rosca({ l, i, escolhe, parte, format }) {
  const vivas = l.filter((x) => x.value > 0).length, um = l[i];
  let soma = 0;
  return <>
    <div className="ob-rosca"><svg viewBox="0 0 200 200" aria-hidden="true">{l.map((x, k) => {
      const v = parte(x), de = soma, eu = k === i, vao = vivas > 1 ? (eu ? 0.062 : 0.046) : 0; soma += v;
      return v > 0 && <circle key={x.id} cx="100" cy="100" r="78" pathLength="1" data-uso={eu || undefined} style={{ stroke: x.cor }} strokeDasharray={`${Math.max(0.004, v - vao).toFixed(4)} 2`} strokeDashoffset={(-de - vao / 2).toFixed(4)} onClick={() => escolhe(k)} />;
    })}</svg><span className="ob-rosca__meio" aria-hidden="true" style={{ "--c": um.cor }}><Desenho nome={um.icon} size={22} /><b key={um.id}>{um.label}</b><strong className="ob-num">{formatNumber(parte(um), { style: "percent", maximumFractionDigits: 0 })}</strong><small className="ob-num">{format(um.value)}</small></span></div>
    <ul className="ob-parte__lista" role="list"><Sulco como="li" />{l.map((x, k) => <li key={x.id}><button type="button" data-uso={k === i || undefined} aria-pressed={k === i} onClick={() => escolhe(k)}><i style={{ background: x.cor }} aria-hidden="true" /><span>{x.label}</span><span className="ob-sr">{formatNumber(parte(x), { style: "percent", maximumFractionDigits: 0 })}</span><b className="ob-num">{format(x.value)}</b></button></li>)}</ul>
  </>;
}
function Soltas({ l, i, escolhe, parte, format, total, tipo }) {
  const v = l.map((x) => x.value), chave = v.join(), q = useMemo(() => (tipo === "blocks" ? blocos(v) : bolhas(v)), [chave, tipo]); // eslint-disable-line react-hooks/exhaustive-deps
  const cento = (x) => formatNumber(parte(x), { style: "percent", maximumFractionDigits: 0 }), um = l[i];
  return <>
    <div className={tipo === "blocks" ? "ob-blocos" : "ob-bolhas"}>{l.map((x, k) => {
      if (!x.value) return null;
      const p = q[k], style = tipo === "blocks" ? { left: pc(p[0]), top: pc(p[1]), width: pc(p[2]), height: pc(p[3]) } : { left: pc(p.x / 300), top: pc(p.y / 256), width: pc((p.r * 2) / 300) };
      return (
        <button key={x.id} type="button" aria-pressed={k === i} aria-label={`${x.label}, ${format(x.value)}, ${cento(x)}`} title={x.label} onClick={() => escolhe(k)} style={{ ...style, "--c": x.cor }} data-miuda={(tipo === "blocks" ? p[2] < 0.2 || p[3] < 0.3 : p.r < 34) || undefined}>
          {tipo === "blocks" ? <span><span className="ob-blocos__alto"><Desenho nome={x.icon} size={20} />{k === i && <Desenho nome="check" />}</span><span><b className="ob-num">{cento(x)}</b><small>{x.label}</small></span></span> : <><Desenho nome={x.icon} size={p.r > 44 ? 22 : 18} /><b className="ob-num">{cento(x)}</b></>}
        </button>
      );
    })}</div>
    <p className="ob-parte__diz" role="status"><i style={{ background: um.cor }} aria-hidden="true" /><b>{um.label}</b>: {t("aui.share.of", { amount: format(um.value), total: format(total) })}</p>
  </>;
}

/** De duas a quatro partes de um total. Tocar em uma a destaca e mostra o valor. */
export function ShareChart({ parts, variant = "ring", value, defaultValue, onChange, label, format = numero, className, ...rest }) {
  useLocale();
  const l = reparte(parts, t("aui.share.others")), total = l.reduce((a, x) => a + x.value, 0), [v, setV] = useValor(value, defaultValue, onChange), qual = l.findIndex((x) => x.id === v), i = Math.max(0, qual);
  const comum = { l, i, format, parte: (x) => (total ? x.value / total : 0), escolhe: (k) => setV(l[k].id) };
  return (
    <div {...rest} role="group" aria-label={label} className={classes("ob-parte", className)}>
      {!total ? <p className="ob-parte__diz">{t("aui.trend.empty")}</p> : variant === "ring" ? <Rosca {...comum} /> : <Soltas {...comum} total={total} tipo={variant} />}
    </div>
  );
}
