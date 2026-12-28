// O que as peças de app dividem: arrastar, fechar com um toque fora, o sulco que desliza até a escolha, o número que rola, a
// parte que se abre para baixo e a linha que vira a resposta do que foi apagado.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { t } from "./i18n.jsx";
import { quieto } from "./movimento.js";

export const limita = (n, de, ate) => Math.min(ate, Math.max(de, n));
export const classes = (...l) => l.filter(Boolean).join(" ");
/** `n` dentro da volta: -30 em 1440 é 1410. */
export const gira = (n, volta) => ((n % volta) + volta) % volta;

/** O valor de fora, se vier; senão, o de dentro. */
export function useValor(value, padrao, onChange) {
  const [dentro, setDentro] = useState(value ?? padrao), v = value !== undefined ? value : dentro;
  return [v, (novo) => { if (value === undefined) setDentro(novo); if (!Object.is(novo, v)) onChange?.(novo); }];
}

/** Arrastar com o dedo ou o mouse. Até 5px é um toque: `fim` diz se andou. */
export function useArrasta({ inicio, anda, fim }) {
  const p = useRef(null);
  const larga = (e) => { const q = p.current; p.current = null; if (q) fim?.(q.foi, e); };
  return {
    onPointerDown: (e) => { if (e.button) return; p.current = { x: e.clientX, y: e.clientY, id: e.pointerId, foi: false }; inicio?.(e); },
    onPointerMove: (e) => {
      const q = p.current;
      if (!q || q.id !== e.pointerId) return;
      const dx = e.clientX - q.x, dy = e.clientY - q.y;
      if (!q.foi && Math.hypot(dx, dy) < 5) return;
      if (!q.foi) { q.foi = true; try { e.currentTarget.setPointerCapture(q.id); } catch { /* o ponteiro já saiu */ } }
      anda?.(dx, dy, e);
    },
    onPointerUp: larga, onPointerCancel: larga,
  };
}

/** Fecha com Esc ou com um toque fora de `ref`. Com Esc, `fecha` recebe true. */
export function useFora(aberto, ref, fecha) {
  const f = useRef(fecha);
  useEffect(() => { f.current = fecha; });
  useEffect(() => {
    if (!aberto) return;
    const fora = (e) => { if (!ref.current?.contains(e.target)) f.current(false); }, tecla = (e) => { if (e.key === "Escape") f.current(true); };
    document.addEventListener("pointerdown", fora); document.addEventListener("keydown", tecla);
    return () => { document.removeEventListener("pointerdown", fora); document.removeEventListener("keydown", tecla); };
  }, [aberto, ref]);
}

/** A escolha desliza: um sulco só, que vai da opção antiga à que agora tem `data-uso`. Fica dentro da caixa das opções. */
export function Sulco({ como: E = "span", alvo = "[data-uso]", funda = true }) {
  const eu = useRef(null), acerta = useRef(null);
  useLayoutEffect(() => {
    const c = eu.current, pai = c.parentElement;
    acerta.current = () => {
      const a = pai.querySelector(alvo), novo = !c.hasAttribute("data-ve");
      if (!a) return c.removeAttribute("data-ve");
      if (novo) c.style.transition = "none";
      Object.assign(c.style, { left: a.offsetLeft + "px", top: a.offsetTop + "px", width: a.offsetWidth + "px", height: a.offsetHeight + "px" });
      if (novo) { void c.offsetWidth; c.style.transition = ""; }
      c.setAttribute("data-ve", "");
    };
    const ro = new ResizeObserver(() => acerta.current());
    ro.observe(pai);
    return () => ro.disconnect();
  }, [alvo]);
  useLayoutEffect(() => acerta.current());
  return <E ref={eu} className="ob-sulco" data-funda={funda || undefined} aria-hidden="true" />;
}

/** O que muda rola: para cima quando `v` cresce, para baixo quando diminui. Em `volta`, vale o caminho mais curto do círculo. */
export function Rola({ v, volta, chave, children }) {
  const no = useRef(null), antes = useRef(null), rolou = useRef(-1e9);
  useLayoutEffect(() => {
    const x = antes.current, el = no.current, agora = performance.now();
    antes.current = { v, chave, copia: el.cloneNode(true) };
    if (!x || x.chave === chave || quieto() || typeof el.animate !== "function" || agora - rolou.current < 90) return;
    rolou.current = agora;
    const y = (volta ? gira(v - x.v, volta) <= volta / 2 : v > x.v) ? 1 : -1, tempo = { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }, velho = x.copia;
    el.parentNode.querySelectorAll(":scope > [data-copia]").forEach((c) => c.remove());
    velho.setAttribute("data-copia", ""); velho.setAttribute("aria-hidden", "true"); el.parentNode.append(velho);
    const sai = velho.animate([{ opacity: 1, translate: "0 0", filter: "blur(0)" }, { opacity: 0, translate: `0 ${-55 * y}%`, filter: "blur(4px)" }], { ...tempo, fill: "forwards" });
    sai.onfinish = sai.oncancel = () => velho.remove();
    el.animate([{ opacity: 0, translate: `0 ${55 * y}%`, filter: "blur(4px)" }, { opacity: 1, translate: "0 0", filter: "blur(0)" }], tempo);
  }, [v, chave, volta]);
  return <span className="ob-rola ob-num"><span ref={no}>{children ?? chave}</span></span>;
}

