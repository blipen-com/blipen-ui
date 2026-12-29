// As peças da Blipen UI: os itens affectUI vestidos com o Relevo, e as que o Relevo acrescenta.
import { isValidElement, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button as AuiButton } from "@ui/button-clean";
import { IconButton as AuiIconButton } from "@ui/icon-button-clean";
import { Badge as AuiBadge } from "@ui/badge-clean";
import { Tooltip as AuiTooltip } from "@ui/tooltip-clean";
import { EmptyState as AuiEmptyState } from "@ui/empty-state-clean";
import { TextField as AuiTextField } from "@ui/text-field-clean";
import { TextArea as AuiTextArea } from "@ui/text-area-clean";
import { Select as SelectPeca } from "./select.jsx";
import { NumberInput as AuiNumberInput } from "@ui/number-input-clean";
import { TagInput as AuiTagInput } from "@ui/tag-input-clean";
import { FormField as AuiFormField } from "@ui/form-field-clean";
import { Checkbox as AuiCheckbox } from "@ui/checkbox-clean";
import { SegmentedControl } from "./filtros.jsx";
import { Switch } from "@ui/switch-clean";
import { ToggleGroup as AuiToggleGroup } from "@ui/toggle-group-clean";
import { TreeView as AuiTreeView } from "@ui/tree-view-clean";
import { ProgressTracker as AuiProgressTracker } from "@ui/progress-tracker-clean";
import { traco } from "./traco.js";
import { trocaTema, useEntraEmFoco } from "./movimento.js";
import { Desenho } from "./miudos.jsx";
import "./dica.js";
import "./foco.js";
import { ICONS, DESVIO } from "./icons.jsx";
import { t, useLocale, formatNumber } from "./i18n.jsx";
// @fim-da-cabeca
import { Children } from "react";
/** Ícone de linha do conjunto da Blipen UI, pelo nome. Decorativo: o rótulo ao lado diz o que é. */
export function Icon({ name, size = 16, ...rest }) {
  const glyph = ICONS[name];
  if (!glyph) return null;
  const [x, y] = DESVIO[name] ?? [0, 0];
  return (
    <svg key={name} width={size} height={size} viewBox={`${x} ${y} 24 24`} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      {glyph()}
    </svg>
  );
}
export const iconNames = Object.keys(ICONS);

// "blipen" é o símbolo da marca; qualquer outro texto é o nome de um ícone do conjunto.
const asIcon = (icon, size) => (icon === "blipen" ? <BlipenMark size={size ?? 14} /> : typeof icon === "string" ? <Icon name={icon} size={size} /> : icon);

const segura = (e) => { e.preventDefault(); e.stopPropagation(); };
/**
 * Button do affectUI. `icon` e `iconRight` aceitam também o nome de um ícone do conjunto.
 * Com `loading`, o giro do Relevo entra no lugar do ícone; o resto do estado ocupado é o do item.
 */
export function Button({ icon, iconRight, loading, onClick, ...rest }) {
  const ocupado = loading ? { "data-loading": true, "aria-busy": true, "aria-disabled": true } : null;
  return <AuiButton icon={loading && icon ? <Spinner size={18} /> : asIcon(icon)} iconRight={asIcon(iconRight)} onClick={loading ? segura : onClick} {...rest} {...ocupado} />;
}
/** IconButton do affectUI. `icon` aceita também o nome de um ícone do conjunto. */
export function IconButton({ icon, ...rest }) {
  return <AuiIconButton icon={asIcon(icon)} {...rest} />;
}
/**
 * Tooltip do affectUI. O item espera React 19, em que um componente recebe `ref` como prop. No React 18 a ref de
 * Button e IconButton se perde e a dica abriria no canto da tela; um invólucro nativo dá a ela onde se prender.
 */
