// ReliefText: um nome grande que sobe da própria base, para fechar uma página. Peça da Blipen UI, escrita aqui.
import { useLayoutEffect, useRef, useState } from "react";
import { classes } from "./gesto.jsx";
import { junta } from "./miudos.jsx";

const LETRA = 0.46; // a largura média de uma letra, em em: serve até a letra de verdade ser medida
const REGUA = 100; // px de letra em que ela é medida

/** Ocupa a largura de onde está, até `maxSize` de altura de letra. É só enfeite: o leitor de tela não lê. */
export function ReliefText({ maxSize = 292, className, style, children, ref, ...rest }) {
  const letras = useRef(null), texto = [children].flat().join(""), [larga, setLarga] = useState(null);
  // uma medida basta: o CSS faz a conta quando a página muda de largura. Sempre no mesmo tamanho, porque há sistema que arredonda a largura das letras conforme ele
  useLayoutEffect(() => {
    let vale = true;
    const mede = () => { const n = letras.current; if (!vale || !n) return; n.style.fontSize = REGUA + "px"; const em = Math.ceil((n.offsetWidth / REGUA) * 100) / 100; n.style.fontSize = ""; if (em > 0) setLarga(em); };
    mede(); document.fonts?.ready.then(mede);
    return () => { vale = false; };
  }, [texto]);
  return <div {...rest} ref={junta(ref)} className={classes("ob-letras", className)} aria-hidden="true" style={{ ...style, "--maior": maxSize + "px", "--larga": larga ?? Math.max(1, Math.round(texto.length * LETRA * 100) / 100) }}><span ref={letras}>{texto}</span></div>;
}
