// A dica do navegador (`title`) é uma caixa escura fora do Relevo. Aqui ela vira a nossa, em todo o sistema, e só aparece
// quando diz algo que a tela ainda não mostra: o nome de um botão de ícone ou um texto cortado.
const ESPERA = 500, SEGUIDA = 300;
let alvo = null, dica = null, relogio = 0, morna = 0, vigia = null;

const texto = (s) => (s ?? "").replace(/\s+/g, " ").trim();
const cortado = (el) => [el, ...el.querySelectorAll("*")].some((x) => x.scrollWidth > x.clientWidth + 1 && x.clientWidth > 0 && getComputedStyle(x).overflowX !== "visible");
const repete = (el, nome) => texto(el.textContent).includes(texto(nome)) && !cortado(el);

function guarda(el) {
  const nome = el.getAttribute("title");
  el.removeAttribute("title");
  el.dataset.dica = nome;
  if (nome && !el.hasAttribute("aria-label") && !el.hasAttribute("aria-labelledby") && !texto(el.textContent)) el.setAttribute("aria-label", nome);
}
function poe(el) {
  const r = el.getBoundingClientRect(), w = dica.offsetWidth, h = dica.offsetHeight, vao = 10, borda = 8;
  const cima = r.top - vao - h >= borda;
  dica.dataset.side = cima ? "top" : "bottom";
  dica.style.top = Math.round(cima ? r.top - vao - h : r.bottom + vao) + "px";
  dica.style.left = Math.round(Math.min(Math.max(borda, r.left + r.width / 2 - w / 2), document.documentElement.clientWidth - borda - w)) + "px";
}
function mostra() {
  const el = alvo, nome = el?.dataset.dica;
  if (!nome || !el.isConnected || repete(el, nome) || el.getAttribute("aria-expanded") === "true") return;
  dica = document.createElement("span");
  dica.className = "ui-tipc ob-nota";
  dica.setAttribute("popover", "manual");
  dica.setAttribute("aria-hidden", "true"); // o leitor de tela já lê o nome no próprio botão
  if (Date.now() < morna) dica.dataset.instant = "";
  dica.textContent = nome;
  (el.closest(".ob") ?? document.body).appendChild(dica);
  dica.showPopover?.();
  poe(el);
}
function esconde() {
  clearTimeout(relogio);
  if (dica) { dica.remove(); dica = null; morna = Date.now() + SEGUIDA; }
}
function solta() { esconde(); vigia?.disconnect(); alvo = null; }

function entra(e) {
  if (alvo && !(alvo.isConnected && alvo.contains(e.target))) solta();
  const el = e.target.closest?.("[title], [data-dica]");
  if (!el || el === alvo || !el.closest(".ob")) return;
  if (alvo) solta();
  // um `title` de fora do texto cortado também abriria a caixa escura: guarda os de quem está em volta
  for (let x = el; x && x.nodeType === 1; x = x.parentElement) if (x.hasAttribute("title")) guarda(x);
  if (e.pointerType === "touch" || el.closest(".ob-dica")) return; // dentro de Tooltip, a dica dele basta
  alvo = el;
  // o nome mudou com o mouse em cima (copiar virou copiado): a dica acompanha
  vigia = new MutationObserver(() => {
    if (!el.hasAttribute("title")) return;
    guarda(el);
    if (dica) { dica.textContent = el.dataset.dica; poe(el); }
  });
  vigia.observe(el, { attributes: true, attributeFilter: ["title"] });
  relogio = setTimeout(mostra, Date.now() < morna ? 0 : ESPERA);
}

if (typeof document === "object" && typeof document.addEventListener === "function" && typeof MutationObserver === "function" && !globalThis.__obDica) {
  globalThis.__obDica = true;
  document.addEventListener("pointerover", entra, true);
  document.documentElement?.addEventListener("pointerleave", solta);
  document.addEventListener("pointerdown", esconde, true);
  document.addEventListener("scroll", esconde, true);
  document.addEventListener("keydown", esconde, true);
}
