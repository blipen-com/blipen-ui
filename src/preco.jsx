// PricingTable: os planos lado a lado ou, onde não cabem, um à frente e os vizinhos atrás. Peça da Blipen UI, escrita aqui.
// O preço rola casa a casa quando muda o período ou o número de pessoas; escolhido o plano, o cartão vira e confirma.
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { Badge } from "@ui/badge-clean";
import { SegmentedControl } from "./filtros.jsx";
import { ICONS } from "./icons.jsx";
import { formatNumber, getLocale, isRtl, t, useLocale } from "./i18n.jsx";
import { quieto } from "./movimento.js";
import { traco } from "./traco.js";

const junta = (...c) => c.filter(Boolean).join(" ");
const Desenho = ({ nome, size = 20, ...rest }) => (ICONS[nome] ? <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>{ICONS[nome]()}</svg> : null);
const centavos = (n) => Math.round(n * 100) / 100;

/** O que um plano custa por mês, neste período e com tantas pessoas, e o que o ano economiza. */
export function conta(plano, periodo, pessoas = 1) {
  const p = typeof plano.price === "number" ? { month: plano.price } : plano.price;
  if (!p) return null;
  const anual = periodo === "year" && p.year != null, um = anual ? p.year : p.month, ganha = anual && p.year < p.month;
  return { total: centavos(um * pessoas), anual, desconto: ganha ? 1 - p.year / p.month : 0, economia: ganha ? centavos((p.month - p.year) * 12 * pessoas) : 0 };
}
const formato = (moeda) => ({ style: "currency", currency: moeda, trailingZeroDisplay: "stripIfInteger" });

/** Separa o preço em símbolo, parte inteira (da direita para a esquerda) e centavos. */
export function casas(valor, moeda, idioma) {
  const partes = new Intl.NumberFormat(idioma, formato(moeda)).formatToParts(valor), junto = (...tipos) => partes.filter((p) => tipos.includes(p.type)).map((p) => p.value).join("");
  const onde = (tipo) => partes.findIndex((p) => p.type === tipo);
  return { simbolo: junto("currency"), antes: onde("currency") < onde("integer"), inteiro: [...junto("integer", "group")].reverse(), fracao: [...junto("decimal", "fraction")] };
}

// Uma casa que deixa de existir (R$ 100 vira R$ 95) fecha no lugar, em vez de sumir: as que já apareceram continuam na lista.
function useGuarda(lista) {
  const vistas = useRef([]), todas = lista.map((c) => ({ c })).concat(vistas.current.slice(lista.length).map(({ c }) => ({ c, fora: true })));
  useLayoutEffect(() => { vistas.current = todas; });
  return todas;
}
function Casa({ c, fora, ordem }) {
  const numero = /\d/.test(c);
  return (
    <span className="ob-preco__casa" data-fora={fora || undefined} style={{ "--ordem": ordem }}>
      {numero ? <span className="ob-preco__fita" style={{ "--n": Number(c) }}>{"0123456789".split("").map((n) => <i key={n}>{n}</i>)}</span> : <span className="ob-preco__fita"><i>{c}</i></span>}
    </span>
  );
}
function Valor({ valor, moeda }) {
  const { simbolo, antes, inteiro, fracao } = casas(valor, moeda, useLocale()), a = useGuarda(inteiro), b = useGuarda(fracao);
  const [pronto, setPronto] = useState(false);
  useEffect(() => setPronto(true), []);
  const s = <span className="ob-preco__simbolo">{simbolo}</span>;
  return (
    <span className="ob-preco__valor" dir="ltr" data-pronto={pronto || undefined}>
      {antes && s}
      <span className="ob-preco__casas">{a.map((x, i) => <Casa key={i} {...x} ordem={a.length - 1 - i} />).reverse()}</span>
      {b.length > 0 && <span className="ob-preco__casas ob-preco__casas--fracao">{b.map((x, i) => <Casa key={i} {...x} ordem={a.length + i} />)}</span>}
      {!antes && s}
    </span>
  );
}