export function Tooltip({ children, ...rest }) {
  // vindo de uma página do servidor (Next.js), o filho pode chegar embrulhado: toArray o abre
  const filho = isValidElement(children) ? children : Children.toArray(children)[0] ?? children;
  const solto = isValidElement(filho) && typeof filho.type !== "string";
  return <AuiTooltip {...rest}>{solto ? <span className="ob-dica">{filho}</span> : filho}</AuiTooltip>;
}
/** Badge do affectUI. `icon` aceita também o nome de um ícone do conjunto. */
export function Badge({ icon, ...rest }) {
  return <AuiBadge icon={asIcon(icon, 12)} {...rest} />;
}
/** EmptyState do affectUI. `icon` aceita também o nome de um ícone do conjunto. */
export function EmptyState({ icon, ...rest }) {
  return <AuiEmptyState icon={icon === undefined ? undefined : asIcon(icon, 20)} {...rest} />;
}
/** TextField do affectUI, com `prefixIcon` e `suffixIcon` (nome de ícone) além de `prefix` e `suffix`. */
const FECHA_GAVETA = 260;
const temTexto = (v) => v != null && typeof v !== "boolean" && v !== "";
/**
 * O erro dos campos abre uma gaveta embaixo da caixa (desenho em bundle.css). Quando o erro sai, o item da affectUI tira a
 * mensagem na hora; aqui ela fica mais um instante, para a gaveta fechar em vez de sumir. Com dica, a dica toma o lugar direto.
 */
function comGaveta(Campo) {
  return function CampoComGaveta(props) {
    const { error, hint, className } = props;
    const tem = temTexto(error), ultimo = useRef(null);
    const [antes, setAntes] = useState(tem), [fechando, setFechando] = useState(false);
    if (tem) ultimo.current = error;
    if (antes !== tem) { setAntes(tem); setFechando(antes && !tem && !error && !temTexto(hint)); }
    useEffect(() => {
      if (!fechando) return;
      const id = setTimeout(() => setFechando(false), FECHA_GAVETA);
      return () => clearTimeout(id);
    }, [fechando]);
    return <Campo {...props} error={fechando ? ultimo.current : error} className={[className, fechando && "ob-fechando"].filter(Boolean).join(" ") || undefined} />;
  };
}
const CampoTexto = comGaveta(AuiTextField);
export const TextArea = comGaveta(AuiTextArea);
export const Select = comGaveta(SelectPeca);
export const NumberInput = comGaveta(AuiNumberInput);
export const TagInput = comGaveta(AuiTagInput);
export const FormField = comGaveta(AuiFormField);
export const Checkbox = comGaveta(AuiCheckbox);

export function TextField({ prefixIcon, suffixIcon, prefix, suffix, ...rest }) {
  return <CampoTexto prefix={prefixIcon ? <Icon name={prefixIcon} /> : prefix} suffix={suffixIcon ? <Icon name={suffixIcon} /> : suffix} {...rest} />;
}

/**
 * ToggleGroup do affectUI. Na bandeja de escolha única o item troca a peça levantada de lugar sem movimento; aqui uma peça
 * só desliza de uma opção à outra, como no SegmentedControl. Sem opção ligada, ela recolhe onde está.
 */