/** Abre e fecha para baixo. Fechado, o que está dentro não aparece nem recebe foco. */
export const Abre = ({ aberto, className, children, ...resto }) => <div {...resto} className={classes("ob-abre", className)} data-abre={aberto || undefined}><div>{children}</div></div>;

/** O botão redondo, só com o ícone. */
export const Redondo = ({ rotulo, tom, className, children, ...resto }) => <button type="button" {...resto} className={classes("ob-redondo", className)} data-tom={tom} aria-label={rotulo}>{children}</button>;

const PRAZO = 6000, RECOLHE = 280;
/** A linha apagada diz o que houve, com o Desfazer. A contagem para com o ponteiro em cima ou o foco dentro. */
function Apagado({ como: E, diz, vai, onDesfaz, onVence }) {
  const eu = useRef(null), relogio = useRef(0), fim = useRef(0), resta = useRef(PRAZO), vence = useRef(onVence), [parado, setParado] = useState(false);
  useEffect(() => { vence.current = onVence; });
  const anda = () => { clearTimeout(relogio.current); fim.current = Date.now() + resta.current; relogio.current = setTimeout(() => vence.current(), resta.current); setParado(false); };
  const para = () => { clearTimeout(relogio.current); resta.current = Math.max(800, fim.current - Date.now()); setParado(true); };
  useEffect(() => {
    anda();
    // o botão que a pessoa apertou saiu da tela: o foco segue para o Desfazer, mas só para quem usa o teclado
    const b = eu.current.querySelector("button");
    b.focus({ preventScroll: true });
    if (!b.matches(":focus-visible") || document.documentElement.hasAttribute("data-ponteiro")) b.blur();
    return () => clearTimeout(relogio.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { eu.current.inert = Boolean(vai); if (vai) clearTimeout(relogio.current); }, [vai]);
  return (
    <E ref={eu} className="ob-apagado" data-parado={parado || undefined} data-vai={vai || undefined} onPointerEnter={para} onPointerLeave={anda} onFocus={(e) => { if (e.target.matches(":focus-visible")) para(); }} onBlur={() => { if (parado) anda(); }}>
      <span role="status">{diz}</span><Button size="sm" variant="secondary" onClick={onDesfaz}>{t("aui.ask.undo")}</Button><i aria-hidden="true" style={{ animationDuration: PRAZO + "ms" }} />
    </E>
  );
}

/**
 * Apagar com volta. A linha vira a resposta e `fim` só roda quando o prazo acaba, ou quando a lista sai da tela.
 * `apaga(id, diz, fim)` começa; `linha(id)` devolve a resposta no lugar da linha, ou nada.
 */
export function useApaga({ como = "li", aoVoltar } = {}) {
  const [fora, setFora] = useState([]), espera = useRef(new Map());
  const some = (id) => setFora((l) => l.filter((x) => x.id !== id));
  const faz = async (id) => { const fim = espera.current.get(id); espera.current.delete(id); try { await fim?.(); } catch { /* não deu: a linha volta */ } };
  useEffect(() => {
    const mapa = espera.current, tudo = () => { for (const id of [...mapa.keys()]) faz(id); };
    addEventListener("pagehide", tudo);
    return () => { removeEventListener("pagehide", tudo); tudo(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return {
    fora: (id) => fora.some((x) => x.id === id),
    apaga(id, diz, fim) { espera.current.set(id, fim); setFora((l) => [...l.filter((x) => x.id !== id), { id, diz }]); },
    linha(id) {
      const x = fora.find((y) => y.id === id);
      return x && <Apagado key={"fora" + id} como={como} diz={x.diz} vai={x.vai} onDesfaz={() => { espera.current.delete(id); some(id); aoVoltar?.(id); }}
        onVence={() => { setFora((l) => l.map((y) => (y.id === id ? { ...y, vai: true } : y))); setTimeout(() => faz(id).then(() => some(id)), quieto() ? 0 : RECOLHE); }} />;
    },
  };
}
