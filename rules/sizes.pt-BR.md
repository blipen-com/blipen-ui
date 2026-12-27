# Tamanhos

[English](sizes.md) · **Português**

**Em uma frase:** Controles de 30, 36 e 44px. No celular, nada que se toca tem menos de 44px.

- **Altura dos controles:** `control-sm` (30px), `control-md` (36px), `control-lg` (44px). Controles na mesma linha têm a mesma altura. No mobile, `size="lg"` dentro de `.ob-touch`, que liga as medidas de toque.
- **Linhas:** `row-height` (64px) no app, `row-height-compact` (52px) em janelas pequenas, `row-height-touch` (60px) no celular. Campos em lista, e ajustes no celular, usam `row-height-field` (66px).

<!-- table:size -->
| Token | Valor | Para que serve |
| --- | --- | --- |
| `border-width` | 1px | Divisória dentro de cartão. |
| `focus-width` | 2px | Anel de foco, só com teclado. |
| `control-sm` | 30px | Barras de ferramentas, pills, ações dentro de linha. |
| `control-md` | 36px | Botão e campo em janelas pequenas; botão de ícone. |
| `control-lg` | 44px | Formulários, diálogos, item de menu lateral. |
| `container-page` | 1200px | Largura máxima de página de configurações. |
| `site-margin` | 64px | Margem lateral do site. 24px até 860px de largura. |
| `site-gap` | 168px | Entre seções do site. 112px até 860px de largura. |
| `container-form` | 480px | Largura máxima de formulário. |
| `sidebar-width` | 272px | Menu lateral aberto (desktop e web). |
| `rail-width` | 64px | Menu lateral recolhido. |
| `list-width` | 332px | Coluna da lista. |
| `titlebar-height` | 44px | Barra de título própria no macOS e no Windows. |
| `row-height` | 64px | Linha de lista e linha de campo. |
| `row-height-compact` | 52px | Linha de lista em janela pequena. |
| `popup-width` | 380px | Janela pequena. |
| `popup-height` | 560px | Janela pequena (o Chrome limita a de uma extensão a 600px). |
| `menu-width` | 320px | Menu que abre dentro de uma página. |
| `phone-width` | 390px | Largura de referência do app mobile. |
| `touch-target` | 44px | Menor área de toque no mobile: abas, ações da barra, linhas. |
| `row-height-touch` | 60px | Linha de lista no celular. |
| `row-height-field` | 66px | Linha de campo e, no celular, linha de ajuste. |
| `appbar-height` | 52px | Barra do topo no mobile. |
<!-- /table -->

---

[Blipen UI](../docs/README.pt-BR.md) · Antes: [Sombras](shadows.pt-BR.md) · Depois: [Duração e curvas](motion.pt-BR.md)
