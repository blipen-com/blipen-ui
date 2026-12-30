"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import "../interno/comportamentos.mjs";
import { Icon } from "../pecas/Icon.mjs";
import { jsx } from "react/jsx-runtime";
function ItemMark({ initial, icon, src, srcTone, picture, size = "md" }) {
  const px = size === "lg" ? 30 : size === "sm" ? 18 : 22;
  const cls = "ob-tile ob-tile--mark" + (size !== "md" ? " ob-tile--" + size : "");
  return /* @__PURE__ */ jsx("span", { className: cls, "aria-hidden": "true", children: picture ? /* @__PURE__ */ jsx("img", { className: "ob-tile__foto", src: picture, alt: "" }) : src ? /* @__PURE__ */ jsx("img", { src, alt: "", width: px, height: px, "data-tone": srcTone }) : icon ? /* @__PURE__ */ jsx(Icon, { name: icon, size: px }) : initial });
}
export { ItemMark };