export function ToggleGroup(props) {
  const ref = useRef(null);
  const desliza = props.type === "single" && props.variant === "tray";
  useLayoutEffect(() => {
    const grupo = ref.current?.querySelector(".ui-tglc");
    if (!desliza || !grupo) return;
    const peca = document.createElement("span");
    peca.className = "ob-peca"; peca.setAttribute("aria-hidden", "true");
    let antes = null;
    const poe = () => {
      const item = grupo.querySelector('.ui-tglc__item[aria-pressed="true"]');
      if (!item) { peca.dataset.fora = ""; antes = null; return; }
      const de = item.offsetLeft, ate = grupo.clientWidth - de - item.offsetWidth;
      // de nada para uma opção, a peça nasce no lugar; de uma opção para outra, a borda da frente sai primeiro
      peca.dataset.lado = antes === null ? "" : de > antes ? "direita" : de < antes ? "esquerda" : peca.dataset.lado;
      peca.style.left = de + "px"; peca.style.right = ate + "px";
      delete peca.dataset.fora;
      antes = de;
    };
    grupo.dataset.desliza = ""; grupo.append(peca); poe();
    const muda = new MutationObserver(poe), mede = new ResizeObserver(poe);
    muda.observe(grupo, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-pressed"] });
    mede.observe(grupo);
    return () => { muda.disconnect(); mede.disconnect(); peca.remove(); delete grupo.dataset.desliza; };
  }, [desliza]);
  return <span ref={ref} style={{ display: "contents" }}><AuiToggleGroup {...props} /></span>;
}

/** O símbolo do Blipen (B de três peças) na cor do texto. */
export function BlipenMark({ size = 16, ...rest }) {
  return (
    <svg viewBox="8 6 31.5 36" width={(size * 31.5) / 36} height={size} fill="currentColor" role="img" aria-label="Blipen" style={{ display: "block", flex: "none" }} {...rest}>
      <rect x="8" y="6" width="12" height="36" rx="3" />
      <path d="M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" opacity=".42" />
      <path d="M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z" />
    </svg>
  );
}

// As três peças do BlipenMark, das quais só se vê a sombra. O segundo desenho, com a sombra mais larga, é para até 24px.
const SOMBRAS = [
  ["12 10 31.5 36", "M12 42H17C18.66 42 20 40.66 20 39V10C21.66 10 23 11.34 23 13V43C23 44.66 21.66 46 20 46H15C13.34 46 12 44.66 12 43ZM27 22H30C34.42 22 38 18.42 38 14C38 12.83 37.75 11.71 37.29 10.71C40.07 11.96 42 14.76 42 18C42 22.11 38.9 25.5 34.91 25.95C33.74 25.34 32.41 25 31 25H27.27C27.1 24.71 27 24.36 27 24Z", "M27 42H31C35.69 42 39.5 38.19 39.5 33.5C39.5 32.19 39.2 30.94 38.67 29.83C41.53 31.2 43.5 34.12 43.5 37.5C43.5 42.19 39.69 46 35 46H29C27.9 46 27 45.1 27 44V42Z"],
  ["13 11 31.5 36", "M13 42H17C18.66 42 20 40.66 20 39V11C21.66 11 23 12.34 23 14V44C23 45.66 21.66 47 20 47H16C14.34 47 13 45.66 13 44ZM28 22H30C34.42 22 38 18.42 38 14C38 13.1 37.85 12.23 37.58 11.42C40.73 12.5 43 15.48 43 19C43 22.96 40.12 26.25 36.34 26.89C34.88 25.71 33.02 25 31 25H28Z", "M28 42H31C35.69 42 39.5 38.19 39.5 33.5C39.5 32.46 39.31 31.46 38.97 30.53C42.2 31.74 44.5 34.85 44.5 38.5C44.5 43.19 40.69 47 36 47H30C28.9 47 28 46.1 28 45V42Z"],
];
/** O logo da Blipen UI: o B da marca, da cor do fundo, visto só pela sombra. A tinta é a cor do texto. */
export function BlipenUiMark({ size = 16, ...rest }) {
  const [caixa, tinta, arco] = SOMBRAS[size > 24 ? 0 : 1];
  return (
    <svg viewBox={caixa} width={(size * 31.5) / 36} height={size} fill="currentColor" role="img" aria-label="Blipen UI" {...rest} style={{ display: "block", flex: "none", ...rest.style }}>
      <path d={tinta} />
      <path d={arco} style={{ fill: "var(--color-primary)" }} />
    </svg>
  );
}

/** A marca de um item: o ícone do site (`src`), o ícone da categoria (`icon`) ou a inicial. */
export function ItemMark({ initial, icon, src, size = "md" }) {
  const px = size === "lg" ? 30 : size === "sm" ? 18 : 22;
  const cls = "ob-tile ob-tile--mark" + (size !== "md" ? " ob-tile--" + size : "");
  return (
    <span className={cls} aria-hidden="true">
      {src ? <img src={src} alt="" width={px} height={px} /> : icon ? <Icon name={icon} size={px} /> : initial}
    </span>
  );
}

/** Liga o traço a um elemento: `monta(el)` diz onde e com que medida; a cada `destino` ele corre até lá. */
function useTraco(ref, destino, monta) {
  const motor = useRef(null);
  useLayoutEffect(() => {
    const m = (motor.current = monta(ref.current));
    const ro = new ResizeObserver(() => m.desenha());
    ro.observe(ref.current);
    return () => { ro.disconnect(); m.fim(); motor.current = null; };
  }, []);
  useLayoutEffect(() => { motor.current?.vai(destino); }, [destino]);
}

// O traço em círculo. `raio` é o do meio da linha.
function Anel({ destino, size, raio, grosso, classe = "", prende, chapado, ritmo }) {
  const ref = useRef(null);
  useTraco(ref, destino, (el) => traco([el], () => ({ raio, grosso, centro: size / 2 }), { prende, chapado, ritmo }));
  return <span ref={ref} className={"ob-anel " + classe} aria-hidden="true" style={{ "--anel": size + "px" }} />;
}

/** Algo em andamento, sem tempo previsto: o arco laranja corre num sulco redondo, igual ao das barras. */
export function Spinner({ size = 18, label, className, ...rest }) {
  return (
    <span {...rest} className={["ob-giro", className].filter(Boolean).join(" ")} {...(label ? { role: "status", "aria-label": label } : { "aria-hidden": true })}>
      <Anel key={size} destino="espera" size={size} raio={size * 0.36} grosso={Math.max(2, size * 0.11)} />
    </span>
  );
}

// A barra reta: sulco de 10px, linha de 4px.
const reta = (el) => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 });

