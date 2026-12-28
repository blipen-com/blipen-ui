// WalletCard: os cartões da pessoa, como objetos. Peça da Blipen UI, escrita aqui. Em "queue" eles passam de lado, com o do
// meio de frente e os outros girados; em "stack" ficam empilhados, e o tocado vem para a frente. Embaixo, a fatura do escolhido.
import { useEffect, useRef, useState } from "react";
import { classes, limita, useArrasta, useValor } from "./gesto.jsx";
import { useLinha } from "./corre.js";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { ehNumero } from "./medida.js";
import { quieto } from "./movimento.js";

// o desenho impresso no plástico: formas lisas, um tom acima, como a tinta de um cartão de verdade
const ARTE = {
  graphite: <><circle cx="60" cy="220" r="150" /><circle cx="60" cy="220" r="96" /></>, copper: <path d="M150 0H340V214H236L150 107Z" />, blue: <><circle cx="292" cy="26" r="132" /><circle cx="292" cy="26" r="84" /></>,
  green: <><path d="M0 150C80 96 150 214 234 146S330 96 340 104V214H0Z" /><path d="M0 184C90 138 160 236 246 178S330 140 340 146V214H0Z" /></>, purple: <><path d="M196 0H282L160 214H74Z" /><path d="M306 0H340V92L270 214H184Z" /></>,
};
const Chip = () => <svg className="ob-cartao__chip" viewBox="0 0 40 30" aria-hidden="true"><rect width="40" height="30" rx="6" /><path d="M0 10.500h12.500M0 19.500h12.500M27.500 10.500H40M27.500 19.500H40M20 0v7M20 23v7M12.500 7h15v16h-15Z" /></svg>;
const Aproxima = () => <svg className="ob-cartao__ondas" viewBox="0 0 20 24" aria-hidden="true"><path d="M3 8.500a7 7 0 0 1 0 7M8 5.500a13 13 0 0 1 0 13M13 2.500a19 19 0 0 1 0 19" /></svg>;
const Face = ({ c }) => <>
  <svg className="ob-cartao__arte" viewBox="0 0 340 214" preserveAspectRatio="none" aria-hidden="true">{ARTE[c.color] ?? ARTE.blue}</svg><i className="ob-cartao__brilho" aria-hidden="true" />
  <span className="ob-cartao__alto"><b>{c.name}</b><span className="ob-cartao__lado">{c.kind && <small>{c.kind}</small>}<small className="ob-num" aria-hidden="true">•••• {c.last4}</small></span></span>
  <span className="ob-cartao__meio">{c.chip !== false && <><Chip /><Aproxima /></>}</span>
  <span className="ob-cartao__pe"><span><span className="ob-cartao__numero ob-num"><i aria-hidden="true">•••• •••• •••• </i><span className="ob-sr">{t("aui.wallet.ending")} </span>{c.last4}</span>{(c.holder || c.expires) && <span className="ob-cartao__dono">{c.holder && <small>{c.holder}</small>}{c.expires && <small className="ob-num"><span className="ob-sr">{t("aui.wallet.expires")} </span>{c.expires}</small>}</span>}</span>{c.brand && <span className="ob-cartao__marca">{c.brand}</span>}</span>
</>;
function Cartao({ c, atual, ...r }) { return <button type="button" {...r} className="ob-cartao" data-cor={c.color ?? "blue"} aria-pressed={atual}><Face c={c} /></button>; }

function Fatura({ c, currency }) {
  const barra = useRef(null), { amount, limit, note, label } = c.bill, tem = ehNumero(limit) && limit > 0, parte = tem ? limita(amount / limit, 0, 1) : 0;
  const reais = (n, casas) => formatNumber(n, { style: "currency", currency, minimumFractionDigits: casas, maximumFractionDigits: casas });
  useLinha(barra, parte, (el) => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }));
  const usado = formatNumber(tem ? amount / limit : 0, { style: "percent", maximumFractionDigits: 0 });
  return (
    <div className="ob-fatura">
      <div>{<small>{label ?? t("aui.wallet.bill")}</small>}<strong className="ob-num">{reais(amount)}</strong>{note && <small>{note}</small>}</div>
      <span ref={barra} className="ob-fatura__sulco" aria-hidden="true" hidden={!tem} />
      {tem && <div className="ob-fatura__pe"><small>{t("aui.wallet.used", { percent: usado })}</small><small className="ob-num">{t("aui.wallet.free", { amount: reais(Math.max(0, limit - amount), 0) })}</small></div>}
    </div>
  );
}

