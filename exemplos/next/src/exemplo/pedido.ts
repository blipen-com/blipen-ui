import { cookies, headers } from "next/headers";
import { requestLocale, requestTheme } from "@blipen-com/ui/servidor.mjs";

/** O tema e o idioma deste pedido: o que a pessoa escolheu, guardado em cookie, ou o do navegador. */
export async function aparencia() {
  const [c, h] = await Promise.all([cookies(), headers()]);
  return { tema: requestTheme(c.get("tema")?.value), idioma: requestLocale({ chosen: c.get("idioma")?.value, acceptLanguage: h.get("accept-language"), fallback: "pt-BR" }) };
}
