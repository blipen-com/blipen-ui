"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Select, t, ThemeSwitch } from "@blipen-com/ui";

const guarda = (nome: string, valor: string) => { document.cookie = `${nome}=${valor}; path=/; max-age=31536000; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`; };

export function TrocaTema({ tema: inicial }: { tema: "light" | "dark" }) {
  const [tema, setTema] = useState(inicial);
  return <ThemeSwitch theme={tema} label={t("exemplo.tema")} onChange={(novo) => { document.documentElement.dataset.theme = novo; guarda("tema", novo); setTema(novo); }} />;
}

const NOMES = { "pt-BR": "Português (Brasil)", en: "English", es: "Español", fr: "Français", de: "Deutsch", it: "Italiano" };
export function TrocaIdioma({ idioma }: { idioma: string }) {
  const router = useRouter();
  return <Select aria-label={t("exemplo.idioma")} value={idioma} onChange={(novo) => { guarda("idioma", novo); router.refresh(); }} options={Object.entries(NOMES).map(([value, label]) => ({ value, label }))} />;
}
