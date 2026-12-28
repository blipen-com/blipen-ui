// TimeRange: de que horas a que horas, em um arrasto. Peça da Blipen UI, escrita aqui. Em "ruler", o dia é uma régua; em
// "clock", um mostrador de 24 horas. Cada ponta anda sozinha, e o meio leva as duas.
import { useEffect, useRef, useState } from "react";
import { duracao, emMinutos, escreve } from "./dia.jsx";
import { Rola, classes, gira, limita, useValor } from "./gesto.jsx";
import { getLocale, t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";
import { quieto } from "./movimento.js";

const DIA = 1440, RISCO = 30, HALO = 180;
const volta = (n) => gira(n, DIA), curta = (n) => volta(n + DIA / 2) - DIA / 2; // a diferença pelo lado mais perto
export const emHora = (n) => String(Math.floor(volta(n) / 60)).padStart(2, "0") + ":" + String(volta(n) % 60).padStart(2, "0");
/** Começo e duração em minutos. Pontas iguais são o dia inteiro. */
export function emFaixa(v) {
  const a = emMinutos(v?.start) ?? 1320, b = emMinutos(v?.end) ?? 420;
  return { a, n: volta(b - a) || DIA };
}
/** Onde a régua começa para a faixa caber inteira: à meia-noite, ao meio-dia ou, se for longa demais, na hora do começo. */
export function comeco(a, n) {
  for (const r of [0, 720, 1080, 360]) if (volta(a - r) + n <= DIA) return r;
  return Math.floor(a / 60) * 60;
}
/** A hora cheia de baixo da régua, bem curta: "18h", "6p". */
function marcada(min) {
  const p = new Intl.DateTimeFormat(getLocale(), { hour: "numeric", timeZone: "UTC" }).formatToParts(new Date(Date.UTC(2000, 0, 1, 0, volta(min)))), h = Number(p.find((x) => x.type === "hour")?.value), turno = p.find((x) => x.type === "dayPeriod")?.value;
  return turno ? h + turno[0].toLowerCase() : t("aui.range.hour", { hour: h });
}
// aceso entre as duas pontas, mais forte perto delas
const brilho = (x, n) => (x < 0 || x > n ? null : 0.38 + 0.62 * Math.max(0, 1 - Math.min(x, n - x) / HALO));

/** O desenho corre atrás do valor, que anda aos saltos: a bolinha desliza. No círculo, vai pelo lado mais perto. */
function useSegue(alvo, noCirculo) {
  const [v, setV] = useState(alvo), g = useRef(alvo);
  useEffect(() => {
    const fim = noCirculo ? g.current + curta(alvo - g.current) : alvo;
    if (quieto() || document.hidden) { g.current = fim; setV(fim); return; }
    let quadro = 0, antes = 0;
    const anda = (agora) => {
      const falta = fim - g.current, ms = antes ? Math.min(50, agora - antes) : 16;
      antes = agora; g.current = Math.abs(falta) < 0.3 ? fim : g.current + falta * (1 - Math.exp(-ms / 55));
      setV(g.current);
      if (g.current !== fim) quadro = requestAnimationFrame(anda);
    };
    if (g.current !== fim) quadro = requestAnimationFrame(anda);
    return () => cancelAnimationFrame(quadro);
  }, [alvo, noCirculo]);
  return v;
}

/** As duas pontas e o gesto. `regua` prende a faixa entre as pontas da régua. */
function useFaixa({ a, n, regua, step, min, max, muda, disabled }) {
  const [pega, setPega] = useState(null), g = useRef(null), nos = { a: useRef(null), b: useRef(null) };
  const poe = (q, de, d) => {
    let x = de.a, y = de.n; d = Math.round(d / step) * step;
    if (q === "a") { d = limita(d, y - max, y - min); if (regua) d = Math.max(d, -x); x += d; y -= d; }
    else if (q === "b") { d = limita(d, min - y, max - y); if (regua) d = Math.min(d, DIA - x - y); y += d; }
    else { if (regua) d = limita(d, -x, DIA - x - y); x += d; }
    muda(x, y);
  };
  const tecla = (q) => (e) => {
    const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: Math.max(60, step), PageDown: -Math.max(60, step), Home: regua && -DIA, End: regua && DIA }[e.key];
    if (d && !disabled) { e.preventDefault(); poe(q, { a, n }, d); }
  };
  const larga = () => { g.current = null; setPega(null); };
  // `onde` diz a posição do ponteiro em minutos; `falta`, a distância até um ponto; `raio`, quanto vale a bolinha
  const gesto = (onde, falta, raio, vale = () => true) => (disabled ? {} : {
    onPointerDown: (e) => {
      if (e.button || !vale(e)) return;
      const x = onde(e), da = falta(a, x), db = falta(a + n, x), perto = Math.abs(da) <= Math.abs(db) ? "a" : "b", d = perto === "a" ? da : db, naBola = Math.abs(d) <= raio(e);
      const dentro = regua ? x > a && x < a + n : volta(x - a) < n, q = naBola || !dentro ? perto : "ab";
      e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId);
      nos[q === "b" ? "b" : "a"].current.focus({ preventScroll: true });
      g.current = { q, base: { a, n }, x, soma: naBola || q === "ab" ? 0 : d }; setPega(q);
      if (g.current.soma) poe(q, g.current.base, g.current.soma);
    },
    onPointerMove: (e) => { const s = g.current; if (!s || !vale(e, true)) return; const x = onde(e); s.soma += falta(s.x, x); s.x = x; poe(s.q, s.base, s.soma); },
    onPointerUp: larga, onPointerCancel: larga, onLostPointerCapture: larga,
  });
  const bola = (q, nome, minuto) => ({ role: "slider", tabIndex: disabled ? -1 : 0, ref: nos[q], "aria-label": nome, "aria-disabled": disabled || undefined, "aria-valuemin": 0, "aria-valuemax": DIA - step, "aria-valuenow": volta(minuto), "data-pega": pega === q || pega === "ab" || undefined, onKeyDown: tecla(q) });
  return { pega, gesto, bola };
}

