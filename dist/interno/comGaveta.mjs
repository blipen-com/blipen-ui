"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { FECHA_GAVETA } from "../interno/FECHA_GAVETA.mjs";
import { jsx } from "react/jsx-runtime";
import { temTexto } from "../interno/temTexto.mjs";
import { useEffect, useRef, useState } from "react";
function comGaveta(Campo) {
  return function CampoComGaveta(props) {
    const { error, hint, className } = props;
    const tem = temTexto(error), ultimo = useRef(null);
    const [antes, setAntes] = useState(tem), [fechando, setFechando] = useState(false);
    if (tem) ultimo.current = error;
    if (antes !== tem) {
      setAntes(tem);
      setFechando(antes && !tem && !error && !temTexto(hint));
    }
    useEffect(() => {
      if (!fechando) return;
      const id = setTimeout(() => setFechando(false), FECHA_GAVETA);
      return () => clearTimeout(id);
    }, [fechando]);
    return /* @__PURE__ */ jsx(Campo, { ...props, error: fechando ? ultimo.current : error, className: [className, fechando && "ob-fechando"].filter(Boolean).join(" ") || void 0 });
  };
}
export { comGaveta };
