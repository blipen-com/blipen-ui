"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
const BARRA = ".ob-titlebar", JANELA = ":scope > .ob-titlebar, :scope > * > .ob-titlebar";
const presos = /* @__PURE__ */ new Set();
let aberta = null, veio = null;
function prende() {
  const etapa = [...document.getElementsByClassName("ob-etapa")].filter((x) => x.querySelector(":scope > .ob-etapa__rola") && !x.closest("[data-copia]")).pop() ?? null;
  if (etapa === aberta) return;
  presos.forEach((x) => {
    x.inert = false;
  });
  presos.clear();
  const antes = aberta;
  aberta = etapa;
  if (!etapa) {
    if (veio?.isConnected) veio.focus({ preventScroll: true });
    veio = null;
    return;
  }
  if (!antes) veio = document.activeElement === document.body ? null : document.activeElement;
  for (let no = etapa; no.parentElement && !no.matches(".ob-app") && no.parentElement.closest(".ob"); no = no.parentElement)
    for (const irmao of no.parentElement.children) if (irmao !== no && !irmao.inert && !irmao.hasAttribute("data-copia") && !irmao.matches("style, script") && !irmao.matches(BARRA) && !irmao.querySelector(JANELA)) {
      irmao.inert = true;
      presos.add(irmao);
    }
  const ficha = etapa.querySelector(".ob-step");
  if (ficha && veio) {
    ficha.tabIndex = -1;
    ficha.focus({ preventScroll: true });
  }
}
if (typeof MutationObserver === "function" && typeof document === "object" && !globalThis.__obEtapa) {
  globalThis.__obEtapa = new MutationObserver(prende);
  globalThis.__obEtapa.observe(document, { childList: true, subtree: true });
}