function Regua({ a, n, pontas, hora, texto, ...f }) {
  const [r0, setR0] = useState(() => comeco(a, n)), r = volta(a - r0) + n <= DIA ? r0 : comeco(a, n);
  if (r !== r0) setR0(r);
  const x = volta(a - r), eu = useRef(null), g = useFaixa({ ...f, a: x, n, regua: true, muda: (i, m) => f.muda(r + i, m) }), sa = useSegue(x), sb = useSegue(x + n), p = (m) => (m / DIA) * 100 + "%", valor = { a, b: a + n };
  const lado = () => eu.current.getBoundingClientRect(), gesto = g.gesto((e) => ((e.clientX - lado().left) / lado().width) * DIA, (de, em) => em - de, () => (22 / lado().width) * DIA);
  return <>
    <div className="ob-faixa__horas" aria-hidden="true">{pontas.map(([q, nome]) => <span key={q} data-pega={g.pega === q || undefined}><small>{nome}</small><Rola v={valor[q]} volta={DIA} chave={texto(valor[q])}>{hora(valor[q])}</Rola></span>)}<em className="ob-num">{duracao(n)}</em></div>
    <div className="ob-faixa__toque" data-pega={g.pega || undefined} {...gesto}><span className="ob-faixa__sulco" /><div className="ob-faixa__dia" ref={eu}>
      <i className="ob-faixa__traco" style={{ left: p(sa), width: p(sb - sa) }} />
      {pontas.map(([q, nome, icone]) => <span key={q} className="ob-bola" style={{ left: p(q === "a" ? sa : sb) }} {...g.bola(q, nome, valor[q])} aria-valuetext={texto(valor[q])}><b><Desenho nome={icone} size={16} /></b></span>)}
      <span className="ob-faixa__riscos" aria-hidden="true">{Array.from({ length: DIA / RISCO + 1 }, (_, i) => { const o = brilho(i * RISCO - x, n); return <i key={i} data-ponta={i * RISCO === x || i * RISCO === x + n || undefined} data-aceso={o !== null || undefined} style={{ left: p(i * RISCO), opacity: o ?? undefined }} />; })}</span>
      <span className="ob-faixa__nomes ob-num" aria-hidden="true">{[0, 360, 720, 1080, 1440].map((m) => <span key={m} data-aceso={(m >= x && m <= x + n) || undefined} style={{ left: p(m) }}>{marcada(r + m)}</span>)}</span>
    </div></div>
  </>;
}

