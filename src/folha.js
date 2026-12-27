// Arrastar a folha do celular (.ob-sheet) pela barra. Um ouvinte só, na página, vale para toda folha que tem barra:
// ela acompanha o dedo, o véu clareia junto e, ao soltar, fecha pelo próprio véu, que já é o botão de cancelar.
import { quieto, solta } from "./movimento.js";

const PARTE = 1 / 3, VELOCIDADE = 0.5; // fecha: um terço da altura, ou 0,5px por ms
const FOLGA = 4, CURTO = 12; // até 4px é toque; menos de 12px não fecha, nem depressa
const RESISTE = 24, ACENO = 6; // o máximo que ela cede para cima; quanto desce em um toque simples
const VOLTA = { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }; // a curva em que ela sobe
const USAVEL = "button, a, input, select, textarea, label, [role='button'], [contenteditable]";

const resiste = (d) => RESISTE * (1 - 1 / (1 + d / (RESISTE * 2)));
const ondeEsta = (folha) => parseFloat(getComputedStyle(folha).translate.split(" ")[1]) || 0;
function veuDe(folha) {
  let v = folha.previousElementSibling;
  while (v && !v.matches(".ob-scrim")) v = v.previousElementSibling;
  return v;
}
// o que estiver em andamento para onde está: quem segura a folha no meio da subida não a vê saltar
function para(el) { for (const a of el?.getAnimations?.() ?? []) if (a.animationName ? /^ob-(folha-sobe|gaveta-cor)$/.test(a.animationName) : a.id === "ob-folha") a.cancel(); }

let g = null; // o gesto em andamento

function poe(y) {
  g.y = y;
  g.folha.style.translate = `0 ${y}px`;
  if (g.veu) g.veu.style.opacity = String(1 - Math.min(1, Math.max(0, y) / g.altura));
}
function volta(folha, veu, y) {
  const opacidade = veu?.style.opacity || "1";
  folha.style.translate = "";
  if (veu) veu.style.opacity = "";
  const fim = () => { if (g?.folha !== folha) folha.removeAttribute("data-puxa"); };
  if (quieto() || !y || typeof folha.animate !== "function") return fim();
  const a = folha.animate([{ translate: `0 ${y}px` }, { translate: "0 0" }], { ...VOLTA, id: "ob-folha" });
  a.onfinish = fim;
  veu?.animate([{ opacity: opacidade }, { opacity: 1 }], { ...VOLTA, id: "ob-folha" });
}
function fecha({ folha, veu, altura, y }, v) {
  // a saída continua na velocidade do dedo; quem a desenha é a cópia, em movimento.js
  const falta = Math.max(1, altura - y), ms = Math.round(Math.min(260, Math.max(120, v > 0 ? falta / v : 260)));
  const s = { ms, curva: `cubic-bezier(0.3, ${(0.3 * Math.min(2, Math.max(0, v) * ms / falta)).toFixed(3)}, 0.7, 0.9)` };
  solta.set(folha, s); solta.set(veu, s);
  veu.click();
  // se quem abriu a folha não a fechou, ela volta ao lugar
  setTimeout(() => { solta.delete(folha); solta.delete(veu); if (folha.isConnected && g?.folha !== folha) volta(folha, veu, y); }, 120);
}

function pega(e) {
  if (g || !e.isPrimary || e.button !== 0) return;
  const folha = e.target.closest?.(".ob-sheet"), barra = folha?.querySelector(":scope > .ob-sheet__grip");
  if (!barra || folha.closest("[data-copia]")) return;
  const naBarra = e.target === barra;
  if (!naBarra && (!barra.nextElementSibling?.contains(e.target) || e.target.closest(USAVEL))) return;
  const veu = veuDe(folha), caixa = folha.getBoundingClientRect(), y = ondeEsta(folha);
  const opacidade = veu && getComputedStyle(veu).opacity;
  para(folha); para(veu);
  g = {
    id: e.pointerId, folha, veu, barra, naBarra, y, altura: folha.offsetHeight, escala: caixa.height / folha.offsetHeight || 1,
    base: y, inicio: e.clientY, andou: false, pontos: [[e.timeStamp, e.clientY]], podeFechar: !!veu?.matches("button:not(:disabled)"),
  };
  folha.setAttribute("data-puxa", "");
  if (naBarra) barra.setAttribute("data-toque", "");
  if (y) { folha.style.translate = `0 ${y}px`; if (veu) veu.style.opacity = opacidade; }
}
function move(e) {
  if (!g || e.pointerId !== g.id) return;
  const d = (e.clientY - g.inicio) / g.escala;
  if (!g.andou) {
    if (Math.abs(d) < FOLGA) return;
    g.andou = true;
    g.inicio += Math.sign(d) * FOLGA * g.escala; // começa do zero, sem pular a folga
    g.barra.setAttribute("data-toque", "");
    try { g.folha.setPointerCapture(g.id); } catch { /* o dedo já saiu */ }
  }
  g.pontos.push([e.timeStamp, e.clientY]);
  while (g.pontos.length > 2 && e.timeStamp - g.pontos[0][0] > 80) g.pontos.shift();
  const y = g.base + (e.clientY - g.inicio) / g.escala;
  poe(y < 0 ? (quieto() ? 0 : -resiste(-y)) : g.podeFechar ? y : quieto() ? 0 : resiste(y));
}
function larga(e) {
  if (!g || e.pointerId !== g.id) return;
  const de = g; g = null;
  const { folha, veu, barra, y } = de;
  setTimeout(() => { if (g?.barra !== barra) barra.removeAttribute("data-toque"); }, de.andou ? 0 : 180);
  if (!folha.isConnected) return;
  if (!de.andou) {
    if (y || !de.naBarra || e.type !== "pointerup" || quieto()) return volta(folha, veu, y);
    // um toque só: a folha acena para baixo e mostra que dá para puxar
    const a = folha.animate([{ translate: "0 0" }, { translate: `0 ${ACENO}px`, offset: 0.35 }, { translate: "0 0" }], { duration: 320, easing: "ease-out", id: "ob-folha" });
    a.onfinish = () => { if (g?.folha !== folha) folha.removeAttribute("data-puxa"); };
    return;
  }
  const [t0, y0] = de.pontos[0], parado = e.timeStamp - de.pontos.at(-1)[0] > 80;
  const v = parado || e.timeStamp <= t0 ? 0 : (de.pontos.at(-1)[1] - y0) / de.escala / (e.timeStamp - t0); // px por ms, para baixo
  const vai = e.type === "pointerup" && de.podeFechar && y >= CURTO && (v >= VELOCIDADE || (y >= de.altura * PARTE && v > -VELOCIDADE));
  if (vai) fecha(de, v); else volta(folha, veu, y);
}

if (typeof document === "object" && !globalThis.__obFolha) {
  globalThis.__obFolha = true;
  document.addEventListener("pointerdown", pega);
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerup", larga);
  document.addEventListener("pointercancel", larga);
}
