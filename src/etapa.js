// A etapa solta (StepDialog) é um diálogo: enquanto ela está aberta, o que ficou atrás não recebe toque, foco nem leitor de tela.
// Ao abrir, o foco vai para a ficha; ao fechar, volta para quem a abriu.
// a barra da janela nunca fica presa: ela move, minimiza e fecha o app
const BARRA = ".ob-titlebar", JANELA = ":scope > .ob-titlebar, :scope > * > .ob-titlebar";
const presos = new Set();
let aberta = null, veio = null;
function prende() {
  const etapa = [...document.getElementsByClassName("ob-etapa")].filter((x) => x.querySelector(":scope > .ob-etapa__rola") && !x.closest("[data-copia]")).pop() ?? null;
  if (etapa === aberta) return;
  presos.forEach((x) => { x.inert = false; });
  presos.clear();
  const antes = aberta;
  aberta = etapa;
  if (!etapa) { if (veio?.isConnected) veio.focus({ preventScroll: true }); veio = null; return; }
  if (!antes) veio = document.activeElement === document.body ? null : document.activeElement;
  for (let no = etapa; no.parentElement && !no.matches(".ob-app") && no.parentElement.closest(".ob"); no = no.parentElement)
    for (const irmao of no.parentElement.children) if (irmao !== no && !irmao.inert && !irmao.hasAttribute("data-copia") && !irmao.matches("style, script") && !irmao.matches(BARRA) && !irmao.querySelector(JANELA)) { irmao.inert = true; presos.add(irmao); }
  const ficha = etapa.querySelector(".ob-step");
  if (ficha && veio) { ficha.tabIndex = -1; ficha.focus({ preventScroll: true }); }
}
if (typeof MutationObserver === "function" && typeof document === "object" && !globalThis.__obEtapa) {
  globalThis.__obEtapa = new MutationObserver(prende);
  globalThis.__obEtapa.observe(document, { childList: true, subtree: true });
}
