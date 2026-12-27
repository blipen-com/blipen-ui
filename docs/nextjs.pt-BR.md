# Usar no Next.js

[English](nextjs.md) · **Português**

O exemplo completo está em [`exemplos/next/`](../exemplos/next/).

## 1. Instalar

`npm install --save-exact @blipen-com/ui`. Nada precisa ir em `transpilePackages`.

## 2. Textos do produto e idioma

As peças já têm os seis idiomas. O produto acrescenta os dele com `addMessages` e lê com `t("produto.chave")` nos componentes do cliente. Este arquivo vai em todas as páginas: não importe outras peças nele.

`src/app/Idioma.tsx`

```tsx
"use client";
import type { ReactNode } from "react";
import { addMessages, LocaleRoot } from "@blipen-com/ui";

addMessages("pt-BR", { "produto.tema": "Tema escuro", "produto.itens": { one: "{count} item", other: "{count} itens" } });
addMessages("en", { "produto.tema": "Dark theme", "produto.itens": { one: "{count} item", other: "{count} items" } });

export function Idioma({ idioma, children }: { idioma: string; children: ReactNode }) {
  return <LocaleRoot locale={idioma}>{children}</LocaleRoot>;
}
```

O `LocaleRoot` fica em volta de **toda** a página. No servidor é dele que as peças tiram o idioma: sem ele saem em inglês e não batem com o navegador. Um texto que falta em um idioma sai em inglês.

## 3. Tema, idioma, CSS e fonte no `layout`

O tema e o idioma escolhidos ficam em cookie, e o servidor já escreve o `<html>` certo. Por isso nada pisca e nenhum script é preciso.

`src/app/layout.tsx`

```tsx
import { cookies, headers } from "next/headers";
import { preload } from "react-dom";
import "@blipen-com/ui/tokens.css";
import "@blipen-com/ui/blipen-ui.css";
import "./pagina.css";
import { requestLocale, requestTheme } from "@blipen-com/ui/servidor.mjs";
import { Idioma } from "./Idioma";

const FONTE = new URL("@blipen-com/ui/fonts/inter-latin-wght-normal.woff2", import.meta.url).href;

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [c, h] = await Promise.all([cookies(), headers()]);
  const tema = requestTheme(c.get("tema")?.value);
  const idioma = requestLocale({ chosen: c.get("idioma")?.value, acceptLanguage: h.get("accept-language"), fallback: "pt-BR" });
  preload(FONTE, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={idioma} data-theme={tema} suppressHydrationWarning>
      <body className="ob"><Idioma idioma={idioma}>{children}</Idioma></body>
    </html>
  );
}
```

`src/app/pagina.css`

```css
html, body { margin: 0; min-height: 100%; }
body { background: var(--color-page); color: var(--color-ink); }
```

- **Ordem do CSS:** `tokens.css`, `blipen-ui.css` e depois o do produto. O CSS de cada item vem junto com a peça.
- **Peça do produto feita sobre a biblioteca:** `@blipen-com/ui/apoio.mjs` traz o traço, o anel e o movimento das peças daqui (`Anel`, `traco`, `useTraco`, `reta`, `useEntraEmFoco`, `quieto`), para a sua se mexer igual. Só em componente do cliente.
- **Fonte:** `tokens.css` já declara a Inter; o `preload` só faz ela chegar mais cedo. Não use `next/font`: ele cria outro nome de família.
- **`suppressHydrationWarning`** só no `<html>`: as peças marcam ali se a pessoa usa mouse ou teclado, antes de o React chegar.

## 4. Trocar tema e idioma

`src/app/Trocas.tsx`

```tsx
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Select, t, ThemeSwitch, useLocale } from "@blipen-com/ui";

const guarda = (nome: string, valor: string) => {
  document.cookie = `${nome}=${valor}; path=/; max-age=31536000; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
};

export function TrocaTema({ tema: inicial }: { tema: "light" | "dark" }) {
  const [tema, setTema] = useState(inicial);
  return <ThemeSwitch theme={tema} label={t("produto.tema")} onChange={(novo) => { document.documentElement.dataset.theme = novo; guarda("tema", novo); setTema(novo); }} />;
}