// O mesmo controle deslizante do resto do sistema: a linha laranja no sulco e o botão com o ponto.
function Pessoas({ plano, valor, muda, preco }) {
  const trilho = useRef(null), motor = useRef(null), id = useId(), { min = 1, max, label } = plano.seats;
  useLayoutEffect(() => {
    const el = trilho.current, m = (motor.current = traco([el], () => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2, fim: 13 }), { direto: true }));
    const ro = new ResizeObserver(() => m.desenha());
    ro.observe(el);
    return () => { ro.disconnect(); m.fim(); };
  }, []);
  useLayoutEffect(() => { motor.current.vai((valor - min) / (max - min || 1)); }, [valor, min, max]);
  const quantas = t("aui.price.seatsCount", { count: valor });
  return (
    <div className="ob-preco__pessoas">
      <div className="ob-preco__linha"><label htmlFor={id}>{label ?? t("aui.price.seats")}</label><span data-mais={valor > min || undefined} aria-hidden="true">{quantas}</span></div>
      <span className="ob-regua">
        <span ref={trilho} className="ob-regua__trilho" aria-hidden="true" />
        <input id={id} className="ob-range" type="range" min={min} max={max} value={valor} aria-valuetext={`${quantas}, ${preco}`} onChange={(e) => muda(Number(e.target.value))} />
      </span>
    </div>
  );
}

// O círculo que fecha em volta do certo, atrás do cartão.
function Feito({ aberto }) {
  const ref = useRef(null), motor = useRef(null);
  useLayoutEffect(() => { const m = (motor.current = traco([ref.current], () => ({ raio: 59, grosso: 4, centro: 64 }))); m.desenha(); return () => m.fim(); }, []);
  useEffect(() => {
    if (!aberto) return motor.current.vai("nada");
    const id = setTimeout(() => motor.current?.vai("cheio"), quieto() ? 0 : 240);
    return () => clearTimeout(id);
  }, [aberto]);
  return (
    <span className="ob-preco__feito" aria-hidden="true">
      <span ref={ref} className="ob-anel" style={{ "--anel": "128px" }} />
      <span className="ob-preco__botao"><Desenho nome="check" size={34} /></span>
    </span>
  );
}

const SOME = { duration: 230, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)", fill: "forwards" }, VOLTA = { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const gira = (g) => ({ transform: `perspective(1100px) rotateY(${g}deg)` });

function Cartao({ plano, moeda, periodo, pessoas, mudaPessoas, escolhe, ocupado, verso, confirma, fundo }) {
  const ref = useRef(null), titulo = useRef(null), [mostra, setMostra] = useState(verso), primeira = useRef(true), tinhaFoco = useRef(false);
  const c = conta(plano, periodo, pessoas), por = t("aui.price.perMonth"), escreve = (n) => formatNumber(n, formato(moeda));
  const lido = c ? `${escreve(c.total)} ${t("aui.price.perMonthLong")}` : plano.priceLabel;
  // O cartão gira até ficar de lado, troca de face e termina a volta. A sombra continua vindo do mesmo canto.
  useLayoutEffect(() => {
    if (mostra === verso) return;
    const el = ref.current, troca = () => { tinhaFoco.current = el.contains(document.activeElement); setMostra(verso); };
    if (quieto() || !el.animate) return troca();
    const a = el.animate([gira(0), gira(90)], SOME), id = setTimeout(troca, SOME.duration);
    return () => { clearTimeout(id); a.cancel(); };
  }, [verso, mostra]);
  useLayoutEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    if (tinhaFoco.current) (mostra ? titulo.current : ref.current.querySelector(".ob-preco__acao button"))?.focus({ preventScroll: true });
    if (!quieto()) ref.current.animate?.([gira(-90), gira(0)], VOLTA);
  }, [mostra]);
  useLayoutEffect(() => { ref.current.inert = fundo; }, [fundo]); // direto no elemento: o React 18 não conhece `inert`
  const resumo = [c && c.total > 0 && t(c.anual ? "aui.price.billedYear" : "aui.price.billedMonth"), plano.seats && t("aui.price.seatsCount", { count: pessoas }), c ? escreve(c.total) + por : plano.priceLabel].filter(Boolean).join(" · ");
  const escolha = { plan: plano.id, period: c?.anual ? "year" : "month", seats: plano.seats ? pessoas : undefined, total: c?.total };
  return (
    <div ref={ref} className="ob-preco" data-verso={mostra || undefined} data-destaque={plano.featured || undefined}>
      <div className="ob-preco__face">
        <div className="ob-preco__topo">
          {plano.icon != null && <span className="ob-tile ob-preco__icone" aria-hidden="true">{typeof plano.icon === "string" ? <Desenho nome={plano.icon} /> : plano.icon}</span>}
          <div className="ob-preco__nome">
            <div className="ob-preco__titulo"><h3>{plano.name}</h3>{plano.badge != null && <Badge tone="info">{plano.badge}</Badge>}</div>
            {plano.description != null && <p>{plano.description}</p>}
          </div>
        </div>
        <div className="ob-preco__quanto">
          {c ? (
            <p className="ob-preco__conta">
              <span className="ob-oculto">{lido}</span>
              <span className="ob-preco__numero" aria-hidden="true"><Valor valor={c.total} moeda={moeda} /><span className="ob-preco__por">{por}</span></span>
              {c.desconto > 0 && <Badge tone="info" className="ob-preco__desconto">{t("aui.price.save", { percent: formatNumber(c.desconto, { style: "percent", maximumFractionDigits: 0 }) })}</Badge>}
            </p>
          ) : <p className="ob-preco__conta"><span className="ob-preco__combinar">{plano.priceLabel}</span></p>}
          <p className="ob-preco__nota">{plano.note ?? (c && c.total > 0 ? [t(c.anual ? "aui.price.billedYear" : "aui.price.billedMonth"), c.economia > 0 && t("aui.price.saves", { amount: escreve(c.economia) })].filter(Boolean).join(" · ") : null)}</p>
        </div>
        <div className="ob-preco__meio">
          {plano.seats && <Pessoas plano={plano} valor={pessoas} muda={mudaPessoas} preco={lido} />}
          {plano.text != null && <p>{plano.text}</p>}
        </div>
        <ul className="ob-preco__tem">
          {plano.features?.map((f, i) => <li key={i} style={{ "--i": i }}><span className="ob-preco__marca"><Desenho nome="check" size={12} strokeWidth="3" /></span><span>{f}</span></li>)}
        </ul>
        <div className="ob-preco__acao">
          {plano.action ?? <Button variant={plano.featured ? "primary" : "secondary"} size="lg" loading={ocupado} onClick={() => escolhe(escolha)}>{plano.chooseLabel ?? t("aui.price.choose", { plan: plano.name })}</Button>}
        </div>
      </div>
      <div className="ob-preco__face ob-preco__face--verso">
        <div className="ob-preco__fim">
          <Feito aberto={mostra} />
          <h3 ref={titulo} tabIndex={-1}>{confirma?.title ?? t("aui.price.welcome", { plan: plano.name })}</h3>
          <p>{confirma?.text ?? resumo}</p>
        </div>
        <div className="ob-preco__acao"><Button variant="secondary" size="lg" onClick={() => confirma.segue(escolha)}>{confirma?.label ?? t("aui.price.back")}</Button></div>
      </div>
    </div>
  );
}

