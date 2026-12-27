"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Anel } from "../interno/Anel.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { RITMO_SEGUIR } from "../interno/RITMO_SEGUIR.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
function NextButton({ state = "idle", icon = "arrow-right", label, onClick }) {
  const [solto, setSolto] = useState(true);
  useEffect(() => {
    if (state === "idle") return setSolto(true);
    setSolto(false);
    if (state !== "done") return;
    const id = setTimeout(() => setSolto(true), 1010);
    return () => clearTimeout(id);
  }, [state]);
  const livre = state === "idle" || state === "done" && solto;
  return /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-next", "data-ocupado": livre ? void 0 : "", "aria-label": label, "aria-busy": state === "reading" || void 0, onClick, children: [
    /* @__PURE__ */ jsx(Anel, { chapado: true, destino: livre ? "nada" : state === "done" ? "cheio" : "espera", size: 84, raio: 40, grosso: 3.4, classe: "ob-anel--fora", prende: true, ritmo: RITMO_SEGUIR }),
    /* @__PURE__ */ jsx(Icon, { name: icon, size: 22, strokeWidth: "2.2" })
  ] });
}
export { NextButton };
