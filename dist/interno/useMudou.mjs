"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { useState } from "react";
function useMudou(valor) {
  const [antes, setAntes] = useState(valor), [mudou, setMudou] = useState(false);
  if (antes !== valor) {
    setAntes(valor);
    setMudou(true);
  }
  return mudou;
}
export { useMudou };