/** Quanto já foi de uma tarefa. Sem `value`, espera: um trecho corre pelo sulco até o valor chegar. */
export function ProgressBar({ value, max = 100, label, valueText, showValue = true, hint, className, "aria-label": nome, ...rest }) {
  useLocale();
  const ref = useRef(null), id = useId();
  const teto = Number(max) > 0 ? Number(max) : 100;
  const espera = value == null || value === "" || Number.isNaN(Number(value));
  const parte = espera ? 0 : Math.max(0, Math.min(1, Number(value) / teto));
  const diz = valueText ?? formatNumber(parte, { style: "percent", maximumFractionDigits: 0 });
  useTraco(ref, espera ? "nada" : parte, (el) => traco([el], () => reta(el)));
  return (
    <div {...rest} className={["ob-barra", className].filter(Boolean).join(" ")} data-espera={espera || undefined}>
      {label != null && (
        <div className="ob-barra__topo">
          <span id={id}>{label}</span>
          {showValue && !espera && <span className="ob-barra__valor" aria-hidden="true">{diz}</span>}
        </div>
      )}
      <div
        ref={ref} className="ob-barra__trilho" role="progressbar" aria-label={label == null ? nome : undefined} aria-labelledby={label != null ? id : undefined}
        aria-valuemin={0} aria-valuemax={teto} aria-valuenow={espera ? undefined : Math.max(0, Math.min(teto, Number(value)))} aria-valuetext={espera ? undefined : String(diz)}
        aria-describedby={hint != null ? id + "-dica" : undefined}
      />
      {hint != null && <p id={id + "-dica"} className="ob-barra__dica">{hint}</p>}
    </div>
  );
}

/** ProgressTracker do affectUI, com o traço no lugar da barra lisa. */
export function ProgressTracker(props) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const barra = ref.current.querySelector(".ui-progressc__bar");
    const m = traco([barra], () => reta(barra));
    const vai = () => m.vai(Number(barra.getAttribute("aria-valuenow")) / (Number(barra.getAttribute("aria-valuemax")) || 1));
    vai();
    const mo = new MutationObserver(vai), ro = new ResizeObserver(() => m.desenha());
    mo.observe(barra, { attributes: true, attributeFilter: ["aria-valuenow", "aria-valuemax"] });
    ro.observe(barra);
    return () => { mo.disconnect(); ro.disconnect(); m.fim(); };
  }, []);
  return <div ref={ref} className="ob-etapas"><AuiProgressTracker {...props} /></div>;
}

