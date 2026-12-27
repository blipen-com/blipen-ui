import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "@blipen-com/ui/tokens.css";
import "@blipen-com/ui/blipen-ui.css";
import "@/exemplo/exemplo.css";
import { Idioma } from "@/exemplo/Idioma";
import { aparencia } from "@/exemplo/pedido";

export const metadata: Metadata = { title: "Blipen UI no Next.js" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
const FONTE = new URL("@blipen-com/ui/fonts/inter-latin-wght-normal.woff2", import.meta.url).href;

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { tema, idioma } = await aparencia();
  preload(FONTE, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    // as peças põem data-ponteiro no <html> antes de o React chegar, e a troca de tema muda data-theme
    <html lang={idioma} data-theme={tema} suppressHydrationWarning>
      <body className="ob"><Idioma idioma={idioma}>{children}</Idioma></body>
    </html>
  );
}
