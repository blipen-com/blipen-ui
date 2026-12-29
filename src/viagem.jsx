// SendFlight: um fio laranja leva o valor de onde ele está até quem recebe. Peça da Blipen UI, escrita aqui. Não desenha nada
// parada: procura, dentro dela, `data-flight="from"` e `data-flight="to"`. O AmountField e o PersonPicker já trazem os seus.
import { useEffect, useRef, useState } from "react";
import { classes } from "./gesto.jsx";
import { junta } from "./miudos.jsx";
import { quieto } from "./movimento.js";

const NS = "http://www.w3.org/2000/svg", VAI = "cubic-bezier(0.5, 0, 0.2, 1)", FOLGA = 6;
const LIGA = 420, RECOLHE = 340; // ms
// com a página parada pelo navegador a animação não termina: o relógio termina por ela
const acaba = (a, ms) => new Promise((ok) => { a.onfinish = a.oncancel = ok; setTimeout(ok, ms + 250); });

/** O caminho entre duas caixas, em curva: sai da borda de uma e chega à borda da outra, sem riscar nenhuma. */
export function caminho(de, para) {
  const meio = (r) => [r.left + r.width / 2, r.top + r.height / 2], [dx, dy] = meio(de), [px, py] = meio(para), n = (v) => +v.toFixed(1);
  const sobe = para.bottom <= de.top, desce = para.top >= de.bottom;
  if (sobe || desce) {
    const y1 = sobe ? de.top - FOLGA : de.bottom + FOLGA, y2 = sobe ? para.bottom + FOLGA : para.top - FOLGA, m = (y1 + y2) / 2;
    return `M${n(dx)} ${n(y1)}C${n(dx)} ${n(m)} ${n(px)} ${n(m)} ${n(px)} ${n(y2)}`;
  }
  const direita = px > dx, x1 = direita ? de.right + FOLGA : de.left - FOLGA, x2 = direita ? para.left - FOLGA : para.right + FOLGA, m = (x1 + x2) / 2;
  return `M${n(x1)} ${n(dy)}C${n(m)} ${n(dy)} ${n(m)} ${n(py)} ${n(x2)} ${n(py)}`;
}

/** Envolve o valor e quem recebe, e liga um ao outro quando `active` passa a ser verdadeiro. */
export function SendFlight({ active = false, onArrive, onEnd, className, children, ref, ...rest }) {
  const caixa = useRef(null), avisa = useRef({}), antes = useRef(active), [foi, setFoi] = useState(active);
  useEffect(() => { avisa.current = { onArrive, onEnd }; });
  useEffect(() => {
    if (!active) { antes.current = false; setFoi(false); return; }
    if (antes.current) return; // a tela já abriu com o valor entregue
    const c = caixa.current, de = c.querySelector('[data-flight="from"]'), para = c.querySelector('[data-flight="to"]');
    let vale = true, svg = null, some = null;
    const chega = () => { setFoi(true); avisa.current.onArrive?.(); }, fim = () => { antes.current = true; avisa.current.onEnd?.(); };
    if (!de || !para || quieto() || typeof c.animate !== "function") { chega(); fim(); return; }
    (async () => {
      const alvo = para.closest('[role="radio"]') ?? para, o = c.getBoundingClientRect(), dentro = (no) => { const r = no.getBoundingClientRect(); return { left: r.left - o.left, right: r.right - o.left, top: r.top - o.top, bottom: r.bottom - o.top, width: r.width, height: r.height }; };
      const linha = document.createElementNS(NS, "path");
      svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "ob-viagem__fio"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
      linha.setAttribute("d", caminho(dentro(de), dentro(alvo))); linha.setAttribute("pathLength", "1"); svg.append(linha); c.append(svg);
      some = de.animate([{ opacity: 1 }, { opacity: 0 }], { duration: LIGA, easing: "ease-in", fill: "forwards" });
      await acaba(linha.animate([{ strokeDasharray: "0 2" }, { strokeDasharray: "1 2" }], { duration: LIGA, easing: VAI, fill: "forwards" }), LIGA);
      if (!vale) return;
      chega();
      para.animate([{ scale: 1 }, { scale: 1.12, offset: 0.4 }, { scale: 1 }], { duration: 420, easing: "ease-out" });
      await acaba(linha.animate([{ strokeDasharray: "1 2", strokeDashoffset: 0 }, { strokeDasharray: "1 2", strokeDashoffset: -1 }], { duration: RECOLHE, easing: VAI, fill: "forwards" }), RECOLHE);
      if (!vale) return;
      svg.remove(); some.cancel(); fim();
    })();
    return () => { vale = false; svg?.remove(); some?.cancel(); };
  }, [active]);
  return <div {...rest} ref={junta(caixa, ref)} className={classes("ob-viagem", className)} data-vai={active || undefined} data-foi={foi || undefined}>{children}</div>;
}