/**
 * O mostrador: um sulco redondo com um botão no meio e um arco laranja.
 * Sem `value` é um botão (a digital): `state` "idle" · "reading" (o arco gira depressa) · "done" (fecha e vira um certo).
 * Com `value` é um medidor parado (a nota de segurança): o arco cobre value de max.
 */
export function Dial({ value, max = 100, caption, state = "idle", icon = "fingerprint", label, onClick }) {
  const gauge = value != null;
  const destino = gauge ? Math.min(1, Math.max(0, Number(value) / Number(max) || 0)) : state === "done" ? "cheio" : state === "reading" ? "espera" : "repouso";
  const anel = <Anel destino={destino} size={184} raio={80} grosso={4.6} classe="ob-anel--dial" />;
  if (gauge)
    return (
      <div className="ob-dial ob-dial--gauge" role="img" aria-label={label ?? value + " / " + max}>
        {anel}
        <span className="ob-dial__knob"><strong key={value}>{value}</strong>{caption ? <small>{caption}</small> : null}</span>
      </div>
    );
  return (
    <button type="button" className="ob-dial" data-state={state} aria-label={label} aria-busy={state === "reading" || undefined} onClick={onClick}>
      {anel}
      <span className="ob-dial__knob"><span className="ob-dial__icone"><Icon name={icon} size={44} /></span><span className="ob-dial__certo"><Icon name="check" size={44} /></span></span>
    </button>
  );
}

const RITMO_SEGUIR = [0.36, 0.72, 0.78]; // o anel do botão é mais rápido que o do mostrador

/**
 * O botão redondo de seguir, par do mostrador. `state` "idle" · "reading" (um arco gira em volta e a seta sai) ·
 * "done" (o arco fecha, espera um instante e se recolhe; a seta volta).
 */
export function NextButton({ state = "idle", icon = "arrow-right", label, onClick }) {
  const [solto, setSolto] = useState(true);
  useEffect(() => {
    if (state === "idle") return setSolto(true);
    setSolto(false);
    if (state !== "done") return;
    const id = setTimeout(() => setSolto(true), 1010);
    return () => clearTimeout(id);
  }, [state]);
  const livre = state === "idle" || (state === "done" && solto);
  return (
    <button type="button" className="ob-next" data-ocupado={livre ? undefined : ""} aria-label={label} aria-busy={state === "reading" || undefined} onClick={onClick}>
      <Anel chapado destino={livre ? "nada" : state === "done" ? "cheio" : "espera"} size={84} raio={40} grosso={3.4} classe="ob-anel--fora" prende ritmo={RITMO_SEGUIR} />
      <Icon name={icon} size={22} strokeWidth="2.2" />
    </button>
  );
}

/** Troca entre claro e escuro: a bolinha com o sol ou a lua desliza no sulco. */
/** `egg`: com um tema especial ligado, a mesma chave serve para desligá-lo. Fica ligada, com o ícone dele. */
export function ThemeSwitch({ theme = "light", label, onChange, egg }) {
  const dark = Boolean(egg) || theme === "dark";
  return (
    <button type="button" className="ob-theme" role="switch" aria-checked={dark} aria-label={label} onClick={(e) => onChange && trocaTema(() => onChange(dark ? "light" : "dark"), e.currentTarget)}>
      <span>{egg ? <Icon name={egg} size={14} strokeWidth="2.2" /> : <Icon name={dark ? "moon" : "sun"} size={14} strokeWidth="2.2" />}</span>
    </button>
  );
}

