"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx } from "react/jsx-runtime";
import { useMemo } from "react";
import { desenhaQr } from "../interno/qr.mjs";
const MARGEM = 4;
export function QrCode({ value, label, size = 164, className, ...rest }) {
  const { lado, d } = useMemo(() => desenhaQr(value), [value]), total = lado + 2 * MARGEM;
  return /* @__PURE__ */ jsx("div", { ...rest, className: ["ob-qr", className].filter(Boolean).join(" "), children: /* @__PURE__ */ jsx("svg", { role: "img", "aria-label": label, viewBox: `${-MARGEM} ${-MARGEM} ${total} ${total}`, width: Math.ceil(size * total / lado), shapeRendering: "crispEdges", children: /* @__PURE__ */ jsx("path", { d }) }) });
}
