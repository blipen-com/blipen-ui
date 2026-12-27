"use client";
// Num arquivo só dele: este vai em todas as páginas, então não deve trazer outras peças junto.
import type { ReactNode } from "react";
import { addMessages, LocaleRoot } from "@blipen-com/ui";
import { TEXTOS } from "./textos";

// Os textos do produto entram nas peças uma vez, no servidor e no navegador.
for (const [idioma, textos] of Object.entries(TEXTOS)) addMessages(idioma, Object.fromEntries(Object.entries(textos).map(([k, v]) => ["exemplo." + k, v])));

/** Em volta de toda a página: é daqui que as peças tiram o idioma, também no servidor. */
export function Idioma({ idioma, children }: { idioma: string; children: ReactNode }) {
  return <LocaleRoot locale={idioma}>{children}</LocaleRoot>;
}