const MARCA = { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const semMovimento = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const ultimaMarca = new WeakMap();

// Cada opção tem a sua marca; a da nova escolha parte de onde a da antiga está na tela, mesmo no meio do caminho.
function useMarca(ref, atual, grupo) {
  useLayoutEffect(() => {
    const marca = ref.current;
    const dono = marca?.closest(grupo);
    if (!atual || !dono) return;
    const antes = ultimaMarca.get(dono);
    ultimaMarca.set(dono, marca);
    if (!antes || antes === marca || !antes.isConnected || semMovimento() || !marca.animate) return;
    const de = antes.getBoundingClientRect();
    antes.getAnimations?.().forEach((a) => a.cancel());
    const para = marca.getBoundingClientRect();
    if (!de.width || !para.width) return;
    const escala = para.width / marca.offsetWidth || 1; // a tela pode estar reduzida
    const x = (de.left - para.left) / escala, y = (de.top - para.top) / escala;
    marca.animate([{ transform: `translate(${x}px, ${y}px)`, width: de.width / escala + "px" }, { transform: "none", width: marca.offsetWidth + "px" }], MARCA);
  }, [atual]);
}

/** TreeView do affectUI. A linha escolhida é um sulco que desliza de uma linha à outra. */
export function TreeView(props) {
  const caixa = useRef(null), marca = useRef(null);
  useLayoutEffect(() => {
    const el = caixa.current, m = marca.current;
    let linha = null, topo = null;
    const acerta = () => {
      const nova = el.querySelector('[aria-selected="true"] > .ui-tvc__row');
      const visivel = nova && nova.offsetHeight > 0 && !nova.closest(".ui-tvc__fold:not([data-open])"); // some junto com o grupo que fecha
      m.dataset.visivel = visivel ? "sim" : "nao";
      if (!visivel) { linha = null; return; }
      const escala = el.getBoundingClientRect().width / el.offsetWidth || 1;
      const y = Math.round((nova.getBoundingClientRect().top - el.getBoundingClientRect().top) / escala);
      if (nova === linha && y === topo) return;
      // mudou a escolha: desliza. Só abriu ou fechou um grupo acima: acompanha a linha, sem atraso.
      const desliza = linha && nova !== linha;
      m.style.transitionProperty = desliza ? "" : "opacity";
      m.style.height = nova.offsetHeight + "px";
      m.style.transform = `translateY(${y}px)`;
      linha = nova; topo = y;
    };
    acerta();
    const mo = new MutationObserver(acerta);
    mo.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected", "data-open"] });
    const ro = new ResizeObserver(acerta);
    ro.observe(el);
    return () => { mo.disconnect(); ro.disconnect(); };
  }, []);
  return (
    <div ref={caixa} className="ob-arvore">
      <span ref={marca} className="ob-arvore__marca" aria-hidden="true" />
      <AuiTreeView {...props} />
    </div>
  );
}

/** Uma aba da barra de baixo do app mobile: ícone e rótulo. A aberta (`current`) afunda inteira, com os dois em laranja. */
export function TabItem({ icon, label, current = false, badge, onClick, ...rest }) {
  const marca = useRef(null);
  useMarca(marca, current, ".ob-tabbar, nav");
  return (
    <button type="button" className="ob-tab" aria-current={current ? "page" : undefined} onClick={onClick} {...rest}>
      <span ref={marca} className="ob-marca" aria-hidden="true" />
      <span className="ob-tab__icon">
        {typeof icon === "string" ? <Icon name={icon} size={20} /> : <Desenho nome={icon} size={20} />}
        {badge != null && badge !== "" && <span className="ob-tab__badge"><AuiBadge tone="warning" count={Number(badge)} /></span>}
      </span>
      <span className="ob-tab__label">{label}</span>
    </button>
  );
}

/** Item do menu lateral: ícone, rótulo e contagem. O lugar aberto (`current`) é a linha afundada. */
export function NavItem({ icon, label, count, current = false, href = "#", children, ...rest }) {
  const marca = useRef(null);
  useMarca(marca, current, "nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card");
  return (
    <a className="ob-nav" href={href} aria-current={current ? "page" : undefined} {...rest}>
      <span ref={marca} className="ob-marca" aria-hidden="true" />
      {icon && <Icon name={icon} />}
      <span className="ob-nav__label">{label ?? children}</span>
      {count != null && <span className="ob-nav__count">{count}</span>}
    </a>
  );
}

// Falso até o valor mudar pela primeira vez: o que já veio na página não entra de novo.
function useVezes(valor) {
  const [antes, setAntes] = useState(valor), [vezes, setVezes] = useState(0);
  if (antes !== valor) { setAntes(valor); setVezes(vezes + 1); }
  return vezes;
}
const useMudou = (valor) => useVezes(valor) > 0;

/**
 * O mostrador de uma permissão: o ícone dorme em cinza e acorda em laranja quando ela é dada. O sino toca, o alfinete cai,
 * a câmera fecha o obturador; outro ícone só cresce. Com `denied`, é o avesso: o ícone se cala e um risco o corta.
 * Com `done`, o traço fecha o círculo e o ícone vira um certo.
 * É só desenho: quem diz o estado em palavras é a `PermissionRow` ou o texto ao lado.
 */
export function PermissionDial({ icon = "bell", on = false, denied = false, count, done = false, className, ...rest }) {
  const mudou = useMudou(on), negada = denied && !on && !done, vezes = useVezes(negada);
  return (
    <span {...rest} className={["ob-dial ob-sinal", className].filter(Boolean).join(" ")} data-state={done ? "done" : "idle"} data-icone={icon} data-on={on || undefined} data-acorda={(on && mudou) || undefined} data-cala={(negada && vezes > 0) || undefined} aria-hidden="true">
      <Anel destino={done ? "cheio" : "nada"} size={184} raio={80} grosso={4.6} classe="ob-anel--dial" />
      <span className="ob-dial__knob">
        <span className="ob-sinal__luz" />
        {/* a chave refaz o ícone a cada resposta: negada de novo, mesmo na hora, ele se cala de novo */}
        <span className="ob-dial__icone"><Icon key={vezes} name={icon} size={44} />{negada && <svg key={"risco" + vezes} className="ob-sinal__risco" viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path d="M4.2 3.2 20.8 19.8" pathLength="1" /><path d="M3.5 3.5 20.5 20.5" pathLength="1" /></svg>}</span>
        <span className="ob-dial__certo"><Icon name="check" size={44} /></span>
        {icon === "pin" && <span className="ob-sinal__onda" />}
        {count != null && <span className="ob-sinal__conta">{count}</span>}
      </span>
    </span>
  );
}

/** Uma permissão com o seu estado em palavras e a chave. `busy`: o aparelho está perguntando à pessoa. */
export function PermissionRow({ icon, label, allowed = false, busy = false, disabled, allowedText, notAllowedText, onChange, className, ...rest }) {
  useLocale();
  const texto = busy ? t("aui.perm.waiting") : allowed ? allowedText ?? t("aui.perm.allowed") : notAllowedText ?? t("aui.perm.notAllowed");
  const mudou = useMudou(texto);
  return (
    <div {...rest} className={["ob-permissao", className].filter(Boolean).join(" ")} data-allowed={allowed || undefined} data-disabled={disabled || undefined}>
      {icon && <Icon name={icon} size={18} />}
      <Switch placement="end" label={label} description={<span key={texto} className="ob-permissao__estado" data-entra={mudou || undefined}>{texto}</span>} checked={allowed} disabled={disabled} aria-busy={busy || undefined} onChange={(e) => !busy && onChange?.(e.target.checked)} />
    </div>
  );
}

/** Em que etapa a pessoa está, em pontos. O da vez se estica em laranja. `step` começa em 1. */
export function StepDots({ step = 1, total, className, ...rest }) {
  useLocale();
  return (
    <span role="img" aria-label={t("aui.step", { step, total })} {...rest} className={["ob-pontos", className].filter(Boolean).join(" ")}>
      {Array.from({ length: total }, (_, i) => <i key={i} data-atual={i + 1 === step || undefined} />)}
    </span>
  );
}

/**
 * Pede as permissões uma a uma e termina com o resumo do que foi permitido. `onRequest(id)` é onde o app faz o pedido de
 * verdade ao aparelho: a chave só liga se ele devolver true. Seguir sem permitir é sempre possível.
 */
export function PermissionFlow({ steps, granted, defaultGranted = [], defaultStep = 1, onChange, onRequest, onSkip, onDone, doneTitle, doneText, className, style, "aria-label": nome }) {
  useLocale();
  const total = steps.length;
  const [dentro, setDentro] = useState(defaultGranted), [etapa, setEtapa] = useState(defaultStep), [pedindo, setPedindo] = useState([]), [negadas, setNegadas] = useState([]);
  const dadas = granted ?? dentro, ultimas = useRef(dadas), pedidos = useRef(new Set());
  useLayoutEffect(() => { ultimas.current = dadas; }, [dadas]);
  const vez = Math.max(1, Math.min(total + 1, etapa)), fim = vez > total, mudou = useMudou(vez);

  const grava = (id, sim) => {
    const novas = ultimas.current.filter((x) => x !== id).concat(sim ? id : []);
    if (granted === undefined) { ultimas.current = novas; setDentro(novas); }
    onChange?.(novas);
  };
  const muda = async (id, sim) => {
    if (!sim || !onRequest) return grava(id, sim);
    if (pedidos.current.has(id)) return;
    pedidos.current.add(id); setPedindo([...pedidos.current]); setNegadas((n) => n.filter((x) => x !== id));
    let deixou = false;
    try { deixou = (await onRequest(id)) === true; } catch {} // pedido que falha é o mesmo que não permitido
    pedidos.current.delete(id); setPedindo([...pedidos.current]);
    if (deixou) grava(id, true); else setNegadas((n) => [...n, id]);
  };

  const titulo = fim ? doneTitle ?? t("aui.perm.allSet") : steps[vez - 1].title, onde = fim ? t("aui.perm.done") : t("aui.step", { step: vez, total });
  return (
    <section className={["ob-fluxo", className].filter(Boolean).join(" ")} aria-label={nome ?? t("aui.perm.label")} style={{ ...style, "--passo": vez - 1 }}>
      <div className="ob-fluxo__topo">
        <span key={onde} className="ob-fluxo__conta" data-entra={mudou || undefined} aria-hidden="true">{onde}</span>
        <span className="ob-sr" role="status">{onde + ". "}{titulo}</span>
        {onSkip && !fim && <Button variant="ghost" size="sm" onClick={() => onSkip(dadas)}>{t("aui.perm.skip")}</Button>}
      </div>
      <div className="ob-fluxo__trilho">
        {steps.map((s, i) => (
          <div key={s.id} className="ob-fluxo__etapa" data-fora={i !== vez - 1 || undefined}>
            <PermissionDial icon={s.icon} on={dadas.includes(s.id)} denied={negadas.includes(s.id)} count={s.count} />
            <div className="ob-fluxo__texto"><h2 className="text-heading">{s.title}</h2>{s.text != null && <p>{s.text}</p>}</div>
            <PermissionRow icon={s.icon} label={s.label} allowed={dadas.includes(s.id)} busy={pedindo.includes(s.id)} onChange={(sim) => muda(s.id, sim)} />
          </div>
        ))}
        <div className="ob-fluxo__etapa" data-fora={!fim || undefined}>
          <PermissionDial done={fim} />
          <div className="ob-fluxo__texto"><h2 className="text-heading">{doneTitle ?? t("aui.perm.allSet")}</h2>{doneText != null && <p>{doneText}</p>}</div>
          <ul className="ob-fluxo__resumo" data-entra={(fim && mudou) || undefined}>
            {steps.map((s, i) => {
              const sim = dadas.includes(s.id);
              return (
                <li key={s.id} data-allowed={sim || undefined} style={{ "--i": i }}>
                  <Icon name={s.icon} size={20} />
                  <span className="ob-sr">{s.label}: {t(sim ? "aui.perm.allowed" : "aui.perm.notAllowed")}</span>
                  {sim && <span className="ob-fluxo__certo"><Icon name="check" size={12} strokeWidth="2.6" /></span>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="ob-fluxo__pe">
        {!fim && <StepDots step={vez} total={total} aria-hidden="true" />}
        {(!fim || onDone) && <NextButton label={t(fim ? "aui.perm.finish" : "aui.perm.next")} onClick={() => (fim ? onDone(dadas) : setEtapa(vez + 1))} />}
      </div>
    </section>
  );
}

export { t, setLocale, getLocale, getLocales, addMessages, matchLocale, isRtl, formatNumber, useLocale, LocaleRoot } from "./i18n.jsx";
