# Blipen UI

Componentes React da Blipen, com o visual **Relevo**: uma superfície só, separada por luz e sombra, com o laranja como única cor de marca.

- Tema escuro e tema claro, com contraste de pelo menos 4,5:1 no texto.
- Textos das peças em português, inglês, espanhol, francês, alemão e italiano.
- Next.js 16 com App Router e React 19: hidratação sem aviso, componentes de servidor e política de segurança com número por pedido.
- Cada página carrega só as peças que usa. Nenhuma dependência além do React.

> Antes da 1.0.0, uma versão nova pode quebrar algo. Instale com o número exato e leia o [CHANGELOG](CHANGELOG.md) antes de subir.

## Instalar

```bash
npm install --save-exact @blipen-com/ui
```

Em um projeto com empacotador, React 18 ou mais novo. No Next.js, React 19.

```tsx
import { Button } from "@blipen-com/ui";
```

Carregue `@blipen-com/ui/tokens.css` e depois `@blipen-com/ui/blipen-ui.css`, ponha a classe `ob` na raiz e pinte o fundo da página com `var(--color-page)`. O tema vem de `data-theme` (`dark` ou `light`) e o idioma, de `lang`, os dois no `<html>`.

| Endereço | O que é |
| --- | --- |
| `@blipen-com/ui` | Todas as peças, os idiomas e os tipos |
| `@blipen-com/ui/pecas/<Peça>.mjs` | Uma peça só |
| `@blipen-com/ui/servidor.mjs` | Idioma e tema do pedido, para página do servidor |
| `@blipen-com/ui/tokens.css`, `@blipen-com/ui/blipen-ui.css` | O visual |
| `@blipen-com/ui/tokens.json` | Os mesmos tokens, para outras ferramentas |
| `@blipen-com/ui/fonts/*` | A fonte Inter |

## Peças

`AlertDialog`, `ArcSlider`, `Avatar`, `AvatarGroup`, `Badge`, `BlipenMark`, `Breadcrumb`, `Button`, `Calendar`, `Card`, `CardContent`, `CardFooter`, `CardHeader`, `Checkbox`, `CodeBlock`, `Dial`, `Dialog`, `DropdownMenu`, `Dropzone`, `EmptyState`, `FileItem`, `FileUpload`, `FormField`, `Icon`, `IconButton`, `ItemMark`, `Kbd`, `Keypad`, `Loading`, `LocaleRoot`, `NavItem`, `NotificationStack`, `NumberInput`, `OtpInput`, `PermissionDial`, `PermissionFlow`, `PermissionRow`, `Popover`, `PricingTable`, `ProgressBar`, `ProgressTracker`, `ScrollArea`, `ScrollSelect`, `SegmentedControl`, `Select`, `Separator`, `Skeleton`, `Spinner`, `StatCard`, `StepDialog`, `StepDots`, `Switch`, `TabItem`, `TagInput`, `TextArea`, `TextField`, `ThemeSwitch`, `ToggleGroup`, `Tooltip`, `TreeView`, `TrendChart`.

A documentação e a prévia de cada uma estão em `components/<Peça>/`, no repositório. Cores, letra, forma, movimento e ícones estão em `REGRAS.md`.

## Usar no Next.js

O exemplo completo está em `exemplos/next/`, no repositório.

### 1. Instalar

`npm install --save-exact @blipen-com/ui`. Nada precisa ir em `transpilePackages`.

### 2. Textos do produto e idioma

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

### 3. Tema, idioma, CSS e fonte no `layout`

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

### 4. Trocar tema e idioma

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

### 5. Política de segurança (CSP)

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

### 6. O que muda entre servidor e cliente

| Na página do servidor | Onde fica |
| --- | --- |
| Usar as peças com texto, número e elementos (`trigger`, `footer`, `icon`, filhos) | Direto na página |
| Passar função: `onClick`, `onChange`, `format`, o `trigger` do `DropdownMenu`, o filho em função do `FormField` | Em um componente com `"use client"` |
| `t`, `setLocale`, `useLocale`, `trocaTema` | Só em componente do cliente. No servidor, use o dicionário do produto |
| Saber o idioma e o tema do pedido | `@blipen-com/ui/servidor.mjs`: `requestLocale`, `requestTheme`, `matchLocale`, `getLocales`, `isRtl` |

Não chame `setLocale` no servidor: ele vale para todos os pedidos. O idioma de cada um vem do `LocaleRoot`.

### 7. Peso

