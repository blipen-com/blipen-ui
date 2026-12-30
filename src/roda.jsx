// ScrollSelect: um valor que se escolhe girando. Peça da Blipen UI, escrita aqui; não vem de item affectUI.
// O gesto (arrastar, rolar, teclado) está em giro.js, e quem o recebe é o botão serrilhado (css), não os riscos em volta.
// Aqui fica só o desenho: a marca, o número e o rastro dos riscos.
import { useRef, useState } from "react";
import { ARCO, COMECO, junta, useGiro } from "./giro.js";
import { useLocale } from "./i18n.jsx";

const RISCOS = 51;  // de 0 a 100, um risco a cada 2
const ESFRIA = 75;  // ms para apagar o rastro

// O risco é girado, mas a luz não: cada um recebe para que lado fica, visto de dentro dele, a sombra de baixo à direita.
const riscos = Array.from({ length: RISCOS }, (_, i) => {
  const a = COMECO + (i * ARCO) / (RISCOS - 1), r = (a * Math.PI) / 180;
  return { "--a": +a.toFixed(2) + "deg", "--lx": +(Math.cos(r) + Math.sin(r)).toFixed(3), "--ly": +(Math.cos(r) - Math.sin(r)).toFixed(3) };
});
// a borda serrilhada: dentes redondos com o vale estreito, numa caixa de 200
const serrilha = (() => {
  const n = 48, ponto = (r, k) => { const a = (k * 2 * Math.PI) / n; return (100 + r * Math.sin(a)).toFixed(2) + " " + (100 - r * Math.cos(a)).toFixed(2); };
  return "M" + ponto(91, 0) + Array.from({ length: n }, (_, k) => "Q" + ponto(107, k + 0.5) + " " + ponto(91, k + 1)).join("") + "Z";
})();

/** Um valor entre `min` e `max` que se escolhe girando o botão: arrastar, rolar por cima ou usar as setas. */
export function ScrollSelect({
  value, defaultValue, onChange, min = 0, max = 100, step = 1, label, format, size = "md", disabled = false, name, id, className, style, ref, ...resto
}) {
  useLocale();
  const g = useGiro({ value, defaultValue, onChange, min, max, step, format }), { inicio, disco, pontas, atual } = g;
  const marcado = Math.round(inicio.pos * (RISCOS - 1)), numero = useRef(null);
  const [m] = useState(() => ({ indice: marcado, calor: Array.from({ length: RISCOS }, (_, i) => +(i === marcado)) }));
  g.desenha = (ms) => {
    const barras = disco.current?.querySelectorAll(".ob-roda__risco");
    if (!barras) return false;
    const antes = m.indice, agora = (m.indice = Math.round(g.pos * (RISCOS - 1)));
    for (let i = 0; i < RISCOS; i++) {
      const passou = i >= Math.min(antes, agora) && i <= Math.max(antes, agora) && antes !== agora;
      let c = i === agora || (passou && ms !== Infinity) ? 1 : m.calor[i] * Math.exp(-ms / ESFRIA);
      if (c < 0.02) c = 0;
      if (c !== m.calor[i]) barras[i].lastChild.style.opacity = +(m.calor[i] = c).toFixed(3);
      if (passou) barras[i].toggleAttribute("data-cheio", i < agora);
    }
    disco.current.style.setProperty("--giro", (COMECO + g.pos * ARCO).toFixed(2) + "deg");
    const texto = g.textoEm(g.pos);
    if (numero.current.textContent !== texto) numero.current.textContent = texto;
    return m.calor.some((c, i) => c !== +(i === agora));
  };
  const letras = Math.max(...pontas.map((p) => p.length));
  return (
    <div className={["ob-roda", className].filter(Boolean).join(" ")} data-size={size} style={style}>
      <input
        {...resto} {...g.noCampo} ref={junta(g.campo, ref)} className="ob-roda__campo" id={id} name={name} disabled={disabled}
        aria-label={resto["aria-label"] ?? (resto["aria-labelledby"] ? undefined : label)} aria-valuetext={g.escreve(atual)}
      />
      <div {...g.noDisco} className="ob-roda__disco">
        {riscos.map((r, i) => <i key={i} className="ob-roda__risco" style={r} data-cheio={i < marcado ? "" : undefined}><b style={{ opacity: i === marcado ? 1 : 0 }} /></i>)}
        <span className="ob-roda__sulco" />
        <span className="ob-roda__borda"><svg viewBox="0 0 200 200" focusable="false"><path d={serrilha} /></svg></span>
        <span className="ob-roda__aro" />
        <i className="ob-roda__marca" />
        <span className="ob-roda__poco">
          <strong ref={numero} data-letras={letras > 7 ? "muitas" : letras > 5 ? "seis" : letras > 3 ? "quatro" : undefined}>{inicio.texto}</strong>
          {label != null && <small>{label}</small>}
        </span>
        <span className="ob-roda__ponta">{pontas[0]}</span>
        <span className="ob-roda__ponta">{pontas[1]}</span>
      </div>
    </div>
  );
}
