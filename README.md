# Blipen UI

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/logo-light.svg">
  <img src="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/logo-dark.svg" width="220" alt="Blipen UI logo">
</picture>

**English** · [Português](docs/README.pt-BR.md)

The React components and visual rules behind every Blipen product. The look is called **Relevo**, Portuguese for relief: everything takes the color of the background and is separated by light and shadow, with orange as the only brand color.

**[ui.blipen.com](https://ui.blipen.com)** has a page for each component, with a live preview, code and properties. The site is in Portuguese.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/relief-light.png">
  <img src="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/relief-dark.png" alt="What you touch rises, what holds a value sinks, what covers the screen floats, and orange appears only in details">
</picture>

- Dark and light themes, with at least 4.5:1 contrast on text.
- Component text in Portuguese, English, Spanish, French, German and Italian.
- Next.js 16 with the App Router and React 19: clean hydration, server components and a per-request security policy.
- Each page loads only the components it uses. No dependency besides React.

## Install

```bash
npm install --save-exact @blipen-com/ui
```

```tsx
import "@blipen-com/ui/tokens.css";
import "@blipen-com/ui/blipen-ui.css";
import { Button } from "@blipen-com/ui";
```

Put the `ob` class on the root and paint the page background with `var(--color-page)`. The theme comes from `data-theme` (`dark` or `light`) and the language from `lang`, both on `<html>`. It needs a bundler and React 18 or newer; on Next.js, React 19, with the full guide in [`docs/nextjs.md`](docs/nextjs.md).

> Before 1.0.0, a new version may break something. Install an exact version and read the [CHANGELOG](CHANGELOG.md), in Portuguese, before upgrading.

| Path | What it is |
| --- | --- |
| `@blipen-com/ui` | All components, languages and types |
| `@blipen-com/ui/pecas/<Component>.mjs` | A single component |
| `@blipen-com/ui/servidor.mjs` | Language and theme of the request, for server pages |
| `@blipen-com/ui/apoio.mjs` | The line, ring and motion of these components, to build your own on top |
| `@blipen-com/ui/tokens.css`, `@blipen-com/ui/blipen-ui.css` | The look |
| `@blipen-com/ui/tokens.json` | The same tokens, for other tools |
| `@blipen-com/ui/fonts/*` | The Inter font |

For iPhone and Android apps built with Expo, there is a React Native version in [`native/`](native/README.md), documented in Portuguese.

## The rules

| Topic | In one sentence |
| --- | --- |
| [Colors](rules/colors.md) | One base color. Orange marks a detail and never fills a button. |
| [Typography](rules/typography.md) | Inter everywhere. Weight carries emphasis; titles are large and tight. |
| [Spacing](rules/spacing.md) | Relief needs air: 12px between buttons, 22px between panels. |
| [Corner radius](rules/radius.md) | What you touch is round. Cards use 24px; panels and dialogs, 36px. |
| [Shadows](rules/shadows.md) | What you touch rises, what holds a value sinks, what covers the screen floats. |
| [Sizes](rules/sizes.md) | Controls of 30, 36 and 44px. On mobile, nothing you touch is smaller than 44px. |
| [Duration and easing](rules/motion.md) | Pressing is sinking. What animates in also animates out. |
| [Icons](rules/icons.md) | 1.9px lines on a 24 grid, in the text color. |
| [Writing and languages](rules/writing.md) | Short sentences, verbs on buttons, six languages. |
| [Components](rules/components.md) | The 96 components. Focus, errors and progress work the same in all of them. |

Each page has the rule and, next to it, the table with the values. The tables are generated from [`tokens/tokens.json`](tokens/tokens.json).

## Principles

1. **One surface.** Page, panel, card and button share the same color; what changes is the shadow. What you touch rises, what you fill in or turn on sinks.
2. **One brand color; the rest is status.** Orange marks the main action, what is on and what is selected, always in a detail (label, icon, dot, bar), never on the whole button. The other colors state a status, always with the word beside them.
3. **One system, every surface.** The same component on the computer, in the browser and on the phone. Density changes, the design does not.
4. **No exception without approval from whoever maintains the library.** An effect, movement, corner, color, shadow or size that is not in these rules does not go in, not even when a reference has it. The idea comes from the reference; the look comes from here. If something seems to be missing, ask first, with proposals.

## How a product follows these rules

1. **What is here applies to every product.** A product's design system points here: it does not rewrite the rule or type in the value.
2. **A product adds, never contradicts.** The brand, the text, the screens and the components only it has are its own. If the two disagree, this one wins.
3. **A new rule goes in here** when it serves more than one product. If it is about something only one product has, it stays there.
4. **Something is missing, or has to be different?** First the proposal and the approval, then the change here, and only then the product.

## Working on the library

Build, test and publish: [`docs/contributing.md`](docs/contributing.md). What changed in each version: [`CHANGELOG.md`](CHANGELOG.md).

## License

[MIT with the Commons Clause](LICENSE): use it in your own or your clients' projects, paid ones included; do not sell the library. The Blipen name and symbol are not part of the permission. What you can do, how to give credit and the third-party notices are in [`docs/license.md`](docs/license.md).
