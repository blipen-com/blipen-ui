// O gesto de girar, igual em todas as peças que se giram (ScrollSelect e ArcSlider): 270 graus com a abertura embaixo.
// Por baixo há um <input type="range">: teclado, leitor de tela e formulário são os do navegador. O desenho em volta é
// movido à mão, fora do React, porque muda a cada quadro. Cada peça diz só como se desenha, em `g.desenha`.
import "./foco.js"; // o anel de foco só para quem usa teclado: sozinha na página, a peça não o traria
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatNumber } from "./i18n.jsx";
import { quieto } from "./movimento.js";

export const ARCO = 270, COMECO = -135;
const SEGUE = 45, VIAJA = 120; // ms: seguir o dedo, ir sozinho até um valor
const PAUSA = 200;             // ms sem rolar: o próximo giro da roda do mouse é outro gesto
const prende = (n, a, b) => Math.min(b, Math.max(a, n));
const casas = (n) => { const [m, e = 0] = String(n).split("e"); return prende((m.split(".")[1] ?? "").length - e, 0, 12); };

/**
 * @param salta a que distância do meio, de 0 a 1, tocar leva o valor até ali; mais para dentro, só arrasta. Sem ele, nunca salta
 * @param folga graus em volta do valor atual em que tocar pega a marca sem mexer nela
 * @param recolhido o desenho volta ao começo e o valor fica guardado
 *
 * Devolve `g`. Antes de desenhar, a peça põe `g.desenha = (ms) => ocupado`: move tudo para `g.pos`, de 0 a 1. `ms` é o tempo
 * desde o último quadro, ou Infinity se mudou na hora; `true` pede mais um quadro mesmo com a posição parada.
 */
