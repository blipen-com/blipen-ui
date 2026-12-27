// VoiceDial e VoiceBar: falar com um assistente. Peças da Blipen UI, escritas aqui. Quem ouve, entende e fala é o produto; a
// peça mostra em que ponto a conversa está. No mostrador, a gota do meio muda de forma e os riscos em volta crescem com o
// volume da voz. Na fita, o som passa por uma fila de barras.
import { useEffect, useRef, useState } from "react";
import { Badge } from "@ui/badge-clean";
import { t, useLocale } from "./i18n.jsx";
import { ehNumero } from "./medida.js";
import { Desenho } from "./miudos.jsx";
import { quieto } from "./movimento.js";

const RISCOS = 64, MEIO = 104, DENTRO = 82, FORA = 90, SALTO = 13, PASSO = 60, BARRAS = 30, AMOSTRAS = 60, GUARDA = 1.8;
const ESTADOS = { idle: "aui.voice.start", listening: "aui.voice.stop", thinking: "aui.cancel", speaking: "aui.voice.hush" };
const VIVOS = ["listening", "thinking", "speaking"];

const roda = (a) => [Math.sin(a * 2 * Math.PI), -Math.cos(a * 2 * Math.PI)], casa = (n) => n.toFixed(2);
const ponta = (i, r) => { const [x, y] = roda(i / RISCOS); return [casa(MEIO + x * r), casa(MEIO + y * r)]; };
const risco = (i, ate) => { const [x1, y1] = ponta(i, DENTRO), [x2, y2] = ponta(i, ate); return { x1, y1, x2, y2 }; };

/** A gota: uma curva fechada e lisa por 28 pontos, que se afasta do círculo conforme a voz (de 0 a 1). */
export function gota(voz, t, pensa, aperto = 0) {
  const f = 0.05 + 0.15 * voz + 0.05 * pensa, n = 28;
  const p = Array.from({ length: n }, (_, i) => {
    const a = i / n, [x, y] = roda(a), r = (27 + 5 * voz) * (1 - aperto) * (1 + f * Math.sin(6 * Math.PI * a + t * 1.7) + f * 0.8 * Math.sin(4 * Math.PI * a - t * 1.2));
    return [MEIO + x * r, MEIO + y * r];
  });
  const meio = (a, b) => casa((a[0] + b[0]) / 2) + " " + casa((a[1] + b[1]) / 2);
  return "M" + meio(p[n - 1], p[0]) + p.map((a, i) => "Q" + casa(a[0]) + " " + casa(a[1]) + " " + meio(a, p[(i + 1) % n])).join("") + "Z";
}
/** O volume que o produto deu, de 0 a 1. Sem ele, um balanço calmo, que não finge ouvir. */
export function volume(level, t) {
  const v = typeof level === "function" ? level() : level;
  return ehNumero(v) ? Math.min(1, Math.max(0, v)) : 0.28 + 0.14 * Math.sin(t * 2.6);
}

// O toque aperta a gota, que volta passando um pouco do tamanho: é a resposta ao clique, também quando ele é para parar
const aperto = (m) => (m.toque ? 0.34 * Math.sin(2 * Math.PI * (1 - m.toque)) * m.toque : 0);

function desenhaMostrador(svg, m) {
  const voz = (m.listening + m.speaking) * m.voz, vivas = svg.querySelectorAll(".ob-voz__viva");
  for (let i = 0; i < RISCOS; i++) {
    const eco = 0.5 + 0.5 * Math.sin(i * 0.9 + m.t * 7) * Math.sin(i * 0.37 - m.t * 4), atras = (((m.t * 0.8 - i / RISCOS) % 1) + 1) % 1;
    const [x, y] = ponta(i, FORA + SALTO * voz * eco);
    vivas[i].setAttribute("x2", x); vivas[i].setAttribute("y2", y);
    // ouvindo ou falando, cada risco segue a voz; pensando, uma cauda de um terço de volta corre pelo anel
    vivas[i].style.opacity = Math.min(1, (m.listening + m.speaking) * (0.35 + 0.65 * eco) + m.thinking * Math.max(0, 1 - atras / 0.32)).toFixed(3);
  }
  svg.lastElementChild.setAttribute("d", gota(voz, m.t, m.thinking, aperto(m)));
}

