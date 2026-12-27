# Tipografia

[English](typography.md) · **Português**

**Em uma frase:** Inter em tudo. A ênfase vem do peso; o título é grande e apertado.

- Inter em tudo (família `sans`). Fonte mono do sistema (família `mono`) para códigos, chaves e IDs.
- A ênfase vem do peso: 400 texto, 500 rótulos, 600 botões, 700 títulos. Título é apertado (`-0.035em`) e grande em relação ao resto: numa tela sem cor, é ele que guia o olho.
- Página: `text-heading`. Conteúdo aberto e diálogo: `text-heading-sm`. Seção: `text-subheading`. Corrido e valor de campo: `text-body`. Rótulo e menu: `text-nav-label`. Segunda linha e selo: `text-caption`.
- Só no site: `text-site-display` na abertura, uma vez por página, `text-site-heading` em cada seção e `text-site-body` no texto. Dentro de `.ob-site` os dois títulos encolhem com a janela.
- Números que mudam ou se alinham (contagens, segundos, nota) usam algarismos tabulares.

<!-- table:type -->
| Estilo | Tamanho / linha | Peso | Para que serve |
| --- | --- | --- | --- |
| `text-display` | 40px / 1 | 700 | O número dentro do mostrador e o título de tela de entrada. |
| `text-heading` | 28px / 1.15 | 700 | Título de página e de etapa. |
| `text-heading-sm` | 18px / 1.3 | 700 | Título de conteúdo aberto e de diálogo. |
| `text-subheading` | 15px / 1.45 | 700 | Título de seção dentro de uma página. |
| `text-body` | 14px / 1.5 | 400 | Texto corrido, valor de campo, título de linha (com peso 500). |
| `text-nav-label` | 13px / 1.4 | 500 | Rótulo de campo, item de menu, botão médio. |
| `text-caption` | 12px / 1.4 | 400 | Segunda linha, selo, dica. |
| `text-site-display` | 70px / 1 | 700 | O título da abertura do site. Um por página. Dentro de .ob-site encolhe com a janela até 42px. |
| `text-site-heading` | 52px / 1.05 | 700 | Título de seção do site. Dentro de .ob-site encolhe com a janela até 32px. |
| `text-site-body` | 18px / 1.55 | 400 | Texto corrido do site, em `color-muted`. 17px no celular. |
| `text-secret` | 14px / 20px | 400 | Chave e ID à mostra. |
| `text-code` | 20px / 28px | 400 | Código temporário de 6 dígitos, em dois grupos de três. |
| `text-secret-lg` | 24px / 32px | 400 | Código em letras grandes, para ler em voz alta ou digitar em outro aparelho. |
<!-- /table -->

---

[Blipen UI](../docs/README.pt-BR.md) · Antes: [Cores](colors.pt-BR.md) · Depois: [Espaçamento](spacing.pt-BR.md)
