// O que uma página do servidor precisa saber antes de desenhar: o idioma e o tema do pedido. Sem React e sem estado,
// para poder rodar em página do servidor, em proxy.ts e em rota. Os idiomas são os de i18n.jsx, postos aqui na montagem.
const LOCALES = __LOCALES__;
const RTL = new Set(["ar", "he", "fa", "ur"]);

/** Os idiomas que vêm com as peças. */
export function getLocales() { return [...LOCALES]; }

/** O idioma disponível mais próximo de um código como "pt", "es-MX" ou "en_GB"; null se não houver. `locales` troca a lista. */
export function matchLocale(tag, locales = LOCALES) {
  if (!tag) return null;
  const want = String(tag).replace("_", "-").toLowerCase(), base = want.split("-")[0];
  return locales.find((k) => k.toLowerCase() === want) ?? locales.find((k) => k.toLowerCase().split("-")[0] === base) ?? null;
}

/** O idioma do pedido: o que a pessoa escolheu; senão o do navegador (cabeçalho accept-language); senão `fallback`. */
export function requestLocale({ chosen, acceptLanguage, fallback = "en", locales = LOCALES } = {}) {
  const pedidos = String(acceptLanguage ?? "").split(",").map((p) => {
    const [tag, ...resto] = p.trim().split(";"), q = resto.find((r) => r.trim().startsWith("q="));
    return { tag, q: q ? Number(q.trim().slice(2)) || 0 : 1 };
  }).filter((p) => p.q > 0).sort((a, b) => b.q - a.q);
  for (const tag of [chosen, ...pedidos.map((p) => p.tag)]) { const achou = matchLocale(tag, locales); if (achou) return achou; }
  return fallback;
}

/** O tema do pedido: só "light" muda; qualquer outro valor é o escuro, que é o padrão. */
export function requestTheme(chosen) { return chosen === "light" ? "light" : "dark"; }

/** true quando o idioma se escreve da direita para a esquerda. */
export function isRtl(tag) { return RTL.has(String(tag).toLowerCase().split("-")[0]); }
