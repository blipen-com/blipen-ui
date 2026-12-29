# Colors

**English** · [Português](colors.pt-BR.md)

**In one sentence:** One base color. Orange marks a detail and never fills a button.

- Main text in `color-ink`; secondary text and icons at rest in `color-muted`; placeholder in `color-placeholder`.
- **The base is a single color.** `color-page`, `color-sidebar` and `color-surface` share the same value. Do not create a gray in between to separate an area: use shadow.
- What floats over the screen (dialog, menu, sheet, tooltip, mobile tab bar) uses `color-overlay`, one step lighter than the base. Menus, lists and tooltips use `shadow-popover` and open 10px from what called them; dialogs and sheets have a higher shadow and also dim and blur the screen behind (`color-backdrop`). A dialog has the relief of a card, only higher, and the step of a flow (`StepDialog`) is the same piece, in the middle of the window or, on mobile, near the bottom: light from the top left, shade at the bottom right, and an edge with thickness. In light, dialogs and sheets take the base color (`color-page`) and the background does the dimming; if they were almost white, the light on buttons and fields would vanish.
- Inside what floats, `color-page` takes the value of `color-overlay` (`blipen-ui.css` already does this). Always paint pieces with `color-page`: if the tone of a piece does not match where it sits, its glow turns into a white outline.
- Hover on a dropdown menu row in `color-subtle`; a list row does not change color, it rises more. Divider between rows of a card in `color-border`. Nothing gets a border.
- Main action: a button in the base color, with the label in `color-accent` and the icon in `color-primary` (`#ff5a30`). One per screen. Do not fill a button with orange: it stops being the same material and leaves the relief.
- **Pure orange is never text.** In light it gives 2.5:1 on the base. Orange text and icons use `color-accent`, which is deeper in light.
- As a shape, orange appears in: the icon of the main button, a switch that is on, progress bars and rings, the line and the knob of a slider, the dots and the bar of a calendar event, the drop and the ticks of the voice while it is live (`VoiceDial`, and the bars of `VoiceBar`), the thread that takes an amount to whoever receives it (`SendFlight`), the Blipen symbol and the arc of the Blipen UI logo. Because the contrast of the shape is also low in light, it is never the only cue: there is always a word, a number or a change of position.
- What is selected (open item, place in the menu, active tab) changes relief, and its icon and count go to `color-accent`; in the mobile tab bar, the name too. It gets no colored background.
- Links and site addresses in `color-link`.
- **Status** always has a soft background and text in the same color: `color-success` on `color-success-soft` (good, copied), `color-info` (syncing), `color-warning` (attention, close to the end), `color-danger` (error, delete). Danger is crimson, so it is not mistaken for the orange: a delete button takes the base color, with text in `color-danger`.
- The palette (`color-blue`, `color-green`, `color-amber`…) is for dots, bars and charts. Never body text or a row mark.
- **A chart with more than one color** only when each color is a different thing: the parts of a total (`ShareChart`), in the order purple, amber, teal and red, and what came in and went out (`FlowChart`), in teal and red. Everywhere else, bars shown together have a single orange one.
- **The color of an object** stays outside the tokens: the plastic of a card (`WalletCard`), the color a person picks (`ColorPicker`) and the plate of a QR code (`QrCode`) are the same in both themes.
- Icons of sites and third-party brands appear in their own colors, as logos.
- Do not use fixed colors (`#fff`, `white`, `black`): only tokens, so both themes work.

**Themes.** Dark is the default; light has every value. The manual switch is `ThemeSwitch`. All text passes 4.5:1 on the base in both themes.

Each swatch shows dark on the left and light on the right.

