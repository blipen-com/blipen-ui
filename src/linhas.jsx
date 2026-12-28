// RowActions: uma lista em que cada linha guarda as suas ações. Peça da Blipen UI, escrita aqui. Em "swipe" elas aparecem ao
// deslizar a linha; em "hold", em um menu, ao segurar. O que se apaga vira a resposta no lugar, com o Desfazer.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Redondo, classes, useApaga, useArrasta, useFora } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";

const VAO = 12, BOTAO = 44, SEGURA = 450;

export const Miolo = ({ item }) => <>{item.icon && <span className="ob-linhao__marca"><Desenho nome={item.icon} size={20} /></span>}<span className="ob-linhao__texto"><b>{item.title}</b>{item.detail && <small>{item.detail}</small>}</span></>;
// `outra`: há uma linha aberta. O toque em qualquer outra só a fecha
// quem usa leitor de tela não desliza nem segura: um botão só para ele abre as ações
const Outra = ({ item, onClick }) => <button type="button" className="ob-sr" tabIndex={-1} onClick={onClick}>{t("aui.row.actions", { name: item.title })}</button>;

function Desliza({ item, actions, aberta, outra, onAbre, onFaz, onToca }) {
  const eu = useRef(null), linha = useRef(null), arrastou = useRef(false), foca = useRef(false), [x, setX] = useState(null);
  const vao = actions.length * (BOTAO + VAO), base = aberta ? -vao : 0;
  const m = useArrasta({
    inicio: () => { arrastou.current = false; },
    anda: (dx) => { arrastou.current = true; const v = base + dx; setX(v > 0 ? v / 5 : v < -vao ? -vao + (v + vao) / 5 : v); },
    fim: (foi) => { if (foi) onAbre(x < (aberta ? -vao * 0.7 : -vao * 0.35)); setX(null); },
  });
  useEffect(() => { if (aberta && foca.current) eu.current.querySelector(".ob-desliza__fundo button")?.focus({ preventScroll: true }); foca.current = false; }, [aberta]);
  const mostra = () => { foca.current = true; onAbre(true); }, fecha = () => { onAbre(false); linha.current.focus({ preventScroll: true }); };
  return (
    <li ref={eu} className="ob-desliza" data-id={item.id} data-abre={aberta || undefined} data-solta={x === null || undefined} onKeyDown={(e) => { if (e.key === "ArrowLeft" && !aberta) mostra(); else if (aberta && (e.key === "ArrowRight" || e.key === "Escape")) fecha(); }}>
      <button ref={linha} type="button" className="ob-linhao" style={{ transform: `translateX(${x ?? base}px)` }} {...m} onClick={() => { if (arrastou.current) return void (arrastou.current = false); if (aberta) onAbre(false); else if (outra) onAbre(false); else if (onToca) onToca(); else onAbre(true); }}><Miolo item={item} /></button>
      <Outra item={item} onClick={mostra} />
      <div className="ob-desliza__fundo">{actions.map((a) => <Redondo key={a.id} rotulo={`${a.label}: ${item.title}`} title={a.label} tom={a.danger ? "ruim" : undefined} onClick={() => { onAbre(false); onFaz(a); }}><Desenho nome={a.icon} size={20} /></Redondo>)}</div>
    </li>
  );
}

