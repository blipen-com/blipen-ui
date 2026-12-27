# Sizes

**English** · [Português](sizes.pt-BR.md)

**In one sentence:** Controls of 30, 36 and 44px. On mobile, nothing you touch is smaller than 44px.

- **Control height:** `control-sm` (30px), `control-md` (36px), `control-lg` (44px). Controls on the same line have the same height. On mobile, `size="lg"` inside `.ob-touch`, which turns on the touch sizes.
- **Rows:** `row-height` (64px) in the app, `row-height-compact` (52px) in small windows, `row-height-touch` (60px) on mobile. Fields in a list, and settings on mobile, use `row-height-field` (66px).

<!-- table:size -->
| Token | Value | What it is for |
| --- | --- | --- |
| `border-width` | 1px | Divider inside a card. |
| `focus-width` | 2px | Focus ring, keyboard only. |
| `control-sm` | 30px | Toolbars, pills, actions inside a row. |
| `control-md` | 36px | Button and field in small windows; icon button. |
| `control-lg` | 44px | Forms, dialogs, side menu rows. |
| `container-page` | 1200px | Maximum width of a settings page. |
| `site-margin` | 64px | Side margin of a site. 24px up to 860px wide. |
| `site-gap` | 168px | Between sections of a site. 112px up to 860px wide. |
| `container-form` | 480px | Maximum width of a form. |
| `sidebar-width` | 272px | Open side menu (desktop and web). |
| `rail-width` | 64px | Collapsed side menu. |
| `list-width` | 332px | List column. |
| `titlebar-height` | 44px | Custom title bar on macOS and Windows. |
| `row-height` | 64px | List row and field row. |
| `row-height-compact` | 52px | List row in a small window. |
| `popup-width` | 380px | Small window. |
| `popup-height` | 560px | Small window (Chrome limits an extension window to 600px). |
| `menu-width` | 320px | Menu that opens inside a page. |
| `phone-width` | 390px | Reference width of a mobile app. |
| `touch-target` | 44px | Smallest touch area on mobile: tabs, bar actions, rows. |
| `row-height-touch` | 60px | List row on mobile. |
| `row-height-field` | 66px | Field row and, on mobile, settings row. |
| `appbar-height` | 52px | Top bar on mobile. |
<!-- /table -->

---

[Blipen UI](../README.md) · Previous: [Shadows](shadows.md) · Next: [Duration and easing](motion.md)