export function useGiro({ value, defaultValue, onChange, min, max, step, format, salta = Infinity, folga = 0, recolhido = false }) {
  const vao = max - min > 0 ? max - min : 0, passo = step > 0 ? step : 1, digitos = Math.max(casas(passo), casas(min));
  const ultimo = Math.floor(vao / passo + 1e-9);
  const ajusta = (v) => +(min + prende(Math.round((v - min) / passo) || 0, 0, ultimo) * passo).toFixed(digitos);
  const escreve = format ?? ((n) => formatNumber(n, { minimumFractionDigits: casas(passo), maximumFractionDigits: digitos }));
  const parte = (v) => (vao ? (v - min) / vao : 0);

  const [proprio, setProprio] = useState(defaultValue ?? min);
  const atual = ajusta(value !== undefined ? value : proprio), destino = recolhido ? 0 : parte(atual);
  const campo = useRef(null), disco = useRef(null), arrasto = useRef(null);
  // `inicio` é o primeiro desenho, que o servidor também faz; daí em diante quem mexe é `desenha`
  const escrito = escreve(atual); // fora do useState: no servidor, escrever o número lê o idioma por um hook
  const [g] = useState(() => ({ pos: destino, alvo: destino, quadro: 0, ritmo: VIAJA, dito: atual, recolhido, inicio: { pos: destino, texto: escrito } }));
  Object.assign(g, { campo, disco, atual, passo, escreve, passos: ultimo, pontas: [escreve(min), escreve(ajusta(max))], textoEm: (pos) => escreve(ajusta(min + pos * vao)) });

  const anda = () => {
    if (quieto()) { g.pos = g.alvo; return g.desenha(Infinity); }
    if (g.quadro) return;
    let antes;
    const quadro = (t) => {
      const ms = antes === undefined ? 16 : Math.min(50, t - antes), falta = g.alvo - g.pos;
      antes = t;
      g.pos = Math.abs(falta) < 0.0008 ? g.alvo : g.pos + falta * (1 - Math.exp(-ms / g.ritmo));
      const ocupado = g.desenha(ms);
      g.quadro = g.pos === g.alvo && !ocupado ? 0 : requestAnimationFrame(quadro);
    };
    g.quadro = requestAnimationFrame(quadro);
  };
  useLayoutEffect(() => {
    if (atual !== g.dito || recolhido !== g.recolhido) { g.ritmo = VIAJA; g.dito = atual; g.recolhido = recolhido; } // mudou por fora: vai sozinho até lá
    g.alvo = destino;
    if (g.pos !== g.alvo) anda();
    else if (!g.quadro) g.desenha(Infinity);
  });
  useEffect(() => () => { cancelAnimationFrame(g.quadro); g.quadro = 0; }, [g]);

  const muda = (v, ritmo) => {
    const novo = ajusta(v);
    g.ritmo = ritmo;
    if (novo === g.dito) return;
    g.dito = novo;
    if (value === undefined) setProprio(novo);
    onChange?.(novo);
  };
  g.gira = (f, ritmo) => muda(min + prende(f, 0, 1) * vao, ritmo);

  // onde está o ponteiro: o ângulo a partir do alto e a distância do meio, de 0 a 1
  const onde = (e) => {
    const r = disco.current.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    return { a: (Math.atan2(x, -y) * 180) / Math.PI, d: (Math.hypot(x, y) * 2) / r.width };
  };
  const pega = (e) => {
    if (e.button !== 0 || arrasto.current || campo.current.matches(":disabled")) return;
    const p = onde(e);
    campo.current.focus({ preventScroll: true });
    try { disco.current.setPointerCapture(e.pointerId); } catch {}
    arrasto.current = { id: e.pointerId, a: p.a, bruto: parte(atual) };
    disco.current.dataset.pega = "";
    if (p.d > salta && Math.abs(p.a - COMECO - parte(atual) * ARCO) >= folga) g.gira((arrasto.current.bruto = prende((p.a - COMECO) / ARCO, 0, 1)), VIAJA); // tocou em volta: vai até ali
  };
  const arrasta = (e) => {
    const s = arrasto.current;
    if (!s || s.id !== e.pointerId) return;
    const p = onde(e);
    if (p.d < 0.12) { s.a = null; return; } // perto do meio o ângulo salta
    if (s.a !== null) {
      const d = ((p.a - s.a + 540) % 360) - 180;
      // passar um pouco do fim não perde o lugar da mão: na volta a marca espera por ela
      if (d) g.gira((s.bruto = prende(s.bruto + d / ARCO, -1 / 3, 4 / 3)), SEGUE);
    }
    s.a = p.a;
  };
  const larga = (e) => {
    if (arrasto.current?.id !== e.pointerId) return;
    arrasto.current = null;
    delete disco.current.dataset.pega;
  };

  // A roda do mouse gira a peça, sem prender a página: um gesto que começou fora, ou que já parte do fim, é da página.
  useEffect(() => {
    const no = disco.current, r = { t: -Infinity, meu: false, bruto: 0 };
    const vigia = (e) => { if (e.timeStamp - r.t > PAUSA) r.meu = no.contains(e.target) ? null : false; r.t = e.timeStamp; };
    const rola = (e) => {
      if (r.meu === false || e.ctrlKey || campo.current.matches(":disabled")) return;
      const linha = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1, d = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? -e.deltaY : e.deltaX) * linha;
      if (!d) return;
      if (r.meu === null) { r.bruto = g.alvo; r.meu = d > 0 ? g.alvo < 1 : g.alvo > 0; if (!r.meu) return; }
      e.preventDefault();
      r.bruto = prende(r.bruto + d / Math.min(2000, Math.max(1, g.passos) * 100), 0, 1);
      g.gira(r.bruto, SEGUE);
    };
    window.addEventListener("wheel", vigia, { capture: true, passive: true });
    no.addEventListener("wheel", rola, { passive: false });
    return () => { window.removeEventListener("wheel", vigia, { capture: true }); no.removeEventListener("wheel", rola); };
  }, [g]);

  g.noCampo = { type: "range", dir: "ltr", min, max, step: passo, value: atual, onChange: (e) => muda(e.target.valueAsNumber, SEGUE) };
  g.noDisco = { ref: disco, "aria-hidden": "true", onMouseDown: (e) => e.preventDefault(), onPointerDown: pega, onPointerMove: arrasta, onPointerUp: larga, onPointerCancel: larga, onLostPointerCapture: larga };
  return g;
}

/** O mesmo nó em duas referências: a da peça e a de quem a usa. */
export const junta = (minha, dele) => (no) => { minha.current = no; if (typeof dele === "function") return dele(no); if (dele) dele.current = no; };
