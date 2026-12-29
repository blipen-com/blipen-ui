// PersonPicker: uma pessoa entre as mais usadas, em uma fila de rostos. Peça da Blipen UI, escrita aqui. O sulco desliza até
// a escolhida, e a fila rola de lado quando são muitas.
import { useLayoutEffect, useRef } from "react";
import { Avatar } from "@ui/avatar-clean";
import { classes, Sulco, useValor } from "./gesto.jsx";
import { isRtl, t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";
import { quieto } from "./movimento.js";

/** Escolha de uma pessoa, com o rosto e o primeiro nome. */
export function PersonPicker({ people, value, defaultValue, onChange, onOther, otherLabel, label, disabled = false, className, ...rest }) {
  useLocale();
  const [qual, muda] = useValor(value, defaultValue, onChange), fila = useRef(null), abriu = useRef(false);
  const tem = people.some((p) => p.id === qual);
  // quem foi escolhido aparece inteiro, sem mexer na rolagem da página
  useLayoutEffect(() => {
    const f = fila.current, b = f.querySelector('[aria-checked="true"]'), suave = abriu.current && !quieto();
    abriu.current = true;
    if (!b) return;
    const c = f.getBoundingClientRect(), r = b.getBoundingClientRect(), folga = 28, anda = r.left < c.left + folga ? r.left - c.left - folga : r.right > c.right - folga ? r.right - c.right + folga : 0;
    if (anda) f.scrollBy({ left: anda, behavior: suave ? "smooth" : "instant" });
  }, [qual, people.length]);
  const teclas = (e) => {
    const lado = isRtl() ? -1 : 1, passo = { ArrowRight: lado, ArrowDown: 1, ArrowLeft: -lado, ArrowUp: -1 }[e.key], botoes = [...e.currentTarget.children].filter((b) => b.matches("button")), i = botoes.indexOf(e.target);
    const vai = e.key === "Home" ? 0 : e.key === "End" ? people.length - 1 : passo ? (i + passo + people.length) % people.length : -1;
    if (i < 0 || vai < 0) return;
    e.preventDefault(); muda(people[vai].id); botoes[vai].focus({ preventScroll: true });
  };
  return (
    <div {...rest} ref={fila} className={classes("ob-rostos", className)}>
      <div className="ob-rostos__lista" role="radiogroup" aria-label={label ?? t("aui.person.label")} aria-disabled={disabled || undefined} style={{ "--quantas": people.length }} onKeyDown={teclas}>
        <Sulco />
        {people.map((p, i) => {
          const sim = p.id === qual;
          return (
            <button key={p.id} type="button" role="radio" aria-checked={sim} aria-label={p.name} tabIndex={sim || (!tem && !i) ? 0 : -1} disabled={disabled} onClick={() => muda(p.id)}>
              <span className="ob-rostos__moeda" data-uso={sim || undefined} data-flight={sim ? "to" : undefined} aria-hidden="true"><Avatar name={p.name} src={p.src} seed={p.seed} size={40} /></span>
              <span className="ob-rostos__nome">{p.shortName ?? p.name.trim().split(/\s+/)[0]}</span>
            </button>
          );
        })}
      </div>
      {onOther && (
        <button type="button" className="ob-rostos__outra" aria-label={otherLabel ?? t("aui.person.otherLabel")} disabled={disabled} onClick={onOther}>
          <span className="ob-rostos__moeda"><Desenho nome="plus" size={20} /></span><span className="ob-rostos__nome">{otherLabel ?? t("aui.person.other")}</span>
        </button>
      )}
    </div>
  );
}