export function TrocaIdioma() {
  const router = useRouter(), idioma = useLocale();
  return <Select aria-label="Idioma" value={idioma} onChange={(novo) => { guarda("idioma", novo); router.refresh(); }} options={[{ value: "pt-BR", label: "Português" }, { value: "en", label: "English" }]} />;
}
```

O `ThemeSwitch` já faz o círculo da troca. Trocar o idioma remonta a página: o que estava digitado se perde.

`src/app/page.tsx`

```tsx
import { cookies } from "next/headers";
import { Button, Card, CardContent, CardHeader, TextField } from "@blipen-com/ui";
import { requestTheme } from "@blipen-com/ui/servidor.mjs";
import { TrocaIdioma, TrocaTema } from "./Trocas";

export default async function Pagina() {
  const c = await cookies();
  return (
    <main style={{ display: "grid", gap: 24, maxWidth: 480, margin: "0 auto", padding: 32 }}>
      <TrocaTema tema={requestTheme(c.get("tema")?.value)} />
      <TrocaIdioma />
      <Card>
        <CardHeader title="Projeto" />
        <CardContent><TextField label="Nome" optional /></CardContent>
      </Card>
      <Button icon="check">Salvar</Button>
    </main>
  );
}
```

## 5. Política de segurança (CSP)

Cada pedido ganha um número, que o Next põe nos scripts dele. Script sem o número não roda.

`src/proxy.ts`

```ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(pedido: NextRequest) {
  const nonce = btoa(crypto.randomUUID()), dev = process.env.NODE_ENV !== "production";
  const politica = [
    "default-src 'self'", `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`, "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "media-src 'self' blob:", "font-src 'self'", `connect-src 'self'${dev ? " ws:" : ""}`, "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
  ].join("; ");
  const headers = new Headers(pedido.headers);
  headers.set("content-security-policy", politica);
  const resposta = NextResponse.next({ request: { headers } });
  resposta.headers.set("content-security-policy", politica);
  return resposta;
}
export const config = { matcher: ["/((?!_next/|favicon\\.ico$).*)"] };
```

O estilo em linha precisa ficar liberado (`style-src 'unsafe-inline'`): as peças trazem o CSS em `<style>` e usam o atributo `style`.

**Página estática** (feita na compilação) não tem pedido para ler. O idioma vem do endereço (`/[lang]`), e o tema, de um arquivo pequeno do próprio site, `<script src="/tema.js" />` no `<head>`, que roda antes do primeiro desenho. O número da política não funciona nela, e os scripts do próprio Next pedem `'unsafe-inline'`: página com dado sensível deve ser dinâmica. Ver `exemplos/next/src/app/(estatica)` e `exemplos/next/public/tema.js`.

## 6. O que muda entre servidor e cliente

| Na página do servidor | Onde fica |
| --- | --- |
| Usar as peças com texto, número e elementos (`trigger`, `footer`, `icon`, filhos) | Direto na página |
| Passar função: `onClick`, `onChange`, `format`, o `trigger` do `DropdownMenu`, o filho em função do `FormField` | Em um componente com `"use client"` |
| `t`, `setLocale`, `useLocale`, `trocaTema` | Só em componente do cliente. No servidor, use o dicionário do produto |
| Saber o idioma e o tema do pedido | `@blipen-com/ui/servidor.mjs`: `requestLocale`, `requestTheme`, `matchLocale`, `getLocales`, `isRtl` |

Não chame `setLocale` no servidor: ele vale para todos os pedidos. O idioma de cada um vem do `LocaleRoot`.

## 7. Peso

Cada página carrega só as peças que usa. Um botão soma cerca de 13 KB comprimidos, e quase tudo isso é a base comum (idiomas, ícones, comportamentos), que não se repete na peça seguinte. Se o projeto compila com `next build --webpack`, importe cada peça do arquivo dela, `@blipen-com/ui/pecas/Button.mjs`: pelo arquivo geral, o webpack leva todas quando quem importa é uma página do servidor.



---

[Blipen UI](../README.pt-BR.md)
