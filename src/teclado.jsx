// Keypad: o teclado numérico na tela, para PIN e código. Peça da Blipen UI, escrita aqui; não vem de item affectUI.
// O dígito entra quando o dedo encosta, como no teclado do aparelho: quem digita com dois polegares encosta em uma tecla
// antes de soltar a outra, e nesse caso o navegador não manda o clique. O clique sozinho é do teclado e do leitor de tela.
import { useEffect, useState } from "react";
import { ICONS } from "./icons.jsx";
import { t, useLocale } from "./i18n.jsx";

const LETRAS = { 2: "ABC", 3: "DEF", 4: "GHI", 5: "JKL", 6: "MNO", 7: "PQRS", 8: "TUV", 9: "WXYZ" };
const FUNDO = 140;               // ms: um toque rápido também afunda a tecla por esse tempo
const SEGURA = 450, REPETE = 80; // ms: segurar o apagar continua apagando
const PASSO = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
const Desenho = ({ nome }) => <svg className="ob-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{ICONS[nome]()}</svg>;

const sobem = new WeakMap(); // tecla -> quando desceu e o relógio que a solta
function afunda(no) {
  clearTimeout(sobem.get(no)?.relogio);
  sobem.set(no, { desde: performance.now() });
  no.dataset.funda = "";
}
function sobe(no) {
  const s = sobem.get(no);
  if (s) s.relogio = setTimeout(() => { delete no.dataset.funda; }, Math.max(0, FUNDO - (performance.now() - s.desde)));
}

/** Teclado numérico na tela. O valor é texto: "0482" continua com o zero. */
export function Keypad({ value, defaultValue = "", onChange, length, onComplete, letters = true, action, disabled = false, className, ...resto }) {
  useLocale();
  const [proprio, setProprio] = useState(defaultValue), atual = String((value !== undefined ? value : proprio) ?? "");
  const [usado, setUsado] = useState(false);
  const [m] = useState(() => ({ dedos: new Map(), feitas: new Set(), repete: 0 }));
  const total = length >= 1 ? Math.floor(length) : Infinity;

  const muda = (novo) => {
    if (value === undefined) setProprio(novo);
    setUsado(true);
    onChange?.(novo);
    if (novo.length === total && novo.length > atual.length) onComplete?.(novo);
  };
  const toca = (tecla) => {
    if (disabled) return;
    if (tecla === "acao") action?.onClick?.();
    else if (tecla === "apaga") { if (atual) muda(atual.slice(0, -1)); }
    else if (atual.length < total) muda(atual + tecla);
  };
  m.toca = toca;
  useEffect(() => () => clearTimeout(m.repete), [m]);

  const daTecla = (e) => e.target.closest("[data-tecla]");
  const pisca = (no) => { afunda(no); sobe(no); };
  const desce = (e) => {
    const no = daTecla(e);
    if (!no || e.button !== 0 || disabled) return;
    m.dedos.set(e.pointerId, no);
    afunda(no);
    const { tecla } = no.dataset;
    if (tecla === "acao") return; // espera o clique: a biometria do navegador só abre depois que o dedo sai
    m.feitas.add(no);
    toca(tecla);
    if (tecla !== "apaga") return;
    const segue = () => { m.toca("apaga"); m.repete = setTimeout(segue, REPETE); };
    clearTimeout(m.repete);
    m.repete = setTimeout(segue, SEGURA);
  };
  const solta = (e) => {
    const no = m.dedos.get(e.pointerId);
    if (!no || (e.type === "pointerout" && no.contains(e.relatedTarget))) return;
    m.dedos.delete(e.pointerId);
    if (no.dataset.tecla === "apaga") clearTimeout(m.repete);
    sobe(no);
  };
  const clica = (e) => {
    const no = daTecla(e);
    if (!no) return;
    const feita = m.feitas.delete(no) && e.detail > 0; // já entrou quando o dedo encostou
    if (feita || disabled) return;
    if (e.detail === 0) pisca(no);
    toca(no.dataset.tecla);
  };
  // Quem está com o cursor em um campo continua nele; senão o foco vai para a tecla, e dali o teclado do computador também digita.
  const foca = (e) => {
    const no = daTecla(e);
    e.preventDefault();
    if (no && !document.activeElement?.matches("input, textarea, [contenteditable]")) no.focus({ preventScroll: true });
  };

  const ordem = ["1", "2", "3", "4", "5", "6", "7", "8", "9", action ? "acao" : null, "0", "apaga"];
  const digita = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const acha = (tecla) => e.currentTarget.querySelector(`[data-tecla="${tecla}"]`);
    if (PASSO[e.key]) {
      e.preventDefault();
      const i = ordem.indexOf(daTecla(e)?.dataset.tecla), para = i + PASSO[e.key];
      const naLinha = Math.abs(PASSO[e.key]) === 3 || Math.floor(para / 3) === Math.floor(i / 3);
      if (i >= 0 && naLinha && ordem[para]) acha(ordem[para]).focus();
      return;
    }
    const tecla = /^[0-9]$/.test(e.key) ? e.key : e.key === "Backspace" || e.key === "Delete" ? "apaga" : null;
    if (!tecla) return;
    e.preventDefault();
    if (disabled || (e.repeat && tecla !== "apaga")) return;
    pisca(acha(tecla));
    toca(tecla);
  };

  const conta = !usado ? "" : total === Infinity ? t("aui.otp.digits", { count: atual.length }) : t("aui.keypad.typed", { count: atual.length, total });
  const nomes = { acao: action?.label, apaga: t("aui.keypad.delete") };
  return (
    <div
      {...resto} role="group" dir="ltr" aria-label={resto["aria-label"] ?? (resto["aria-labelledby"] ? undefined : t("aui.keypad.label"))}
      className={["ob-teclado", className].filter(Boolean).join(" ")} data-disabled={disabled || undefined}
      onPointerDown={desce} onPointerUp={solta} onPointerCancel={solta} onPointerOut={solta} onMouseDown={foca} onClick={clica} onKeyDown={digita}
    >
      {ordem.map((tecla) => tecla === null ? <span key="vaga" /> : (
        <button key={tecla} type="button" className="ob-teclado__tecla" data-tecla={tecla} data-vazio={(tecla === "apaga" && !atual) || undefined} aria-label={nomes[tecla]} title={nomes[tecla]} aria-disabled={disabled || undefined}>
          {tecla === "apaga" ? <Desenho nome="backspace" /> : tecla === "acao" ? (typeof action.icon === "string" ? <Desenho nome={action.icon} /> : action.icon) : <b>{tecla}</b>}
          {letters && tecla > "0" && tecla <= "9" && <small aria-hidden="true">{LETRAS[tecla] ?? "\u00a0"}</small>}
        </button>
      ))}
      {/* quantos dígitos já entraram, sem dizer quais */}
      <span className="ob-sr" aria-live="polite">{conta}</span>
    </div>
  );
}
