// Página feita na compilação: não há pedido para ler. O idioma vem do endereço e o tema, de um arquivo pequeno que roda
// antes do primeiro desenho. É um arquivo do próprio site, então a política não precisa liberar script nosso em linha.
import { notFound } from "next/navigation";
import "@blipen-com/ui/tokens.css";
import "@blipen-com/ui/blipen-ui.css";
import "@/exemplo/exemplo.css";
import { getLocales } from "@blipen-com/ui/servidor.mjs";
import { Idioma } from "@/exemplo/Idioma";

export const dynamicParams = false;
export const generateStaticParams = () => getLocales().map((lang) => ({ lang }));

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!getLocales().includes(lang)) notFound();
  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      <head><script src="/tema.js" /></head>
      <body className="ob"><Idioma idioma={lang}>{children}</Idioma></body>
    </html>
  );
}
