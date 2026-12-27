/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
const LOCALES = ["pt-BR", "en", "es", "fr", "de", "it"];
const RTL = /* @__PURE__ */ new Set(["ar", "he", "fa", "ur"]);
export function getLocales() {
  return [...LOCALES];
}
export function matchLocale(tag, locales = LOCALES) {
  if (!tag) return null;
  const want = String(tag).replace("_", "-").toLowerCase(), base = want.split("-")[0];
  return locales.find((k) => k.toLowerCase() === want) ?? locales.find((k) => k.toLowerCase().split("-")[0] === base) ?? null;
}
export function requestLocale({ chosen, acceptLanguage, fallback = "en", locales = LOCALES } = {}) {
  const pedidos = String(acceptLanguage ?? "").split(",").map((p) => {
    const [tag, ...resto] = p.trim().split(";"), q = resto.find((r) => r.trim().startsWith("q="));
    return { tag, q: q ? Number(q.trim().slice(2)) || 0 : 1 };
  }).filter((p) => p.q > 0).sort((a, b) => b.q - a.q);
  for (const tag of [chosen, ...pedidos.map((p) => p.tag)]) {
    const achou = matchLocale(tag, locales);
    if (achou) return achou;
  }
  return fallback;
}
export function requestTheme(chosen) {
  return chosen === "light" ? "light" : "dark";
}
export function isRtl(tag) {
  return RTL.has(String(tag).toLowerCase().split("-")[0]);
}
