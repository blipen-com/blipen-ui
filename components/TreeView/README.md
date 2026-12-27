Níveis que abrem e fecham: contas, pastas e etiquetas.

É o item real do affectUI (`tree-view-clean`), no Relevo: `TreeView`: `items`, `defaultExpanded`, `selected`, `onSelect`, `guides`, `emptyText`.

Você fornece os itens com `id`, `label`, `icon` e `meta`.

- A linha escolhida afunda, com o ícone laranja, como na barra lateral.
- Até três níveis. Lista sem níveis: use `NavItem`.
- Ao escolher outra linha, o sulco desliza até ela. Ele é uma peça só; quem pede menos movimento vê a troca na hora.
