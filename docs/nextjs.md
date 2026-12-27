# Using it with Next.js

**English** · [Português](nextjs.pt-BR.md)

The full example is in [`exemplos/next/`](../exemplos/next/), with names in Portuguese.

## 1. Install

`npm install --save-exact @blipen-com/ui`. Nothing needs to go in `transpilePackages`.

## 2. Product text and language

The components already have all six languages. The product adds its own text with `addMessages` and reads it with `t("product.key")` in client components. This file goes on every page: do not import other components in it.

`src/app/Locale.tsx`

```tsx
"use client";
import type { ReactNode } from "react";
import { addMessages, LocaleRoot } from "@blipen-com/ui";

addMessages("pt-BR", { "product.theme": "Dark theme", "product.items": { one: "{count} item", other: "{count} itens" } });
addMessages("en", { "product.theme": "Dark theme", "product.items": { one: "{count} item", other: "{count} items" } });

export function Locale({ locale, children }: { locale: string; children: ReactNode }) {
  return <LocaleRoot locale={locale}>{children}</LocaleRoot>;
}
```

`LocaleRoot` goes around the **whole** page. On the server, it is where the components get the language: without it they come out in English and do not match the browser. Text missing in a language comes out in English.

## 3. Theme, language, CSS and font in the `layout`

The chosen theme and language are kept in cookies, and the server already writes the right `<html>`. So nothing flashes and no script is needed.

`src/app/layout.tsx`

```tsx
import { cookies, headers } from "next/headers";
import { preload } from "react-dom";
import "@blipen-com/ui/tokens.css";
import "@blipen-com/ui/blipen-ui.css";
import "./page.css";
import { requestLocale, requestTheme } from "@blipen-com/ui/servidor.mjs";
import { Locale } from "./Locale";

const FONT = new URL("@blipen-com/ui/fonts/inter-latin-wght-normal.woff2", import.meta.url).href;

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [c, h] = await Promise.all([cookies(), headers()]);
  const theme = requestTheme(c.get("theme")?.value);
  const locale = requestLocale({ chosen: c.get("locale")?.value, acceptLanguage: h.get("accept-language"), fallback: "en" });
  preload(FONT, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={locale} data-theme={theme} suppressHydrationWarning>
      <body className="ob"><Locale locale={locale}>{children}</Locale></body>
    </html>
  );
}
```

`src/app/page.css`

```css
html, body { margin: 0; min-height: 100%; }
body { background: var(--color-page); color: var(--color-ink); }
```

- **CSS order:** `tokens.css`, `blipen-ui.css` and then the product's own. The CSS of each item comes with the component.
- **A product component built on the library:** `@blipen-com/ui/apoio.mjs` brings the line, the ring and the motion of these components (`Anel`, `traco`, `useTraco`, `reta`, `useEntraEmFoco`, `quieto`), so yours moves the same way. Client components only.
- **Font:** `tokens.css` already declares Inter; `preload` only makes it arrive sooner. Do not use `next/font`: it creates another family name.
- **`suppressHydrationWarning`** only on `<html>`: the components mark there whether the person uses a mouse or a keyboard, before React arrives.

## 4. Changing theme and language

`src/app/Switches.tsx`

```tsx
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Select, t, ThemeSwitch, useLocale } from "@blipen-com/ui";

const save = (name: string, value: string) => {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
};

export function ThemeToggle({ theme: initial }: { theme: "light" | "dark" }) {
  const [theme, setTheme] = useState(initial);
  return <ThemeSwitch theme={theme} label={t("product.theme")} onChange={(next) => { document.documentElement.dataset.theme = next; save("theme", next); setTheme(next); }} />;
}

export function LocalePicker() {
  const router = useRouter(), locale = useLocale();
  return <Select aria-label="Language" value={locale} onChange={(next) => { save("locale", next); router.refresh(); }} options={[{ value: "pt-BR", label: "Português" }, { value: "en", label: "English" }]} />;
}
```

`ThemeSwitch` already draws the circle of the change. Changing the language remounts the page: whatever was typed is lost.

`src/app/page.tsx`

```tsx
import { cookies } from "next/headers";
import { Button, Card, CardContent, CardHeader, TextField } from "@blipen-com/ui";
import { requestTheme } from "@blipen-com/ui/servidor.mjs";
import { LocalePicker, ThemeToggle } from "./Switches";

export default async function Page() {
  const c = await cookies();
  return (
    <main style={{ display: "grid", gap: 24, maxWidth: 480, margin: "0 auto", padding: 32 }}>
      <ThemeToggle theme={requestTheme(c.get("theme")?.value)} />
      <LocalePicker />
      <Card>
        <CardHeader title="Project" />
        <CardContent><TextField label="Name" optional /></CardContent>
      </Card>
      <Button icon="check">Save</Button>
    </main>
  );
}
```

## 5. Security policy (CSP)

Each request gets a number, which Next puts on its scripts. A script without the number does not run.

`src/proxy.ts`

```ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID()), dev = process.env.NODE_ENV !== "production";
  const policy = [
    "default-src 'self'", `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`, "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "media-src 'self' blob:", "font-src 'self'", `connect-src 'self'${dev ? " ws:" : ""}`, "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
  ].join("; ");
  const headers = new Headers(request.headers);
  headers.set("content-security-policy", policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("content-security-policy", policy);
  return response;
}
export const config = { matcher: ["/((?!_next/|favicon\\.ico$).*)"] };
```

Inline styles have to be allowed (`style-src 'unsafe-inline'`): the components bring their CSS in `<style>` and use the `style` attribute.

**A static page** (made at build time) has no request to read. The language comes from the address (`/[lang]`) and the theme from a small file on the site itself, `<script src="/tema.js" />` in the `<head>`, which runs before the first paint. The policy number does not work there, and Next's own scripts need `'unsafe-inline'`: a page with sensitive data should be dynamic. See `exemplos/next/src/app/(estatica)` and `exemplos/next/public/tema.js`.

## 6. What changes between server and client

| On a server page | Where it goes |
| --- | --- |
| Using components with text, numbers and elements (`trigger`, `footer`, `icon`, children) | Straight on the page |
| Passing a function: `onClick`, `onChange`, `format`, the `trigger` of `DropdownMenu`, the function child of `FormField` | In a component with `"use client"` |
| `t`, `setLocale`, `useLocale`, `trocaTema` | Client components only. On the server, use the product's own dictionary |
| Knowing the language and theme of the request | `@blipen-com/ui/servidor.mjs`: `requestLocale`, `requestTheme`, `matchLocale`, `getLocales`, `isRtl` |

Do not call `setLocale` on the server: it applies to every request. The language of each one comes from `LocaleRoot`.

## 7. Weight

Each page loads only the components it uses. A button adds about 13 KB compressed, and almost all of that is the shared base (languages, icons, behaviors), which the next component does not repeat. If the project builds with `next build --webpack`, import each component from its own file, `@blipen-com/ui/pecas/Button.mjs`: through the main file, webpack takes all of them when the importer is a server page.

---

[Blipen UI](../README.md)
