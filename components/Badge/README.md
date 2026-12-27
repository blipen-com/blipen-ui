Selo de estado, em uma palavra, e a pill para nome e etiqueta.

É o item real do affectUI (`badge-clean`): `Badge`, com `tone` (`neutral`, `info`, `success`, `warning`, `danger`), `size` (`sm` 18px, `md` 20px), `dot`, `live`, `icon` e `count`. A pill é a classe `.ob-pill`.

Você fornece a palavra e o tom.

- **Tons:** sucesso (`color-success` sobre `color-success-soft`), informação (`color-info`), atenção (`color-warning`), perigo (`color-danger`) e neutro (`color-muted` sobre `color-subtle`).
- O estado vai sempre em palavras; a cor só repete. Nunca um ponto colorido sozinho.
- No máximo um selo colorido por linha de item. O mais grave vence.
- **Pill** (`.ob-pill`): nome do grupo, da conta, tipo do item e etiquetas. Não é estado, não leva cor. Sobe só um pouco, com o mesmo relevo baixo do `Kbd` (`--sombra-tecla`): informa, não é botão.
