// DockBar: as abas de baixo do app, com um botão que faz a barra crescer e mostrar o que se pode criar. Peça da Blipen UI,
// escrita aqui. As abas são as da TabItem; a barra e as opções são uma superfície só.
import { useEffect, useId, useRef, useState } from "react";
import { Abre, Sulco, classes, useFora, useValor } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";
import { quieto } from "./movimento.js";
import { TabItem } from "./pecas.jsx";

const CHEGA = 320; // ms: o sulco chega à opção, e só então a barra se recolhe

/** A barra de abas com o botão de criar ao lado. */
export function DockBar({ items, value, defaultValue, onChange, actions = [], label, actionsLabel, open, defaultOpen = false, onOpenChange, className, ...rest }) {
  useLocale();
  const [aba, setAba] = useValor(value, defaultValue ?? items[0]?.id, onChange), [aberto, setAberto] = useValor(open, defaultOpen, onOpenChange);
  const [mira, setMira] = useState(null), [toca, setToca] = useState(null), eu = useRef(null), mais = useRef(null), relogio = useRef(0), id = useId(), nome = actionsLabel ?? t("aui.dock.create");
  useEffect(() => () => clearTimeout(relogio.current), []);
  useEffect(() => { if (!aberto) { setMira(null); setToca(null); } }, [aberto]);
  const fecha = () => { clearTimeout(relogio.current); setAberto(false); };
  useFora(aberto, eu, (tecla) => { fecha(); if (tecla) mais.current?.focus(); });
  const faz = (x) => {
    if (toca !== null) return;
    setMira(x.id); setToca(x.id);
    relogio.current = setTimeout(() => { setAberto(false); mais.current?.focus({ preventScroll: true }); x.onSelect?.(); }, quieto() ? 0 : CHEGA);
  };
  const olha = (x) => { if (toca === null) setMira(x.id); };
  return (
    <div {...rest} ref={eu} className={classes("ob-doca", className)} data-abre={aberto || undefined}>
      <div className="ob-doca__barra">
        {actions.length > 0 && (
          <Abre aberto={aberto} id={id}>
            <div className="ob-doca__itens" role="group" aria-label={nome} onPointerLeave={() => { if (toca === null) setMira(null); }}>
              <Sulco funda={toca !== null} />
              {actions.map((x, i) => (
                <button key={x.id} type="button" data-uso={mira === x.id || undefined} data-toca={toca === x.id || undefined} style={{ "--i": i }} onPointerEnter={() => olha(x)} onPointerDown={() => olha(x)} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) olha(x); }} onClick={() => faz(x)}>
                  <span className="ob-doca__icone"><Desenho nome={x.icon} size={20} /></span><span><b>{x.label}</b>{x.description && <small>{x.description}</small>}</span>
                </button>
              ))}
            </div>
          </Abre>
        )}
        <nav className="ob-tabbar" aria-label={label}>
          {items.map(({ id: k, icon, label: texto, badge, ...x }) => <TabItem {...x} key={k} icon={icon} label={texto} badge={badge} current={k === aba} onClick={(e) => { x.onClick?.(e); setAba(k); if (aberto) fecha(); }} />)}
        </nav>
      </div>
      {actions.length > 0 && <button ref={mais} type="button" className="ob-doca__mais" aria-label={aberto ? t("aui.close") : nome} aria-expanded={aberto} aria-controls={id} onClick={() => (aberto ? fecha() : setAberto(true))}><Desenho nome="plus" size={24} /></button>}
    </div>
  );
}
