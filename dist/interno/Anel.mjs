"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx } from "react/jsx-runtime";
import { traco } from "../interno/traco.mjs";
import { useRef } from "react";
import { useTraco } from "../interno/useTraco.mjs";
function Anel({ destino, size, raio, grosso, classe = "", prende, chapado, ritmo }) {
  const ref = useRef(null);
  useTraco(ref, destino, (el) => traco([el], () => ({ raio, grosso, centro: size / 2 }), { prende, chapado, ritmo }));
  return /* @__PURE__ */ jsx("span", { ref, className: "ob-anel " + classe, "aria-hidden": "true", style: { "--anel": size + "px" } });
}
export { Anel };
