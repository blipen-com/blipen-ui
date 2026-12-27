// Com a letra grande, os nomes das abas do celular não crescem. Segurar uma aba mostra o ícone e o nome dela em tamanho grande.
// Um ouvinte só, na página, como em folha.js: vale para toda `.ob-tabbar` dentro de `.ob-app[data-letra="grande"]`.
// O quadro é só para os olhos: o leitor de tela já lê o nome da aba.
const SEGURA = 500, ANDA = 10; // ms até aparecer; px que o dedo pode andar antes disso
let g = null;

const abaEm = (barra, x, y) => [...barra.querySelectorAll(".ob-tab")].find((a) => { const c = a.getBoundingClientRect(); return x >= c.left && x <= c.right && y >= c.top && y <= c.bottom; });
function mostra(aba) {
  if (g.aba === aba && g.quadro) return;
  g.aba = aba;
  if (!aba) { g.quadro?.remove(); g.quadro = null; return; }
  if (!g.quadro) {
    g.quadro = document.createElement("div");
    g.quadro.className = "ob-aba-grande"; g.quadro.setAttribute("aria-hidden", "true");
    g.barra.closest(".ob-app").append(g.quadro);
  }
  const nome = document.createElement("span");
  nome.textContent = aba.querySelector(".ob-tab__label")?.textContent ?? "";
  g.quadro.replaceChildren(aba.querySelector(".ob-tab__icon svg").cloneNode(true), nome);
}
function larga() { if (!g) return; clearTimeout(g.espera); g.quadro?.remove(); g = null; }
function pega(e) {
  if (!e.isPrimary || e.button !== 0) return;
  larga();
  const aba = e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');
  if (!aba) return;
  g = { id: e.pointerId, barra: aba.closest(".ob-tabbar"), x: e.clientX, y: e.clientY, aba: null, quadro: null, viu: false };
  g.espera = setTimeout(() => { g.viu = true; mostra(aba); }, SEGURA);
}
function anda(e) {
  if (!g || e.pointerId !== g.id) return;
  if (g.viu) mostra(abaEm(g.barra, e.clientX, e.clientY));
  else if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > ANDA) larga();
}
function solta(e) {
  if (!g || e.pointerId !== g.id) return;
  const { viu, aba } = g; larga();
  if (!viu) return;
  // o clique do navegador pode vir ou não depois de segurar: vale só o nosso, na aba que estava no quadro
  const engole = (c) => { if (c.isTrusted) { c.preventDefault(); c.stopPropagation(); } };
  addEventListener("click", engole, true); setTimeout(() => removeEventListener("click", engole, true), 80);
  aba?.click();
}
if (typeof document !== "undefined") {
  addEventListener("pointerdown", pega, true);
  addEventListener("pointermove", anda, true);
  addEventListener("pointerup", solta, true);
  addEventListener("pointercancel", (e) => { if (g?.id === e.pointerId) larga(); }, true);
  addEventListener("contextmenu", (e) => { if (e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')) e.preventDefault(); }, true);
}