Cada página carrega só as peças que usa. Um botão soma cerca de 13 KB comprimidos, e quase tudo isso é a base comum (idiomas, ícones, comportamentos), que não se repete na peça seguinte. Se o projeto compila com `next build --webpack`, importe cada peça do arquivo dela, `@blipen-com/ui/pecas/Button.mjs`: pelo arquivo geral, o webpack leva todas quando quem importa é uma página do servidor.

## Trabalhar na biblioteca

`npm install` e depois `npm run build` montam `dist/`, que fica no git; `npm run check` confere se está em dia.

- `src/`: as peças. `itens/` são os itens da affectUI, sem edição; `pecas.jsx` os veste com o Relevo e acrescenta as peças da casa. `indicador.jsx`, `grafico.jsx`, `calendario.jsx`, `arquivos.jsx`, `preco.jsx`, `teclado.jsx`, `roda.jsx` e `arco.jsx` são peças escritas aqui, sem item da affectUI por baixo.
- `native/`: a versão React Native, para apps de iPhone e Android em Expo. Entra no app por cópia e não vai no pacote do npm: ver [`native/README.md`](native/README.md).
- `css/`, `tokens/` e `fonts/`: o visual. `types/`: os tipos.
- `npm test`: tipos e desenho no servidor. Em `exemplos/next`, `npm install`, `npx playwright install chromium` e `npm run verify` instalam o pacote montado e conferem, no navegador, a hidratação, o visual, o tema, o idioma, a política de segurança e o peso.

### Publicar uma versão

**Todo envio para `main` publica no npm.** O fluxo `publicar.yml` roda todos os testes e, se passarem, escolhe o número, escreve a entrada no `CHANGELOG.md`, cria a etiqueta e publica, sem chave guardada. Leva alguns minutos.

- **Número:** sobe o último dígito sozinho (0.1.0 → 0.1.1). Para outro número, como em uma mudança que quebra algo, rode antes `npm version <número> --no-git-tag-version` e envie junto.
- **Lista de mudanças:** usa os títulos dos commits. Para escrever à mão, ponha a entrada `## <número>` no `CHANGELOG.md` antes de enviar.
- **Enviar sem publicar:** ponha `[skip ci]` na mensagem do último commit do envio. Os testes também não rodam.
- **Depois de cada publicação,** rode `git pull`: o fluxo grava o número na `main`.
- **Um teste falhou:** nada é publicado. Corrija e envie de novo.

## Licença e avisos

A Blipen UI usa a [licença MIT com a Commons Clause](LICENSE), Copyright (c) 2026 Blipen. O código é público, mas a licença não é de código aberto no sentido da Open Source Initiative, porque limita a venda.

**Você pode**, sem pagar nem pedir permissão:

- usar a biblioteca em projetos seus ou de clientes, inclusive pagos;
- mudar a biblioteca para o seu projeto;
- repassar a biblioteca de graça, com os avisos.

**Você não pode** vender a biblioteca, igual ou modificada, nem um produto ou serviço pago cujo valor venha, todo ou na maior parte, dela. Um aplicativo, uma loja ou um painel feito com as peças pode ser vendido; um kit pago que é quase só a Blipen UI, não.

**Você precisa** manter o crédito: o aviso de autoria e o texto da licença ficam junto do código da biblioteca, inteiro ou em partes grandes.

- Instalou pelo npm: os avisos já vêm no pacote. Não os apague.
- Copiou arquivos para o seu projeto: leve junto a `LICENSE` e o `THIRD_PARTY_NOTICES.md`.
- Entrega um site ou um aplicativo: ponha os dois textos na página de licenças ou em um arquivo que vá com o produto. Os arquivos de `dist/` trazem um comentário de licença no alto, mas o Next.js o retira ao montar o site. Por isso o comentário, sozinho, não basta.

O texto que vale é o da `LICENSE`; isto é só um resumo.

### Citar a Blipen na tela

É opcional. Se quiser, use esta linha:

```html
<p>Interface feita com <a href="https://github.com/blipen-com/blipen-ui">Blipen UI</a>, da Blipen.</p>
```

Em inglês: `Built with Blipen UI, by Blipen.`

### Terceiros e marca

- affectUI e Hugeicons (MIT) e a fonte Inter (OFL 1.1) mantêm a própria licença e o próprio aviso. A Commons Clause vale só para o código da Blipen, não para elas: ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- O nome Blipen e o logotipo, incluindo o componente `BlipenMark`, não fazem parte da permissão: ver [TRADEMARKS.md](TRADEMARKS.md).
