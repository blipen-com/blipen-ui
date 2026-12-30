# Duration and easing

**English** · [Português](motion.pt-BR.md)

**In one sentence:** Pressing is sinking. What animates in also animates out.

- Curve `ease-out`; `ease-spring` only for the pop of the copied check.
- `duration-instant` for hover and press, `duration-quick` for fades, `duration-standard` for menus, `duration-calm` for changing content, `duration-slow` for lists coming in.
- What comes in also goes out: menus, popovers, tooltips and tags fade away toward what opened them. On mobile, the sheet and the loose step rise from the edge and go down the same way.
- What changes in place does not flash: the new icon grows, the new screen rises 12px as it appears.
- **The selection slides.** In the menu, the tree, the mobile bar and selectors, the groove is a single piece that moves from the old option to the new one. In loose pieces, such as list rows, the old one rises while the new one sinks.
- **Changing tabs moves the page sideways.** On mobile, the new page comes in from the side of the tapped tab and the previous one leaves by the other, with the same time and curve as the groove in the bar, which stays in place.
- **Opening a page brings it in from the right; going back sends it out again.** On mobile, the new page covers the previous one, which moves back by 30% of the width and darkens. Going back does the opposite: the top page leaves to the right and uncovers the one below. `duration-slow` and `ease-out`. A tab bar that only exists on the page below is covered along with it.
- **Changing the theme is a circle that grows from where the person touched,** carrying the new theme, until it covers the screen: `duration-theme` and `ease-theme`. It is the same on the site, the web app, the computer and the phone. If the system makes the change, the two themes blend.
- Nothing moves without stopping, except what is still happening (loading, listening) and the water of a site (`WaterSurface`): slow, only light and shade, still when nobody sees it and with `prefers-reduced-motion`.
- One showy movement per component. With `prefers-reduced-motion`, only the change of state.
- **Pressing is sinking:** the button swaps its outer shadow for the inner one. The dial spins while it reads and closes the circle when it finishes.
- **On the phone, sinking is also felt in the hand.** A button is a key: one tap going down and another, lighter, coming up. What stays selected after the touch taps only once; rows and tabs, once and lightly. Success and error use the device's own patterns. Scrolling does not tap, except in a list that has a ruler (`ScrollRuler`): there it is one small tap per tick, with the finger and while it coasts, and never when the list moves by itself. The person can turn it off, and nothing is said by the tap alone. There is none on the web: the iPhone browser does not let a button vibrate without changing what the screen reader calls it.

<!-- table:duration -->
| Token | Time | What it is for |
| --- | --- | --- |
| `duration-instant` | 120ms | Hover and press. |
| `duration-quick` | 160ms | Fades, tooltips, field edge. |
| `duration-standard` | 220ms | Menus opening, side menu collapsing. |
| `duration-calm` | 320ms | Changing the content of a panel, a step coming in. |
| `duration-slow` | 420ms | Lists coming in. |
| `duration-theme` | 720ms | Theme change: the circle that grows from the switch until it covers the screen. Only there. |
<!-- /table -->

<!-- table:ease -->
| Token | Curve | What it is for |
| --- | --- | --- |
| `ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default curve for entering and sliding. |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Only for a pop: the copied check. |
| `ease-theme` | `cubic-bezier(0.5, 0, 0.2, 1)` | Theme change: leaves the switch slowly and reaches the edges slowly. Only there. |
<!-- /table -->

---

[Blipen UI](../README.md) · Previous: [Sizes](sizes.md) · Next: [Icons](icons.md)
