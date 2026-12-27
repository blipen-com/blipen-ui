# Shadows

**English** · [Português](shadows.pt-BR.md)

**In one sentence:** What you touch rises, what holds a value sinks, what covers the screen floats.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="img/shadows-light.png">
  <img src="img/shadows-dark.png" alt="The eight main shadows">
</picture>

- **Light always comes from the top left.** Each shadow is a pair: a light one on one side, a dark one on the other. Use the tokens; do not build your own pair or flip the light.
- **Rises:** what you press or carry. `shadow-raised-sm` on buttons, selectors, marks and each list row that opens something; `shadow-card` on the main button, on cards and on the row under the pointer; `shadow-raised-lg` on loose panels, at most two per screen.
- **Sinks:** what receives or holds a value, and what is on. `shadow-inset` on fields, on content rows and on the open row of a list; `shadow-inset-sm` on the current place in the menu, on read-only content (notes, attachments, numbers: `.ob-card--well`), on the current tab and on a pressed button.
- **Every button has relief**, from the main one to the icon one. The main button is like the others, only one step higher (`shadow-card`); they all sink with `shadow-inset-sm` when pressed. The only clickable piece without its own shadow is the unselected option of a selector, which already sits in a groove.
- **A list you touch is made of loose pieces.** Each row rises on its own, 10px from the next, with no card around it. A flat row looks like text; if it opens something, it has to rise. Only the side menu is flat at rest, because it already sits in a raised panel: the row under the pointer rises and the current one sinks.
- **Floats:** only what covers the screen. `shadow-popover` or `shadow-dialog`. On mobile the tab bar floats too, because the list passes under it; if it rose like the rows, it would look like one more. The shadow falls in three layers, down and to the right, like the one on buttons, and the edge has thickness. Menus and tooltips have no outer light, because they may sit over someone else's site; a dialog does, because it only covers our app.
- **Under the pointer, a piece rises one step** (from `shadow-raised-sm` to `shadow-card`); pressed, it sinks. No outline, gray patch or background color. The transition takes `duration-standard`.
- **A shadow is always blurred.** No 1px line (`box-shadow` with spread, or `inset` without blur) on a colored corner: on a 1× screen the curve turns into steps. The face of a button is flat, with no shine or inner shadow at rest; the outer shadow gives the volume.
- **A row icon is flat.** The letter, icon or person at the start of a row has no circle, groove or elevation: the relief belongs to the whole row, which is what you touch. Only the large mark, alone at the top of the screen, rises.
- **Do not stack the same kind of relief:** a raised card does not hold another raised card. Inside what rises come grooves, and inside a groove, a button.
- **Relief is not enough on its own.** A field in use sinks a little more and has an orange cursor and icon, an empty checkbox is a groove darker than the base and a checked one gets an orange check, an error opens a drawer with an icon and text. People who cannot see the shadow still need to find the control.
- No background gradient, no texture and no glass effect.

<!-- table:shadow -->
| Token | What it is for |
| --- | --- |
| `shadow-raised-lg` | Loose panel on the base: side menu, open content. At most two per screen. |
| `shadow-card` | The main button, cards, the list row under the pointer, the large mark at the top. |
| `shadow-raised-sm` | What you press: buttons, selectors, marks, tags. |
| `shadow-inset-primary` | The sunken orange: the track of a switch that is on. Only there. |
| `shadow-inset` | What you fill in or that holds a value: fields, content rows, selector track. |
| `shadow-inset-sm` | What is pressed or on: place in the menu, favorite, current tab; switch track. |
| `shadow-inset-focus` | The field in use: the same groove, in the same tone, a little deeper. The orange cursor and icon show it is in use. |
| `shadow-inset-danger` | Checkbox with an error: the groove with a danger-toned shadow, inside the notice drawer. |
| `shadow-lid` | The lid of the error drawer: the field box loose over the notice. Only there. |
| `shadow-knob` | The knob that slides in a groove: switch, slider, selector option. |
| `shadow-dial` | The wide groove of the dial. It passes over the orange line. Only there. |
| `shadow-dial-knob` | The button raised in the middle of the dial. Only there. |
| `shadow-popover` | What floats without stopping the screen: menus, lists, tooltips, the mobile tab bar. Three layers in the direction of the light and an edge with thickness. No outer light, because it may sit over a site. |
| `shadow-dialog` | What is highest: dialogs, mobile sheets, notices and windows. The same layers, farther away. |
<!-- /table -->

The values, which change with the theme, are in [`tokens/tokens.json`](../tokens/tokens.json).

---

[Blipen UI](../README.md) · Previous: [Corner radius](radius.md) · Next: [Sizes](sizes.md)