/* ---------- Fila ---------- */
// o do lado gira 50 graus, encolhe 14%, desce 6px e fica a 62% da largura; os de fora se juntam de 17 em 17%
function capa(d, calmo) {
  const l = Math.abs(d), s = d < 0 ? -1 : 1, p = Math.min(l, 1);
  return { zIndex: 100 - Math.round(l * 10), transform: calmo ? `translateX(${d * 104}%)` : `perspective(1000px) translateX(${s * (p * 62 + Math.max(0, l - 1) * 17)}%) translateY(${p * 6}px) rotateY(${-s * p * 50}deg) scale(${1 - p * 0.14})` };
}
const PASSO = 0.48; // arrastar 48% da largura do cartão troca de cartão
/** Uma mola, em passos de 8 ms no máximo: `m` é [lugar, velocidade]. */
function mola(m, alvo, dt, rijo, freio, peso = 1) { for (; dt > 0; dt -= 0.008) { const h = Math.min(dt, 0.008); m[1] += (((alvo - m[0]) * rijo - m[1] * freio) / peso) * h; m[0] += m[1] * h; } }

/** O cartão da frente se inclina até 10 graus para o mouse, com um reflexo. */
function Inclina({ ativa, children }) {
  const fora = useRef(null), dentro = useRef(null), g = useRef({ quadro: 0, v: { x: [0, 0], y: [0, 0], l: [0, 0], gx: [0, 0], gy: [0, 0] }, alvo: {} });
  const vai = (alvo) => {
    const s = g.current; s.alvo = alvo;
    if (s.quadro || (!alvo.l && !Object.values(s.v).some(([a, b]) => a || b))) return;
    let antes = 0;
    const anda = (agora) => {
      const dt = Math.min(0.05, antes ? (agora - antes) / 1000 : 0.016), el = dentro.current; antes = agora;
      if (!el) { s.quadro = 0; return; }
      let viva = false;
      for (const k in s.v) { const m = s.v[k], a = s.alvo[k] ?? 0; mola(m, a, dt, 240, 22, 0.8); if (Math.abs(m[1]) > 0.004 || Math.abs(a - m[0]) > 0.002) viva = true; else { m[0] = a; m[1] = 0; } }
      const { x, y, l, gx, gy } = s.v;
      el.style.transform = `perspective(900px) rotateX(${x[0]}deg) rotateY(${y[0]}deg) scale(${1 + l[0] * 0.02})`; el.style.setProperty("--gx", gx[0] + "%"); el.style.setProperty("--gy", gy[0] + "%"); el.style.setProperty("--gl", limita(l[0], 0, 1));
      s.quadro = viva ? requestAnimationFrame(anda) : 0;
    };
    s.quadro = requestAnimationFrame(anda);
  };
  useEffect(() => { if (!ativa) vai({}); }, [ativa]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const s = g.current; return () => { cancelAnimationFrame(s.quadro); s.quadro = 0; }; }, []);
  const move = (e) => {
    if (!ativa || e.pointerType !== "mouse" || e.buttons || quieto()) return vai({});
    const r = fora.current.getBoundingClientRect(), x = limita(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1), y = limita(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    vai({ x: -y * 10, y: x * 10, l: 1, gx: x * 35, gy: y * 35 });
  };
  return <span ref={fora} className="ob-carteira__inclina" onPointerMove={move} onPointerLeave={() => vai({})}><span ref={dentro}>{children}</span></span>;
}