const RAIO = 93.8, C = 2 * Math.PI * RAIO, casas = (x) => Math.round(x * 100) / 100;
const noCirculo = (m, r) => { const g = (m / DIA) * 2 * Math.PI; return [casas(140 + r * Math.sin(g)), casas(140 - r * Math.cos(g))]; };
function Relogio({ a, n, pontas, hora, texto, ...f }) {
  const eu = useRef(null), g = useFaixa({ ...f, a, n }), sa = useSegue(a, true), sn = useSegue(n), valor = { a, b: a + n };
  const ponto = (e) => { const r = eu.current.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return [(Math.atan2(x, -y) / (2 * Math.PI)) * DIA, Math.hypot(x, y) / (r.width / 2)]; };
  const gesto = g.gesto((e) => ponto(e)[0], (de, em) => curta(em - de), () => 50, (e, anda) => { const d = ponto(e)[1]; return anda ? d > 0.12 : d > 0.55 && d < 1.05; });
  return (
    <div className="ob-relogio" data-pega={g.pega || undefined} ref={eu} {...gesto}>
      <span className="ob-relogio__prato" /><span className="ob-relogio__sulco" />
      <svg viewBox="0 0 280 280" aria-hidden="true">
        {Array.from({ length: DIA / RISCO }, (_, i) => {
          const m = i * RISCO, o = brilho(volta(m - a), n), ponta = m === volta(a) || m === volta(a + n);
          if (m % 360 === 0) { const [x, y] = noCirculo(m, 131); return <text key={i} x={x} y={y + 4} data-aceso={o !== null || undefined}>{marcada(m)}</text>; }
          const [x1, y1] = noCirculo(m, ponta ? 125 : 128), [x2, y2] = noCirculo(m, ponta ? 139 : 136.5);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} data-ponta={ponta || undefined} data-aceso={o !== null || undefined} style={{ opacity: o ?? undefined }} />;
        })}
        <circle cx="140" cy="140" r={RAIO} strokeDasharray={`${casas((C * sn) / DIA)} ${casas(C)}`} transform={`rotate(${casas((sa / DIA) * 360 - 90)} 140 140)`} />
      </svg>
      <span className="ob-relogio__meio" aria-hidden="true">{pontas.map(([q, , icone]) => <span key={q} className="ob-relogio__hora" data-pega={g.pega === q || undefined}><Desenho nome={icone} size={16} /><Rola v={valor[q]} volta={DIA} chave={texto(valor[q])}>{hora(valor[q])}</Rola></span>)}<small className="ob-num">{duracao(n)}</small></span>
      {pontas.map(([q, nome, icone]) => { const [x, y] = noCirculo(q === "a" ? sa : sa + sn, RAIO); return <span key={q} className="ob-bola" style={{ left: casas((x / 280) * 100) + "%", top: casas((y / 280) * 100) + "%" }} {...g.bola(q, nome, valor[q])} aria-valuetext={texto(valor[q])}><b><Desenho nome={icone} size={16} /></b></span>; })}
    </div>
  );
}

/** Um horário de início e um de fim, no mesmo desenho. */
export function TimeRange({ value, defaultValue = { start: "22:00", end: "07:00" }, onChange, variant = "ruler", label, startLabel, endLabel, startIcon = "moon", endIcon = "sun", step = 30, min = 60, disabled = false, format, className, ...rest }) {
  useLocale();
  const [v, setV] = useValor(value, defaultValue, onChange), { a, n } = emFaixa(v), Peca = variant === "clock" ? Relogio : Regua;
  const muda = (x, y) => { const novo = { start: emHora(x), end: emHora(x + y) }; if (novo.start !== emHora(a) || novo.end !== emHora(a + n)) setV(novo); };
  return (
    <div {...rest} role="group" aria-label={label} aria-disabled={disabled || undefined} className={classes("ob-horario", className)}>
      <Peca a={a} n={n} step={step} min={Math.min(DIA - step, Math.max(step, min))} max={DIA - step} muda={muda} disabled={disabled} texto={(m) => escreve(emHora(m), format)} hora={(m) => escreve(emHora(m), format, true)}
        pontas={[["a", startLabel ?? t("aui.range.start"), startIcon], ["b", endLabel ?? t("aui.range.end"), endIcon]]} />
    </div>
  );
}
