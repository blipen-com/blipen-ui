import { readdirSync } from "node:fs"; import { join } from "node:path"; import type { Page } from "@playwright/test";
export const UI = join(__dirname, "../../.."), IDIOMAS = ["pt-BR", "en", "es", "fr", "de", "it"];
export const PECAS = readdirSync(join(UI, "components")).filter((n) => /^[A-Z]/.test(n)).sort();

/** Guarda tudo o que o navegador reclama: erro, aviso, erro de hidratação e o que a política de segurança barrou. */
export function ouve(page: Page) {
  const queixas: string[] = [];
  // o Chromium sem janela lê de volta o que o WebGL desenhou, para montar a tela, e avisa que isso é lento. A peça não lê nada (não há readPixels em src/)
  const doChromium = /GL Driver Message .*GPU stall due to ReadPixels/;
  page.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !doChromium.test(m.text())) queixas.push(m.text().slice(0, 1500)); });
  page.on("pageerror", (e) => queixas.push(String(e).slice(0, 1500)));
  return queixas;
}
/** Espera o React assumir a página. */
export const hidratada = (page: Page) => page.waitForFunction(() => { const v = document.querySelector("body > div, body p, body main"); return !!v && Object.keys(v).some((k) => k.startsWith("__reactFiber")); });
export const biscoitos = (page: Page, valores: Record<string, string>) => page.context().addCookies(Object.entries(valores).map(([name, value]) => ({ name, value, domain: "127.0.0.1", path: "/" })));
