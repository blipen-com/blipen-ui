"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
const MARCA = "data-ponteiro", SOLTAS = ["Shift", "Control", "Alt", "Meta", "CapsLock"];
if (typeof document !== "undefined") {
  const raiz = document.documentElement;
  raiz.setAttribute(MARCA, "");
  addEventListener("pointerdown", () => raiz.setAttribute(MARCA, ""), true);
  addEventListener("keydown", (e) => {
    if (!SOLTAS.includes(e.key) && !e.metaKey && !e.ctrlKey) raiz.removeAttribute(MARCA);
  }, true);
}
