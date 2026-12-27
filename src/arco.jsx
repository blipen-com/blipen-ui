// ArcSlider: uma quantidade que se enche em volta de um botão, como um termostato. Peça da Blipen UI, escrita aqui; não vem
// de item affectUI. O gesto (arrastar, tocar, rolar, teclado) está em giro.js e o traço laranja é o mesmo do mostrador, em
// traco.js; aqui ficam a bolinha, os riscos e o número que rola.
import { useId, useLayoutEffect, useRef } from "react";
import { ARCO, COMECO, junta, useGiro } from "./giro.js";
import { t, useLocale } from "./i18n.jsx";
import { DESVIO, ICONS } from "./icons.jsx";
import { useEntraEmFoco } from "./movimento.js";
import { traco } from "./traco.js";

const RISCOS = 61, VAO = ARCO / (RISCOS - 1);
const LADO = { md: 280, sm: 208 };
const JUNTO = 90; // ms: trocas mais próximas que isso não recomeçam a rolagem do número
// os riscos, numa caixa de 200
const riscos = Array.from({ length: RISCOS }, (_, i) => {
  const a = ((COMECO + i * VAO) * Math.PI) / 180, ponto = (r) => (100 + r * Math.sin(a)).toFixed(2) + " " + (100 - r * Math.cos(a)).toFixed(2);
  return "M" + ponto(92) + "L" + ponto(98);
}).join("");
const Riscos = (p) => <svg {...p} viewBox="0 0 200 200" focusable="false"><path d={riscos} /></svg>;
const Icone = ({ nome, size = 14 }) => (
  <svg width={size} height={size} viewBox={(DESVIO[nome] ?? [0, 0]).join(" ") + " 24 24"} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[nome]?.()}</svg>
);
const tamanho = (n) => (n > 7 ? "muitas" : n > 5 ? "seis" : n > 3 ? "quatro" : undefined);

/** Uma quantidade entre `min` e `max` que se enche em arco: arrastar a bolinha, tocar no sulco, rolar por cima ou usar as setas. */
export function ArcSlider({
  value, defaultValue, onChange, min = 0, max = 100, step = 1, label, icon, detail, unit, format, off = false, offText, size = "md", disabled = false, id, name, className, style, ref, ...resto
}) {
  useLocale();
  // 8 graus é a metade da bolinha: pegar nela não muda o valor
  const g = useGiro({ value, defaultValue, onChange, min, max, step, format, salta: 0.6, folga: 8, recolhido: off }), { inicio, disco, pontas, atual } = g;
  const sulco = useRef(null), arco = useRef(null), numero = useRef(null), rolou = useRef(-Infinity), ultima = useRef(inicio.pos), proprio = useId();
  const nome = useEntraEmFoco(label, icon), nota = useEntraEmFoco(detail);
  const desligado = offText ?? t("aui.arc.off"), letras = Math.max(...pontas.map((p) => p.length));

  // O número que sai sobe quando o valor aumenta e desce quando diminui; o novo vem atrás.
  const escreve = (texto, sobe, ms) => {
    const no = numero.current, antes = no.textContent, agora = performance.now();
    if (antes === texto) return;
    no.textContent = texto;
    if (ms === Infinity || agora - rolou.current < JUNTO || typeof no.animate !== "function") return;
    rolou.current = agora;
    for (const x of no.parentNode.querySelectorAll("[data-copia]")) x.remove();
    const velho = no.cloneNode(false), y = sobe ? 1 : -1, tempo = { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
    velho.textContent = antes; velho.setAttribute("data-copia", "");
    no.parentNode.append(velho);
    const sai = velho.animate([{ opacity: 1, translate: "0 0", filter: "blur(0)" }, { opacity: 0, translate: `0 ${-55 * y}%`, filter: "blur(4px)" }], { ...tempo, fill: "forwards" });
    sai.onfinish = sai.oncancel = () => velho.remove();
    no.getAnimations().forEach((a) => a.cancel());
    no.animate([{ opacity: 0, translate: `0 ${55 * y}%`, filter: "blur(4px)" }, { opacity: 1, translate: "0 0", filter: "blur(0)" }], tempo);
  };
  g.desenha = (ms) => {
    if (!disco.current) return false;
    const risco = Math.round(g.pos * (RISCOS - 1)), s = disco.current.style;
    s.setProperty("--giro", (COMECO + g.pos * ARCO).toFixed(2) + "deg");
    s.setProperty("--risco", (risco * VAO).toFixed(2) + "deg");
    arco.current?.vai((g.pos * ARCO) / 360);
    if (!off) escreve(g.textoEm(g.pos), g.pos > ultima.current, ms);
    ultima.current = g.pos;
    return false;
  };
  useLayoutEffect(() => {
    const lado = LADO[size] ?? LADO.md, m = traco([sulco.current], () => ({ raio: lado * 0.335, grosso: lado * 0.025, centro: lado / 2 }), { direto: true, prende: true, comeco: COMECO });
    arco.current = m;
    m.vai((g.pos * ARCO) / 360);
    return () => { m.fim(); arco.current = null; };
  }, [size, g]);

  return (
    <div className={["ob-arco", className].filter(Boolean).join(" ")} data-size={size} data-off={off || undefined} style={style}>
      <input
        {...resto} {...g.noCampo} ref={junta(g.campo, ref)} className="ob-arco__campo" id={id} name={name} disabled={disabled || off}
        aria-label={resto["aria-label"] ?? (resto["aria-labelledby"] ? undefined : label)} aria-valuetext={off ? desligado : g.escreve(atual) + (unit ?? "")}
        aria-describedby={[resto["aria-describedby"], detail != null && proprio].filter(Boolean).join(" ") || undefined}
      />
      <div {...g.noDisco} className="ob-arco__disco" data-parado={(disabled && !off) || undefined} style={{ "--giro": (COMECO + inicio.pos * ARCO).toFixed(2) + "deg", "--risco": (Math.round(inicio.pos * (RISCOS - 1)) * VAO).toFixed(2) + "deg" }}>
        <span className="ob-arco__prato" />
        <Riscos className="ob-arco__riscos" />
        <Riscos className="ob-arco__riscos ob-arco__riscos--cheios" />
        <i className="ob-arco__ponta" />
        <span className="ob-arco__sulco" />
        <span ref={sulco} className="ob-arco__traco" />
        <span className="ob-arco__meio">
          {(label != null || icon) && <span ref={nome} className="ob-arco__nome">{icon && <Icone nome={icon} />}{label}</span>}
          <span className="ob-arco__valor">
            <span className="ob-arco__ligado" data-letras={tamanho(letras)}><span className="ob-arco__numero"><strong ref={numero}>{inicio.texto}</strong></span>{unit && <small>{unit}</small>}</span>
            <span className="ob-arco__desligado" data-letras={tamanho(desligado.length)}>{desligado}</span>
          </span>
          {detail != null && <span ref={nota} id={proprio} className="ob-arco__nota">{detail}</span>}
        </span>
        <i className="ob-arco__bola"><b /></i>
      </div>
    </div>
  );
}
