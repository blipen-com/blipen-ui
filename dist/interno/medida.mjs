"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { formatNumber } from "../interno/idiomas.mjs";
export const ehNumero = (v) => typeof v === "number" && Number.isFinite(v);
export const numero = (n) => formatNumber(n, n !== 0 && Math.abs(n) < 0.01 ? { maximumSignificantDigits: 3 } : void 0);
export function comUnidade(n, unidade) {
  if (unidade === "%") return formatNumber(n / 100, { style: "percent", maximumFractionDigits: 2 });
  return numero(n) + (unidade ? " " + unidade : "");
}