// Um valor que a página pode guardar ou deixar com a peça.
function useValor(fora, inicio, avisa) {
  const [dentro, setDentro] = useState(inicio), agora = fora ?? dentro;
  return [agora, (v) => { if (v === agora) return; setDentro(v); avisa?.(v); }];
}

/** Os planos de um produto, com preço por mês ou por ano. Cabendo, ficam em fileira; senão, um à frente, e os outros se puxam de lado. */
export function PricingTable({ plans, currency, period, defaultPeriod = "month", onPeriodChange, plan, defaultPlan, onPlanChange, onChoose, confirmation, layout = "auto", className, style, "aria-label": nome }) {
  useLocale();
  const [periodo, setPeriodo] = useValor(period, defaultPeriod, onPeriodChange);
  const [frente, setFrente] = useValor(plan, defaultPlan ?? (plans.find((p) => p.featured) ?? plans[0])?.id, onPlanChange);
  const [pessoas, setPessoas] = useState({}), [ocupado, setOcupado] = useState(null), [feito, setFeito] = useState(null), [fila, setFila] = useState(null);
  const raiz = useRef(null), trilho = useRef(null), dedo = useRef(null), arrastou = useRef(false);
  const atual = Math.max(0, plans.findIndex((p) => p.id === frente)), temAno = plans.some((p) => p.price?.year != null);
  const vai = (i) => { const p = plans[Math.max(0, Math.min(plans.length - 1, i))]; if (!p) return; setFrente(p.id); if (feito !== null && feito !== p.id) setFeito(null); };

  // quem decide se é fileira é o CSS, pela largura da peça (--fila); aqui só se lê
  useLayoutEffect(() => {
    const le = () => setFila(getComputedStyle(trilho.current).getPropertyValue("--fila").trim() === "1"), ro = new ResizeObserver(le);
    le(); ro.observe(raiz.current);
    return () => ro.disconnect();
  }, [layout, plans.length]);

  const escolhe = async (escolha) => {
    if (ocupado !== null) return;
    setFrente(escolha.plan); setOcupado(escolha.plan);
    try { if (onChoose && (await onChoose(escolha)) !== false) setFeito(escolha.plan); } finally { setOcupado(null); }
  };

  const pega = (e) => {
    arrastou.current = false;
    if (fila || !e.isPrimary || e.button !== 0 || e.target.closest(".ob-regua")) return;
    dedo.current = { id: e.pointerId, x: e.clientX, y: e.clientY, passo: trilho.current.firstElementChild.offsetWidth * 0.8 * (isRtl(getLocale()) ? -1 : 1), anda: false, quanto: 0, v: 0, ux: e.clientX, ut: e.timeStamp };
  };
  const puxa = (e) => {
    const g = dedo.current, el = trilho.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.anda) {
      if (Math.abs(e.clientY - g.y) > 10 && Math.abs(dx) < 10) { dedo.current = null; return; }
      if (Math.abs(dx) < 8) return;
      g.anda = arrastou.current = true; el.dataset.arrasta = ""; e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (e.timeStamp > g.ut) { g.v = (e.clientX - g.ux) / (e.timeStamp - g.ut); g.ux = e.clientX; g.ut = e.timeStamp; }
    let q = dx / g.passo;
    const lim = q > 0 ? atual : plans.length - 1 - atual; // passou do último plano: resiste
    if (Math.abs(q) > lim) q = Math.sign(q) * (lim + (Math.abs(q) - lim) * 0.22);
    g.quanto = q;
    el.style.setProperty("--arrasto", q.toFixed(4));
  };
  const larga = (e) => {
    const g = dedo.current, el = trilho.current;
    if (!g || g.id !== e.pointerId) return;
    dedo.current = null;
    if (!g.anda) return;
    delete el.dataset.arrasta; el.style.setProperty("--arrasto", "0");
    const v = e.timeStamp - g.ut < 80 ? (g.v * Math.sign(g.passo)) : 0, passos = Math.round(g.quanto) || (Math.abs(g.quanto) > 0.25 || Math.abs(v) > 0.35 ? Math.sign(g.quanto) : 0);
    if (e.type === "pointerup" && passos) vai(atual - passos);
  };
  const tecla = (e) => {
    const lado = { ArrowRight: 1, ArrowLeft: -1 }[e.key] * (isRtl(getLocale()) ? -1 : 1), novo = e.key === "Home" ? 0 : e.key === "End" ? plans.length - 1 : atual + lado;
    if (Number.isNaN(novo) || !plans[novo]) return;
    e.preventDefault(); vai(novo); e.currentTarget.children[novo].focus();
  };
  const segue = (escolha) => { if (confirmation?.onContinue) confirmation.onContinue(escolha); else setFeito(null); };

  return (
    <section ref={raiz} className={junta("ob-precos", className)} style={style} data-layout={layout} data-planos={plans.length} aria-label={nome ?? t("aui.price.plans")}>
      {temAno && <div className="ob-precos__periodo"><SegmentedControl aria-label={t("aui.price.period")} variant="tray" size="md" value={periodo} onChange={setPeriodo} options={[{ value: "month", label: t("aui.price.month") }, { value: "year", label: t("aui.price.year") }]} /></div>}
      <div className="ob-precos__palco" onPointerDown={pega} onPointerMove={puxa} onPointerUp={larga} onPointerCancel={larga} onClickCapture={(e) => { if (arrastou.current) { arrastou.current = false; e.preventDefault(); e.stopPropagation(); } }}>
        <ul ref={trilho} className="ob-precos__trilho">
          {plans.map((p, i) => (
            <li key={p.id} className="ob-precos__item" data-frente={i === atual || undefined} style={{ "--d": i - atual, zIndex: plans.length - Math.abs(i - atual) }} onClick={fila === false && i !== atual ? () => vai(i) : undefined}>
              <Cartao plano={p} moeda={currency} periodo={periodo} pessoas={pessoas[p.id] ?? p.seats?.defaultValue ?? p.seats?.min ?? 1} mudaPessoas={(n) => setPessoas((x) => ({ ...x, [p.id]: n }))} escolhe={escolhe} ocupado={ocupado === p.id} verso={feito === p.id} confirma={{ ...confirmation, segue }} fundo={fila === false && i !== atual} />
            </li>
          ))}
        </ul>
      </div>
      {plans.length > 1 && (
        <div className="ob-precos__pontos" role="group" aria-label={t("aui.price.plans")} onKeyDown={tecla}>
          {plans.map((p, i) => <button key={p.id} type="button" aria-label={t("aui.price.go", { plan: p.name })} aria-current={i === atual || undefined} onClick={() => vai(i)}><i /></button>)}
        </div>
      )}
    </section>
  );
}
