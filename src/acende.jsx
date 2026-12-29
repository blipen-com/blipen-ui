// LitText: uma frase que acende, palavra por palavra, enquanto a página rola. Peça da Blipen UI, escrita aqui.
import { useEffect, useRef, useState } from "react";
import { classes, limita } from "./gesto.jsx";
import { junta } from "./miudos.jsx";

const COMECA = 0.86, TERMINA = 0.36; // onde está o alto da frase, na altura da janela, na primeira e na última palavra

/** O que rola em volta de `el`: uma área com rolagem própria ou a página. */
const quemRola = (el) => { for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p; return null; };

/** De 0 a 1. Perto do fim da página, a última palavra acende antes: a rolagem que resta tem de bastar. */
export function quanto(alto, janela, resta) {
  const de = janela * COMECA, ate = Math.max(janela * TERMINA, alto - resta);
  return ate >= de ? 1 : limita((de - alto) / (de - ate), 0, 1);
}

export function LitText({ as: E = "p", progress, className, children, ref, ...rest }) {
  const eu = useRef(null), palavras = [children].flat().join("").split(/\s+/).filter(Boolean), total = palavras.length, [rolou, setRolou] = useState(0), solta = progress === undefined;
  useEffect(() => {
    if (!solta) return;
    const el = eu.current, area = quemRola(el), pagina = document.scrollingElement;
    const le = () => {
      const r = el.getBoundingClientRect(), a = area ?? pagina, janela = area ? area.clientHeight : innerHeight;
      setRolou(Math.round(quanto(r.top - (area ? area.getBoundingClientRect().top : 0), janela, a.scrollHeight - janela - a.scrollTop) * total)); // o número é o mesmo na maior parte dos quadros: não redesenha
    };
    const ro = new ResizeObserver(le), alvo = area ?? window;
    ro.observe(el); if (!area) ro.observe(document.body);
    alvo.addEventListener("scroll", le, { passive: true }); addEventListener("resize", le);
    return () => { ro.disconnect(); alvo.removeEventListener("scroll", le); removeEventListener("resize", le); };
  }, [solta, total]);
  const acesas = solta ? rolou : Math.round(limita(progress, 0, 1) * total);
  return <E {...rest} ref={junta(eu, ref)} className={classes("ob-acende", className)}>{palavras.map((p, i) => <span key={i} data-on={i < acesas ? "" : undefined}>{p + (i < total - 1 ? " " : "")}</span>)}</E>;
}
