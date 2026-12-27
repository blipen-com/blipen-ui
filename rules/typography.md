# Typography

**English** · [Português](typography.pt-BR.md)

**In one sentence:** Inter everywhere. Weight carries emphasis; titles are large and tight.

- Inter everywhere (family `sans`). The system mono font (family `mono`) for codes, keys and IDs.
- Emphasis comes from weight: 400 text, 500 labels, 600 buttons, 700 titles. Titles are tight (`-0.035em`) and large next to the rest: on a screen without color, they guide the eye.
- Page: `text-heading`. Open content and dialog: `text-heading-sm`. Section: `text-subheading`. Body and field value: `text-body`. Label and menu: `text-nav-label`. Second line and badge: `text-caption`.
- Sites only: `text-site-display` in the opening, once per page, `text-site-heading` in each section and `text-site-body` in the text. Inside `.ob-site` both titles shrink with the window.
- Numbers that change or line up (counts, seconds, scores) use tabular figures.

<!-- table:type -->
| Style | Size / line | Weight | What it is for |
| --- | --- | --- | --- |
| `text-display` | 40px / 1 | 700 | The number inside the dial and the title of an entry screen. |
| `text-heading` | 28px / 1.15 | 700 | Title of a page or a step. |
| `text-heading-sm` | 18px / 1.3 | 700 | Title of open content and of a dialog. |
| `text-subheading` | 15px / 1.45 | 700 | Section title inside a page. |
| `text-body` | 14px / 1.5 | 400 | Body text, field value, row title (at weight 500). |
| `text-nav-label` | 13px / 1.4 | 500 | Field label, menu row, medium button. |
| `text-caption` | 12px / 1.4 | 400 | Second line, badge, tooltip. |
| `text-site-display` | 70px / 1 | 700 | The opening title of a site. One per page. Inside `.ob-site` it shrinks with the window, down to 42px. |
| `text-site-heading` | 52px / 1.05 | 700 | Section title of a site. Inside `.ob-site` it shrinks with the window, down to 32px. |
| `text-site-body` | 18px / 1.55 | 400 | Body text of a site, in `color-muted`. 17px on mobile. |
| `text-secret` | 14px / 20px | 400 | Visible key or ID. |
| `text-code` | 20px / 28px | 400 | 6-digit one-time code, in two groups of three. |
| `text-secret-lg` | 24px / 32px | 400 | Code in large letters, to read aloud or type on another device. |
<!-- /table -->

---

[Blipen UI](../README.md) · Previous: [Colors](colors.md) · Next: [Spacing](spacing.md)
