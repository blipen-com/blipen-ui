// Select da Blipen UI: o campo se abre e vira a própria lista, uma peça só. Mesmo contrato do select-clean do affectUI
// (propriedades, teclado, leitor de tela, camada de cima); muda o desenho e o tempo: ao escolher, a marca laranja corre pelo
// trilho até a opção e só então a peça fecha.
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { t, useLocale } from "./i18n.jsx";
import { quieto } from "./movimento.js";

const TAMANHOS = ["sm", "md", "lg"];
const temTexto = (v) => v != null && typeof v !== "boolean" && v !== "";
const ABRE = 340, FECHA = 240, CORRE = 360; // ms: abrir, fechar e a marca chegar na opção
const CURVA = "cubic-bezier(0.3, 0.8, 0.3, 1)";
const MARCA = 24, BORDA = 8, TETO = 300; // altura da marca, folga até a borda da janela, altura máxima da lista

const Seta = () => (
  <span className="ui-selc__chevron" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="m7 9.500 5 5 5-5" /></svg>
  </span>
);

export function Select({ options: lista, value: deFora, defaultValue = null, onChange, placeholder, label, hint, error, optional = false, size = "md", disabled = false, name, required, id, className, "aria-label": nome, ref }) {
  useLocale();
  const options = Array.isArray(lista) ? lista : [];
  const base = useId();
  const idCampo = id ?? base + "-trigger", idLista = base + "-list", idRotulo = base + "-label", idAviso = base + "-message";
  const idOpcao = (i) => base + "-option-" + i;
  const dica = placeholder ?? t("aui.choose");

  const [proprio, setProprio] = useState(defaultValue);
  const value = deFora !== undefined ? deFora : proprio;
  const escolhida = options.findIndex((o) => o.value === value);
  const atual = options[escolhida] ?? null;

  const [aberto, setAberto] = useState(false);
  const [saindo, setSaindo] = useState(false);
  const [ativa, setAtiva] = useState(-1);
  const [lugar, setLugar] = useState(null);
  const [marca, setMarca] = useState(null);
  const [luz, setLuz] = useState(null);

  const campo = useRef(null), peca = useRef(null), rola = useRef(null);
  const letras = useRef({ texto: "", em: 0 });
  const espera = useRef(0), anima = useRef(null);

  const invalido = Boolean(error);
  const aviso = temTexto(error) ? error : temTexto(hint) ? hint : null;
  const vale = (i) => i >= 0 && i < options.length && !options[i].disabled;
  const anda = (de, passo) => { for (let i = de + passo; i >= 0 && i < options.length; i += passo) if (vale(i)) return i; return de; };
  const primeira = () => anda(-1, 1), ultima = () => { const i = anda(options.length, -1); return i === options.length ? -1 : i; };

  const abre = () => {
    if (disabled || !options.length) return;
    clearTimeout(espera.current);
    if (saindo) { anima.current?.cancel(); setLugar(null); }
    setSaindo(false);
    setAtiva(vale(escolhida) ? escolhida : primeira());
    setAberto(true);
  };
  const some = () => { if (anima.current) anima.current.onfinish = null; clearTimeout(espera.current); setAberto(false); setSaindo(false); setLugar(null); setLuz(null); setMarca(null); };
  const fecha = (volta = true) => {
    clearTimeout(espera.current);
    if (volta) campo.current?.focus({ preventScroll: true });
    const el = peca.current;
    if (!el || quieto()) return some();
    setSaindo(true);
    const de = el.offsetHeight;
    anima.current?.cancel();
    anima.current = el.animate([{ height: de + "px" }, { height: campo.current.offsetHeight + "px" }], { duration: FECHA, easing: CURVA, fill: "forwards" });
    anima.current.onfinish = some;
    espera.current = setTimeout(some, FECHA * 2.5); // se o navegador parar a animação, a peça some mesmo assim
  };
  const escolhe = (i) => {
    if (!vale(i) || saindo) return;
    const o = options[i], mudou = o.value !== value;
    if (deFora === undefined) setProprio(o.value);
    if (mudou) onChange?.(o.value, o);
    if (!aberto) return;
    setAtiva(i);
    campo.current?.focus({ preventScroll: true });
    clearTimeout(espera.current);
    if (!mudou || quieto()) return fecha();
    espera.current = setTimeout(fecha, CORRE);
  };
  useEffect(() => () => clearTimeout(espera.current), []);

  // A peça cobre o campo e cresce para baixo; para cima quando embaixo não cabe. O limite é a janela ou, num aparelho
  // desenhado dentro da página ([data-janela]), a tela dele. Tudo em medidas do campo, que pode estar reduzido por `zoom`.
  const mede = (assentou = false) => {
    const c = campo.current, el = peca.current;
    if (!c || !el) return;
    const k = c.currentCSSZoom ?? 1, j = c.closest("[data-janela]")?.getBoundingClientRect();
    const emCampo = (q) => ({ top: q.top / k, bottom: q.bottom / k, left: q.left / k, right: q.right / k });
    const r = { ...emCampo(c.getBoundingClientRect()), width: c.offsetWidth, height: c.offsetHeight };
    const tela = emCampo({ top: Math.max(0, j?.top ?? 0), bottom: Math.min(window.innerHeight, j?.bottom ?? Infinity), left: Math.max(0, j?.left ?? 0), right: Math.min(window.innerWidth, j?.right ?? Infinity) });
    const cheia = r.height + rola.current.scrollHeight;
    const baixo = tela.bottom - r.top - BORDA, cima = r.bottom - tela.top - BORDA;
    const sobe = baixo < Math.min(cheia, r.height + 160) && cima > baixo;
    const width = Math.max(r.width, 180);
    const height = Math.min(cheia, r.height + TETO, Math.max(r.height + 120, sobe ? cima : baixo));
    setLugar((antes) => ({
      sobe, width, height, rosto: r.height,
      // a barra de rolagem só existe em lista longa, e só depois que a peça terminou de abrir
      rolavel: cheia > height + 1 && (assentou || quieto() || Boolean(antes?.rolavel)),
      // sem espaço à direita, a peça encosta no fim do campo e cresce para o outro lado
      left: Math.max(tela.left + BORDA, r.left + width <= tela.right - BORDA ? r.left : Math.min(r.right, tela.right - BORDA) - width),
      ...(sobe ? { bottom: window.innerHeight / k - r.bottom } : { top: r.top }),
    }));
  };
  useLayoutEffect(() => {
    if (!aberto || saindo) return;
    const el = peca.current;
    // camada de cima: nenhum recorte corta a peça
    if (el && "showPopover" in el && !el.matches(":popover-open")) el.showPopover();
    mede();
    const deNovo = (e) => { if (!(e?.target instanceof Node && el?.contains(e.target))) mede(); };
    window.addEventListener("resize", deNovo);
    window.addEventListener("scroll", deNovo, true);
    return () => {
      window.removeEventListener("resize", deNovo);
      window.removeEventListener("scroll", deNovo, true);
    };
  }, [aberto, saindo]);
  const pronta = Boolean(lugar);
  useLayoutEffect(() => {
    if (!aberto || !pronta || quieto()) return;
    anima.current = peca.current.animate([{ height: lugar.rosto + "px" }, { height: lugar.height + "px" }], { duration: ABRE, easing: CURVA });
    // o diálogo ou a folha em volta pode ainda estar entrando: confere o lugar quando tudo assenta
    const z = setTimeout(() => mede(true), ABRE);
    return () => clearTimeout(z);
  }, [aberto, pronta]);

  // Toque fora fecha, sem puxar o foco de volta
  useEffect(() => {
    if (!aberto) return;
    const toque = (e) => { if (!campo.current?.contains(e.target) && !peca.current?.contains(e.target)) fecha(false); };
    document.addEventListener("pointerdown", toque, true);
    return () => document.removeEventListener("pointerdown", toque, true);
  }, [aberto]);

  // A marca laranja vai até a opção escolhida; o relevo acompanha a opção em foco
  useLayoutEffect(() => {
    if (!aberto) return;
    const linha = (i) => rola.current?.querySelector(`[data-index="${i}"]`);
    const m = linha(escolhida), a = linha(ativa);
    if (m) setMarca(m.offsetTop + (m.offsetHeight - MARCA) / 2);
    setLuz(a ? { top: a.offsetTop, height: a.offsetHeight } : null);
    // conta com a altura final, não com a do meio da abertura
    const r = rola.current, h = lugar ? lugar.height - lugar.rosto : 0;
    if (a && h) {
      if (a.offsetTop < r.scrollTop) r.scrollTop = a.offsetTop - 2;
      else if (a.offsetTop + a.offsetHeight > r.scrollTop + h) r.scrollTop = a.offsetTop + a.offsetHeight - h + 10;
    }
  }, [aberto, pronta, ativa, escolhida]);

  // Digitar letras pula para a próxima opção que começa com elas, como no select do navegador
  const digita = (tecla) => {
    const agora = Date.now(), l = letras.current;
    l.texto = agora - l.em > 700 ? tecla : l.texto + tecla; l.em = agora;
    const q = l.texto.toLowerCase(), de = aberto ? ativa : escolhida, n = options.length;
    for (let k = 0; k < n; k++) {
      const i = (k + de + (q.length === 1 ? 1 : 0) + n) % n;
      if (vale(i) && String(options[i].label).toLowerCase().startsWith(q)) return aberto ? setAtiva(i) : escolhe(i);
    }
  };
  const naTecla = (e) => {
    if (disabled) return;
    const letra = e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey;
    if (!aberto || saindo) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); abre(); } else if (letra) digita(e.key);
      return;
    }
    const vai = { ArrowDown: () => setAtiva((a) => anda(a, 1)), ArrowUp: () => setAtiva((a) => anda(a, -1)), Home: () => setAtiva(primeira()), PageUp: () => setAtiva(primeira()), End: () => setAtiva(ultima()), PageDown: () => setAtiva(ultima()), Enter: () => escolhe(ativa), Escape: () => { e.stopPropagation(); fecha(); } }[e.key];
    if (vai) { e.preventDefault(); vai(); }
    else if (e.key === " ") { e.preventDefault(); if (Date.now() - letras.current.em < 700) digita(" "); else escolhe(ativa); }
    else if (e.key === "Tab") fecha(false);
    else if (letra) digita(e.key);
  };

  const rosto = (
    <>
      {atual?.icon && <span className="ui-selc__icon" aria-hidden="true">{atual.icon}</span>}
      <span className="ui-selc__value" data-empty={atual ? undefined : ""} title={typeof atual?.label === "string" ? atual.label : undefined}>{atual ? atual.label : dica}</span>
      <Seta />
    </>
  );
  return (
    <div className={["ui-selc", className].filter(Boolean).join(" ")} data-size={TAMANHOS.includes(size) ? size : "md"} data-open={(aberto && !saindo) || undefined} data-invalid={invalido || undefined} data-disabled={disabled || undefined}>
      {label != null && (
        <div className="ui-selc__head">
          <label className="ui-selc__label" id={idRotulo} htmlFor={idCampo}>{label}</label>
          {optional && <span className="ui-selc__optional">{t("aui.optional")}</span>}
        </div>
      )}
      <button
        ref={(el) => { campo.current = el; if (typeof ref === "function") ref(el); else if (ref) ref.current = el; }}
        id={idCampo} type="button" className="ui-selc__trigger" role="combobox" aria-haspopup="listbox" aria-expanded={aberto && !saindo} aria-controls={idLista}
        aria-activedescendant={aberto && ativa >= 0 ? idOpcao(ativa) : undefined} aria-label={nome} aria-labelledby={nome ? undefined : label != null ? idRotulo + " " + idCampo : undefined}
        aria-describedby={aviso ? idAviso : undefined} aria-invalid={invalido || undefined} aria-required={required || undefined} disabled={disabled}
        onClick={() => (aberto && !saindo ? fecha() : abre())} onKeyDown={naTecla}
      >
        {rosto}
      </button>
      {name && <input type="hidden" name={name} value={value ?? ""} />}
      {aberto && (
        <div ref={peca} className="ui-selc__list" popover="manual" data-up={lugar?.sobe || undefined} data-saindo={saindo || undefined} data-rolavel={(lugar?.rolavel && !saindo) || undefined}
          style={lugar ? { top: lugar.top, bottom: lugar.bottom, left: lugar.left, width: lugar.width, height: lugar.height } : { visibility: "hidden" }} onPointerDown={(e) => e.preventDefault()}>
          <div className="ui-selc__rosto" aria-hidden="true" style={{ height: lugar?.rosto }} onClick={() => fecha()}>{rosto}</div>
          <div ref={rola} className="ui-selc__rola" id={idLista} role="listbox" aria-labelledby={label != null ? idRotulo : undefined} aria-label={label == null ? nome ?? dica : undefined}>
            <span className="ui-selc__corpo" role="presentation">
              <span className="ui-selc__trilho" aria-hidden="true" />
              <span className="ui-selc__marca" aria-hidden="true" data-fora={marca === null || escolhida < 0 || undefined} style={{ height: MARCA, transform: `translateY(${marca ?? 0}px)` }} />
              {luz && <span className="ui-selc__glow" aria-hidden="true" style={{ transform: `translateY(${luz.top}px)`, height: luz.height }} />}
              {options.map((o, i) => (
                <span key={o.value} id={idOpcao(i)} className="ui-selc__option" role="option" data-index={i} aria-selected={i === escolhida} aria-disabled={o.disabled || undefined}
                  onPointerMove={() => vale(i) && !saindo && i !== ativa && setAtiva(i)} onClick={() => escolhe(i)}>
                  {o.icon && <span className="ui-selc__icon" aria-hidden="true">{o.icon}</span>}
                  <span className="ui-selc__text">
                    <span className="ui-selc__option-label">{o.label}</span>
                    {o.description && <span className="ui-selc__option-hint">{o.description}</span>}
                  </span>
                </span>
              ))}
            </span>
          </div>
        </div>
      )}
      {aviso && <p className="ui-selc__message" id={idAviso} key={temTexto(error) ? "error" : "hint"} aria-live={temTexto(error) ? "polite" : undefined}>{aviso}</p>}
    </div>
  );
}