function Menu({ actions, nome, onFaz, onFecha }) {
  const eu = useRef(null);
  useLayoutEffect(() => {
    const el = eu.current, li = el.parentElement, r = li.getBoundingClientRect(), alto = el.offsetHeight + 8, resto = li.parentElement.getBoundingClientRect().bottom - r.bottom;
    // abre para baixo; para cima quando sairia da tela ou passaria muito do fim da lista
    if (r.top > alto && (r.bottom + alto > innerHeight || (resto < alto && r.top - li.parentElement.getBoundingClientRect().top >= alto))) el.dataset.side = "top";
    el.querySelector("button").focus({ preventScroll: true });
  }, []);
  const tecla = (e) => {
    const l = [...eu.current.querySelectorAll("button")], i = l.indexOf(document.activeElement), k = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: l.length - 1 }[e.key];
    if (k !== undefined) { e.preventDefault(); l[(k + l.length) % l.length].focus(); } else if (e.key === "Tab") onFecha();
  };
  return (
    <div ref={eu} className="ob-menu ob-segura" role="menu" aria-label={nome} onKeyDown={tecla}>
      {actions.map((a) => <button key={a.id} type="button" role="menuitem" tabIndex={-1} data-tom={a.danger ? "ruim" : undefined} onPointerEnter={(e) => { if (e.pointerType === "mouse") e.currentTarget.focus({ preventScroll: true }); }} onClick={() => onFaz(a)}><span>{a.label}</span><Desenho nome={a.icon} size={18} /></button>)}
    </div>
  );
}
function Segura({ item, actions, aberta, outra, onAbre, onFaz, onToca }) {
  const linha = useRef(null), relogio = useRef(0), segurou = useRef(false), inicio = useRef([0, 0]), solta = () => clearTimeout(relogio.current);
  useEffect(() => solta, []);
  const abre = () => { solta(); onAbre(true); }, volta = () => linha.current?.focus({ preventScroll: true });
  return (
    <li data-id={item.id} data-eu={aberta || undefined} onKeyDown={(e) => { if (aberta && e.key === "Escape") { e.stopPropagation(); onAbre(false); volta(); } }}>
      <button ref={linha} type="button" className="ob-linhao" aria-haspopup="menu" aria-expanded={aberta}
        onPointerDown={(e) => { if (e.button) return; segurou.current = false; inicio.current = [e.clientX, e.clientY]; relogio.current = setTimeout(() => { segurou.current = true; abre(); }, SEGURA); }}
        onPointerMove={(e) => { if (Math.hypot(e.clientX - inicio.current[0], e.clientY - inicio.current[1]) > 8) solta(); }} onPointerUp={solta} onPointerLeave={solta} onPointerCancel={solta}
        onContextMenu={(e) => { e.preventDefault(); segurou.current = e.pointerType === "touch"; abre(); }} onKeyDown={(e) => { if (e.key === "ArrowLeft") abre(); }}
        onClick={() => { if (segurou.current) return void (segurou.current = false); if (aberta || outra) onAbre(false); else if (onToca) onToca(); else abre(); }}><Miolo item={item} /></button>
      <Outra item={item} onClick={abre} />
      {aberta && <Menu actions={actions} nome={t("aui.row.actions", { name: item.title })} onFecha={() => onAbre(false)} onFaz={(a) => { onAbre(false); if (!a.doneLabel) volta(); onFaz(a); }} />}
    </li>
  );
}

/** Uma lista com ações em cada linha, ao deslizar ou ao segurar. */
export function RowActions({ items, actions, variant = "swipe", onOpen, label, className, ...rest }) {
  useLocale();
  const [a, setA] = useState(null), lista = useRef(null), voltou = useRef(null), hold = variant === "hold";
  const apaga = useApaga({ aoVoltar: (id) => { voltou.current = id; } });
  useFora(a !== null, lista, () => setA(null));
  useEffect(() => { // desfeito: o foco volta para a linha, se ficou sem lugar
    if (voltou.current === null) return;
    if (document.activeElement === document.body) [...lista.current.children].find((li) => li.dataset.id === String(voltou.current))?.querySelector("button")?.focus({ preventScroll: true });
    voltou.current = null;
  });
  const faz = (item) => (acao) => {
    if (!acao.doneLabel) return void acao.onSelect?.(item);
    apaga.apaga(item.id, typeof acao.doneLabel === "function" ? acao.doneLabel(item) : acao.doneLabel, () => acao.onSelect?.(item));
  };
  const Linha = hold ? Segura : Desliza;
  return (
    <ul {...rest} ref={lista} role="list" aria-label={label} className={classes("ob-linhas", className)} data-foco={(hold && a !== null) || undefined}>
      {items.map((x) => apaga.linha(x.id) ?? <Linha key={x.id} item={x} actions={actions} aberta={a === x.id} outra={a !== null && a !== x.id} onAbre={(v) => setA(v ? x.id : null)} onFaz={faz(x)} onToca={onOpen && (() => onOpen(x))} />)}
    </ul>
  );
}
