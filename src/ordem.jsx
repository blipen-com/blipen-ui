// ReorderList: uma lista em que a ordem importa, e se muda arrastando. Peça da Blipen UI, escrita aqui. Quem está no caminho
// abre espaço, e cada linha mostra o lugar em que ficaria.
import { useLayoutEffect, useRef, useState } from "react";
import { classes, limita } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";
import { quieto } from "./movimento.js";

export const muda = (l, de, para) => { const n = [...l], [x] = n.splice(de, 1); n.splice(para, 0, x); return n; };
/** O lugar em que a linha `de`, deslocada `dy`, cairia. `caixas` são [alto, altura] de cada uma, em ordem. */
export function lugar(caixas, de, dy) {
  const meio = ([y, h]) => y + h / 2, c = meio(caixas[de]) + dy;
  return caixas.filter((x, i) => i !== de && (i < de ? meio(x) <= c : meio(x) < c)).length;
}

/** Uma lista que se ordena com o dedo, o mouse ou as setas. */
export function ReorderList({ items, onChange, label, disabled = false, className, ...rest }) {
  useLocale();
  const [pega, setPega] = useState(null), [dy, setDy] = useState(0), [diz, setDiz] = useState(""), lista = useRef(null), g = useRef(null), antes = useRef(null), foco = useRef(null);
  const linhas = () => [...lista.current.children], de = pega === null ? -1 : items.findIndex((x) => x.id === pega), alvo = de < 0 ? -1 : lugar(g.current.caixas, de, dy);
  const guarda = () => { const y = lista.current.getBoundingClientRect().top; antes.current = new Map(linhas().map((li) => [li.dataset.id, li.getBoundingClientRect().top - y])); };
  // cada linha vai de onde estava na tela até o lugar novo
  useLayoutEffect(() => {
    const de = antes.current; antes.current = null;
    if (!de) return;
    const y = lista.current.getBoundingClientRect().top;
    if (foco.current !== null) { linhas().find((li) => li.dataset.id === foco.current)?.querySelector("button").focus({ preventScroll: true }); foco.current = null; }
    if (quieto()) return;
    for (const li of linhas()) {
      const d = de.get(li.dataset.id) - (li.getBoundingClientRect().top - y);
      if (Math.abs(d) > 0.5) li.animate?.([{ translate: `0 ${d}px` }, { translate: "0 0" }], { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    }
  });
  const vai = (id, para) => {
    const i = items.findIndex((x) => x.id === id);
    if (para < 0 || para >= items.length || i < 0) return;
    guarda(); foco.current = String(id);
    if (para === i) return;
    onChange?.(muda(items, i, para).map((x) => x.id)); setDiz(t("aui.order.at", { name: items[i].label, place: para + 1, total: items.length }));
  };
  const larga = (fica) => () => { if (pega === null) return; if (fica && de >= 0) vai(pega, alvo); else guarda(); setPega(null); setDy(0); };
  const alca = (x, i) => (disabled ? { disabled: true } : {
    onPointerDown: (e) => {
      if (e.button) return;
      e.preventDefault(); e.currentTarget.focus({ preventScroll: true }); e.currentTarget.setPointerCapture(e.pointerId);
      g.current = { y: e.clientY, caixas: linhas().map((li) => [li.offsetTop, li.offsetHeight]) }; setPega(x.id); setDy(0);
    },
    onPointerMove: (e) => { if (pega === x.id) { const c = g.current.caixas, [y, h] = c[de], [fy, fh] = c[c.length - 1]; setDy(limita(e.clientY - g.current.y, -y - 14, fy + fh - y - h + 14)); } },
    onPointerUp: larga(true), onPointerCancel: larga(false),
    onKeyDown: (e) => { if (e.key === "Escape") return larga(false)(); const d = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: items.length - 1 }[e.key]; if (d !== undefined) { e.preventDefault(); if (pega === null) vai(x.id, d); } },
  });
  const passo = de < 0 ? 0 : g.current.caixas[de][1] + (g.current.caixas.length > 1 ? g.current.caixas[1][0] - g.current.caixas[0][0] - g.current.caixas[0][1] : 0);
  return (
    <div {...rest} className={classes("ob-ordena", className)}>
      <ol ref={lista} role="list" aria-label={label} data-arrasta={pega !== null || undefined}>
        {items.map((x, i) => {
          const eu = pega === x.id, abre = de < 0 || eu ? 0 : i > de && i <= alvo ? -1 : i < de && i >= alvo ? 1 : 0, em = eu ? alvo : i + abre;
          return (
            <li key={x.id} data-id={x.id} data-pega={eu || undefined} style={de < 0 ? undefined : { transform: `translateY(${eu ? dy : abre * passo}px)` }}>
              <b className="ob-ordena__lugar ob-num" data-um={em === 0 || undefined}>{t("aui.order.place", { n: em + 1 })}</b>
              <span className="ob-ordena__texto"><b>{x.label}</b>{x.detail && <small>{x.detail}</small>}</span>
              <button type="button" className="ob-ordena__alca" aria-label={t("aui.order.move", { name: x.label, place: i + 1 })} {...alca(x, i)}><Desenho nome="grip" size={20} /></button>
            </li>
          );
        })}
      </ol>
      <span className="ob-sr" role="status">{diz}</span>
    </div>
  );
}
