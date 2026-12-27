"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { BlipenMark } from "../pecas/BlipenMark.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx } from "react/jsx-runtime";
const asIcon = (icon, size) => icon === "blipen" ? /* @__PURE__ */ jsx(BlipenMark, { size: size ?? 14 }) : typeof icon === "string" ? /* @__PURE__ */ jsx(Icon, { name: icon, size }) : icon;
export { asIcon };
