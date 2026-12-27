"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { useState } from "react";
function useVezes(valor) {
  const [antes, setAntes] = useState(valor), [vezes, setVezes] = useState(0);
  if (antes !== valor) {
    setAntes(valor);
    setVezes(vezes + 1);
  }
  return vezes;
}
export { useVezes };