<!-- table:color -->
|  | Token | Dark | Light | What it is for |
| --- | --- | --- | --- | --- |
| <img src="img/colors/color-ink.svg" width="48" height="24" alt=""> | `color-ink` | `#ecebe8` | `#24262b` | Main text and titles, on `color-page` and `color-overlay` (14:1 in dark, 12:1 in light). |
| <img src="img/colors/color-muted.svg" width="48" height="24" alt=""> | `color-muted` | `#a3a29f` | `#5c5a56` | Secondary text and icons at rest (6.6:1 in dark, 5.5:1 in light). |
| <img src="img/colors/color-placeholder.svg" width="48" height="24" alt=""> | `color-placeholder` | `#8e8e8d` | `#65625d` | Field placeholder (5.1:1 in dark, 4.9:1 in light). Never information. |
| <img src="img/colors/color-page.svg" width="48" height="24" alt=""> | `color-page` | `#1b1d21` | `#e8e6e2` | The base: the background of everything, and the color of whatever is raised on it. |
| <img src="img/colors/color-sidebar.svg" width="48" height="24" alt=""> | `color-sidebar` | `#1b1d21` | `#e8e6e2` | Side menu, title bar and tab bar. Same as the base: the shadow separates, not the tone. |
| <img src="img/colors/color-surface.svg" width="48" height="24" alt=""> | `color-surface` | `#1b1d21` | `#e8e6e2` | Cards, fields and buttons. Same as the base: raise with `shadow-card` or sink with `shadow-inset`. |
| <img src="img/colors/color-subtle.svg" width="48" height="24" alt=""> | `color-subtle` | `rgba(255, 255, 255, 0.04)` | `rgba(120, 112, 100, 0.09)` | Hover on a dropdown menu row. Hover only; nothing rests on this background. |
| <img src="img/colors/color-overlay.svg" width="48" height="24" alt=""> | `color-overlay` | `#25282e` | `#f3f1ed` | What floats over the screen: dialogs, menus, mobile sheets. One step lighter than `color-page`, with `shadow-popover` or `shadow-dialog`. In light, dialogs and sheets stay on `color-page`. Inside it, `color-page` takes the value of `color-overlay`, so pieces match where they are. |
| <img src="img/colors/color-border.svg" width="48" height="24" alt=""> | `color-border` | `rgba(255, 255, 255, 0.07)` | `rgba(120, 112, 100, 0.18)` | Divider between rows of the same card. It never outlines anything. |
| <img src="img/colors/color-border-strong.svg" width="48" height="24" alt=""> | `color-border-strong` | `rgba(255, 255, 255, 0.17)` | `rgba(120, 112, 100, 0.34)` | The unlit part of a meter: the rest of a bar or a ring. |
| <img src="img/colors/color-relief-light.svg" width="48" height="24" alt=""> | `color-relief-light` | `rgba(255, 255, 255, 0.055)` | `rgba(255, 255, 255, 0.92)` | The light of the relief, on its own: the same value the shadows use. Only for drawings that are not a box. For a box, use the shadows. |
| <img src="img/colors/color-relief-shade.svg" width="48" height="24" alt=""> | `color-relief-shade` | `rgba(0, 0, 0, 0.5)` | `rgba(150, 142, 130, 0.42)` | The shade of the relief, on its own, paired with `color-relief-light`. Only for drawings that are not a box. |
| <img src="img/colors/color-primary.svg" width="48" height="24" alt=""> | `color-primary` | `#ff5a30` | `#ff5a30` | The brand orange in small parts: a switch that is on, the fill of bars and rings, the icon of the main button and the symbol. Never a button background, and never text: in light it gives 2.5:1. |
| <img src="img/colors/color-on-primary.svg" width="48" height="24" alt=""> | `color-on-primary` | `#1b1d21` | `#1b1d21` | Text and icon on `color-primary` (5.4:1). Dark in both themes; white would give 3.1:1. |
| <img src="img/colors/color-accent.svg" width="48" height="24" alt=""> | `color-accent` | `#ff7d57` | `#ad3410` | The orange as text and icon: main button label, what is selected, place in the menu, link. Deeper in light, to pass 4.5:1. |
| <img src="img/colors/color-accent-soft.svg" width="48" height="24" alt=""> | `color-accent-soft` | `rgba(255, 90, 48, 0.16)` | `rgba(255, 90, 48, 0.11)` | Text selection and the background of an info badge. What is selected does not use it: it sinks or rises. |
| <img src="img/colors/color-link.svg" width="48" height="24" alt=""> | `color-link` | same as `color-accent` | same as `color-accent` | Links and site addresses. |
| <img src="img/colors/color-focus.svg" width="48" height="24" alt=""> | `color-focus` | `#a3a29f` | `#5c5a56` | 2px ring for people using the keyboard, on buttons and rows. Neutral, never orange. Text fields have no ring: they sink with `shadow-inset-focus`. |
| <img src="img/colors/color-backdrop.svg" width="48" height="24" alt=""> | `color-backdrop` | `rgba(8, 9, 12, 0.64)` | `rgba(182, 177, 169, 0.66)` | Behind a dialog, a mobile sheet and the floating menu on a narrow screen. |
| <img src="img/colors/color-danger.svg" width="48" height="24" alt=""> | `color-danger` | `#ff86a3` | `#a80f3d` | Error, failure, destructive action. It leans to crimson so it is not mistaken for the orange of the main button. Always with the word. |
| <img src="img/colors/color-danger-soft.svg" width="48" height="24" alt=""> | `color-danger-soft` | `rgba(255, 96, 136, 0.13)` | `rgba(168, 15, 61, 0.09)` | Background of an error badge or notice; text in `color-danger`. |
| <img src="img/colors/color-warning.svg" width="48" height="24" alt=""> | `color-warning` | `#f2ac5a` | `#7d4600` | Attention, deadline close, symbols in a visible code. |
| <img src="img/colors/color-warning-soft.svg" width="48" height="24" alt=""> | `color-warning-soft` | `rgba(242, 161, 92, 0.12)` | `rgba(190, 112, 10, 0.12)` | Background of a warning badge or notice; text in `color-warning`. |
| <img src="img/colors/color-success.svg" width="48" height="24" alt=""> | `color-success` | `#7fcfa0` | `#1c6340` | Good, copied, synced. |
| <img src="img/colors/color-success-soft.svg" width="48" height="24" alt=""> | `color-success-soft` | `rgba(125, 207, 159, 0.12)` | `rgba(28, 99, 64, 0.1)` | Background of a success badge; text in `color-success`. |
| <img src="img/colors/color-info.svg" width="48" height="24" alt=""> | `color-info` | same as `color-accent` | same as `color-accent` | Syncing, and digits in a visible code. |
| <img src="img/colors/color-info-soft.svg" width="48" height="24" alt=""> | `color-info-soft` | same as `color-accent-soft` | same as `color-accent-soft` | Background of an info badge; text in `color-info`. |
| <img src="img/colors/color-blue.svg" width="48" height="24" alt=""> | `color-blue` | `#4fb0fe` | `#0190fe` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-green.svg" width="48" height="24" alt=""> | `color-green` | `#7dcf9f` | `#5fc88a` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-amber.svg" width="48" height="24" alt=""> | `color-amber` | `#e6c24d` | `#e8b000` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-orange.svg" width="48" height="24" alt=""> | `color-orange` | `#f2a15c` | `#f28a2e` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-red.svg" width="48" height="24" alt=""> | `color-red` | `#ff6b5f` | `#f04438` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-pink.svg" width="48" height="24" alt=""> | `color-pink` | `#f06db5` | `#ee3e9e` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-purple.svg" width="48" height="24" alt=""> | `color-purple` | `#b98af0` | `#a651f0` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-teal.svg" width="48" height="24" alt=""> | `color-teal` | `#4fc3b4` | `#13b3a0` | Palette: dots, bars and charts. Never body text or a row mark. |
| <img src="img/colors/color-cyan.svg" width="48" height="24" alt=""> | `color-cyan` | `#5cc6ee` | `#14b3f0` | Palette: dots, bars and charts. Never body text or a row mark. |
<!-- /table -->

---

[Blipen UI](../README.md) · Next: [Typography](typography.md)