function Fila({ cards, i, escolhe, label, painel }) {
  const fim = cards.length - 1, [pos, setPos] = useState(i), [calmo, setCalmo] = useState(false), eu = useRef(null), s = useRef({ pos: i, m: [i, 0], alvo: i, quadro: 0, pega: null }).current;
  useEffect(() => setCalmo(quieto()), []); // depois da hidratação: o servidor não sabe
  const poe = (x) => { s.m[0] = x; setPos(x); }, passo = () => eu.current.querySelector(".ob-carteira__capa").offsetWidth * PASSO, para = () => { cancelAnimationFrame(s.quadro); s.quadro = 0; };
  const corre = (k) => {
    s.alvo = k; para();
    if (quieto() || document.hidden) { s.m[1] = 0; return poe(k); }
    let antes = 0;
    const anda = (agora) => {
      mola(s.m, k, Math.min(0.05, antes ? (agora - antes) / 1000 : 0.016), 180, 26); antes = agora;
      if (Math.abs(k - s.m[0]) < 0.001 && Math.abs(s.m[1]) < 0.01) { s.m = [k, 0]; s.quadro = 0; } else s.quadro = requestAnimationFrame(anda);
      setPos(s.m[0]);
    };
    s.quadro = requestAnimationFrame(anda);
  };
  useEffect(() => { if (s.alvo !== i) corre(i); }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const vai = (k) => { const n = limita(k, 0, fim); corre(n); escolhe(n); }, vivo = useRef(vai);
  useEffect(() => { vivo.current = vai; });
  const m = useArrasta({
    anda: (dx, _, e) => {
      const p = (s.pega ??= (para(), { pos: s.m[0], x: e.clientX, t: e.timeStamp, v: 0 })), dt = e.timeStamp - p.t;
      if (dt > 0) { p.v = 0.6 * ((e.clientX - p.x) / dt) + 0.4 * p.v; p.x = e.clientX; p.t = e.timeStamp; }
      const x = p.pos - dx / passo(); poe(x < 0 ? x / 3 : x > fim ? fim + (x - fim) / 3 : x);
    },
    fim: (foi, e) => { const p = s.pega; s.pega = null; if (!foi || !p) return; const v = e.timeStamp - p.t > 80 ? 0 : p.v; s.m[1] = (-v * 1000) / passo(); vai(v < -0.3 ? Math.ceil(s.m[0]) : v > 0.3 ? Math.floor(s.m[0]) : Math.round(s.m[0])); },
  });
  useEffect(() => { // rolar para o lado, com dois dedos
    const e = eu.current; let espera = 0;
    const rola = (x) => { if (Math.abs(x.deltaX) <= Math.abs(x.deltaY) || x.ctrlKey) return; x.preventDefault(); para(); s.m[1] = 0; poe(limita(s.m[0] + x.deltaX / passo(), 0, fim)); clearTimeout(espera); espera = setTimeout(() => vivo.current(Math.round(s.m[0])), 120); };
    e.addEventListener("wheel", rola, { passive: false });
    return () => { e.removeEventListener("wheel", rola); clearTimeout(espera); para(); };
  }, [fim]); // eslint-disable-line react-hooks/exhaustive-deps
  const tecla = (e) => { const k = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: fim }[e.key]; if (k === undefined) return; e.preventDefault(); const n = limita(k, 0, fim); vai(n); e.currentTarget.querySelectorAll("button")[n]?.focus({ preventScroll: true }); };
  const ve = limita(pos, 0, fim);
  return <>
    <div className="ob-carteira__fila" ref={eu} role="group" aria-label={label} {...m} onKeyDown={tecla}>{cards.map((c, k) => <div key={c.id} className="ob-carteira__capa" style={capa(k - pos, calmo)}><Inclina ativa={k === i}><Cartao c={c} atual={k === i} tabIndex={k === i ? 0 : -1} onClick={() => vai(k)} /></Inclina></div>)}</div>
    {fim > 0 && <div className="ob-carteira__pontos" aria-hidden="true">{cards.map((c, k) => { const p = Math.max(0, 1 - Math.abs(k - ve)); return <button key={c.id} type="button" tabIndex={-1} onClick={() => vai(k)}><i style={{ width: 6 + 12 * p, opacity: 0.35 + 0.65 * p }} /></button>; })}</div>}
    <div className="ob-carteira__folhas">{cards.map((c, k) => { const perto = Math.abs(k - ve) < 1; return <div key={c.id} style={calmo ? { visibility: k === i ? "visible" : "hidden" } : { transform: `translateX(${(k - ve) * 100}%)`, visibility: perto ? "visible" : "hidden" }}>{painel(c)}</div>; })}</div>
  </>;
}

/* ---------- Pilha ---------- */
function Pilha({ cards, i, escolhe, label, painel }) {
  const [ordem, setOrdem] = useState(() => cards.map((c) => c.id)), atual = cards[i].id, ids = cards.map((c) => c.id);
  // o escolhido é sempre o último, na frente; os outros guardam a ordem em que foram vistos
  const certa = [...ordem.filter((x) => x !== atual && ids.includes(x)), ...ids.filter((x) => x !== atual && !ordem.includes(x)), atual];
  if (certa.join() !== ordem.join()) setOrdem(certa);
  return <>
    <div className="ob-carteira__pilha" role="group" aria-label={label} style={{ "--quantos": cards.length - 1 }}>{cards.map((c, k) => { const l = certa.indexOf(c.id); return <Cartao key={c.id} c={c} atual={k === i} style={{ "--l": l, zIndex: l }} onClick={() => escolhe(k)} />; })}</div>
    <div className="ob-carteira__folha" key={atual}>{painel(cards[i])}</div>
  </>;
}

/** Os cartões da pessoa e, embaixo, a fatura do que está na frente. */
export function WalletCard({ cards, value, defaultValue, onChange, variant = "queue", currency, label, detail, className, ...rest }) {
  useLocale();
  const [v, setV] = useValor(value, defaultValue ?? cards[0]?.id, onChange), i = Math.max(0, cards.findIndex((c) => c.id === v)), Peca = variant === "stack" ? Pilha : Fila;
  if (!cards.length) return null;
  const painel = (c) => (detail ? detail(c) : c.bill && <Fatura c={c} currency={currency} />);
  return <div {...rest} className={classes("ob-carteira", className)}><Peca cards={cards} i={i} escolhe={(k) => setV(cards[k].id)} label={label ?? t("aui.wallet.cards")} painel={painel} /></div>;
}