// Ouvindo, o som entra pelo fim da fita e anda para o começo; falando, sai do meio para as pontas; pensando, uma onda vai e volta
function desenhaFita(el, m) {
  const ha = (seg) => { const x = Math.min(seg * AMOSTRAS, m.som.length - 1.001), i = Math.floor(x); return m.som[i] + (m.som[i + 1] - m.som[i]) * (x - i); };
  const onda = 0.5 + 0.5 * Math.sin(m.t * 2.6), barras = el.children;
  for (let i = 0; i < BARRAS; i++) {
    const a = i / (BARRAS - 1), longe = Math.abs(a - 0.5);
    const alto = m.listening * ha((BARRAS - 1 - i) * 0.055) + m.speaking * ha(longe * 1.6) * (1 - 0.6 * longe) + m.thinking * 0.42 * Math.exp(-(((a - onda) / 0.12) ** 2));
    barras[i].style.transform = `scaleY(${(0.1 + 0.9 * Math.min(1, alto)).toFixed(3)})`;
  }
}

// Um quadro por vez enquanto há voz ou um toque a responder. Cada estado entra e sai aos poucos; parada, a peça não gasta nada.
function useVoz(state, level, desenha) {
  const alvo = useRef(null), nivel = useRef(level), motor = useRef(null);
  useEffect(() => { nivel.current = level; });
  useEffect(() => {
    const m = { t: 1.2, voz: 0, toque: 0, listening: 0, thinking: 0, speaking: 0, state: "idle", som: new Array(Math.ceil(GUARDA * AMOSTRAS)).fill(0) };
    let quadro = 0, antes = 0, sobra = 0;
    const anda = (agora) => {
      const dt = antes ? Math.min(0.05, (agora - antes) / 1000) : 0, v = volume(nivel.current, m.t);
      antes = agora; m.t += dt;
      m.voz += (v - m.voz) * Math.min(1, dt * (v > m.voz ? 20 : 9)); // sobe com a sílaba e desce mais devagar
      for (sobra += dt * AMOSTRAS; sobra >= 1; sobra--) { m.som.pop(); m.som.unshift(m.voz); }
      m.toque = Math.max(0, m.toque - dt / 0.5);
      let vive = m.toque > 0;
      for (const k of VIVOS) {
        const vai = m.state === k ? 1 : 0;
        m[k] += (vai - m[k]) * Math.min(1, dt * 7);
        if (Math.abs(vai - m[k]) < 0.004) m[k] = vai;
        if (vai || m[k]) vive = true;
      }
      desenha(alvo.current, m);
      quadro = vive ? requestAnimationFrame(anda) : 0;
      if (!vive) { m.voz = 0; m.som.fill(0); }
    };
    motor.current = {
      vai(novo) {
        m.state = novo;
        if (!quieto()) return this.liga();
        for (const k of VIVOS) m[k] = novo === k ? 1 : 0;
        m.voz = 0.5; m.som.forEach((_, i) => { m.som[i] = 0.25 + 0.35 * Math.abs(Math.sin(i * 0.21)); });
        desenha(alvo.current, m);
      },
      toca() { if (!quieto()) { m.toque = 1; this.liga(); } },
      liga() { if (!quadro) { antes = 0; quadro = requestAnimationFrame(anda); } },
    };
    return () => { cancelAnimationFrame(quadro); motor.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { motor.current?.vai(state); }, [state]);
  return { alvo, toca: () => motor.current?.toca() };
}
// O botão afunda e volta a cada toque. O :active sozinho dura o tempo do dedo, e em um toque rápido quase não se vê
function afunda(el, escala, sombra) {
  if (!quieto() && typeof el.animate === "function") el.animate([{ offset: 0.3, transform: `scale(${escala})`, boxShadow: `var(${sombra})` }], { duration: 420, easing: "cubic-bezier(0.3, 0, 0.3, 1)" });
}

function Palavra({ espera, children }) {
  const [atraso] = useState(espera); // o de quando ela chegou: não muda com as seguintes
  return <span className="ob-voz__palavra" style={{ animationDelay: atraso + "ms" }}>{children}</span>;
}
// As palavras entram uma a uma. Quando o texto cresce, só as novas se movem.
function Palavras({ texto }) {
  const vistas = useRef(0), lista = texto.trim().split(/\s+/);
  useEffect(() => { vistas.current = lista.length; });
  return lista.map((p, i) => <span key={i}>{i ? " " : ""}<Palavra espera={Math.max(0, i - vistas.current) * PASSO}>{p}</Palavra></span>);
}

// O estado em uso, e a conta de quantas vezes alguém começou a falar: a cada vez, as palavras começam do zero
function useEstado(state) {
  const agora = ESTADOS[state] ? state : "idle", [vez, setVez] = useState({ agora, n: 0, mudou: false });
  if (vez.agora !== agora) setVez({ agora, n: vez.n + (agora === "listening" || agora === "speaking" ? 1 : 0), mudou: true });
  return { agora, vez: vez.n, mudou: vez.mudou };
}
function Fala({ agora, vez, text, hint }) {
  const dito = typeof text === "string" ? text.trim() : "";
  return (
    <div className="ob-voz__fala">
      <span role="status"><Badge tone={agora === "idle" ? "neutral" : "info"} dot>{t("aui.voice." + agora)}</Badge></span>
      <p data-quieta={agora === "idle" || agora === "thinking" || undefined}>{dito ? <Palavras key={vez} texto={dito} /> : agora === "idle" ? hint ?? t("aui.voice.hint") : null}</p>
    </div>
  );
}
const classe = (...c) => c.filter(Boolean).join(" ");

/** Um botão redondo que mostra se o assistente ouve, pensa ou fala, com as palavras embaixo. */
export function VoiceDial({ state = "idle", level, text, hint, disabled = false, onClick, className, style, ...rest }) {
  useLocale();
  const { agora, vez } = useEstado(state), { alvo, toca } = useVoz(agora, level, desenhaMostrador);
  return (
    <div className={classe("ob-voz", className)} style={style}>
      <button type="button" aria-label={t(ESTADOS[agora])} {...rest} disabled={disabled} className="ob-voz__botao" data-estado={agora} onClick={(e) => { afunda(e.currentTarget, 0.94, "--shadow-raised-sm"); toca(); onClick?.(e); }}>
        <svg ref={alvo} viewBox="0 0 208 208" aria-hidden="true" focusable="false">
          {Array.from({ length: RISCOS }, (_, i) => <line key={i} {...risco(i, FORA)} />)}
          {Array.from({ length: RISCOS }, (_, i) => <line key={"v" + i} className="ob-voz__viva" {...risco(i, FORA)} style={{ opacity: 0 }} />)}
          <path d={gota(0, 1.2, 0)} />
        </svg>
      </button>
      <Fala agora={agora} vez={vez} text={text} hint={hint} />
    </div>
  );
}

/** O mesmo assistente em uma fita baixa: o botão no começo e o som em barras. */
export function VoiceBar({ state = "idle", level, text, hint, disabled = false, onClick, className, style, ...rest }) {
  useLocale();
  const { agora, vez, mudou } = useEstado(state), { alvo } = useVoz(agora, level, desenhaFita), parado = agora === "idle";
  return (
    <div className={classe("ob-voz ob-voz--fita", className)} style={style}>
      <div className="ob-voz__fita" data-estado={agora} data-parada={disabled || undefined}>
        <button type="button" aria-label={t(ESTADOS[agora])} {...rest} disabled={disabled} onClick={(e) => { afunda(e.currentTarget, 0.88, "--shadow-inset-sm"); onClick?.(e); }}>
          <span key={String(parado)} data-entra={mudou || undefined}><Desenho nome={parado ? "mic" : "square"} size={20} /></span>
        </button>
        <div ref={alvo} className="ob-voz__barras" aria-hidden="true">{Array.from({ length: BARRAS }, (_, i) => <i key={i} />)}</div>
      </div>
      <Fala agora={agora} vez={vez} text={text} hint={hint} />
    </div>
  );
}
