Uma aba da barra de baixo do app no celular.

É `TabItem`: `icon`, `label`, `current`, `badge`, `onClick`.

Você fornece o ícone (o nome de um da biblioteca ou o seu desenho), o nome e, se houver, a contagem.

- Quatro ou cinco abas, sempre com nome.
- A barra (`.ob-tabbar`) flutua sobre a lista: `color-overlay` e `shadow-popover`, como os menus. Não use `shadow-card`: com o mesmo relevo das linhas, ela parece mais uma linha.
- A aberta afunda inteira: o sulco envolve o ícone e o nome, e os dois ficam em laranja. Com a barra recolhida, só o ícone laranja marca a aberta.
- As abas têm a mesma largura. Em tela estreita, a de nome comprido cresce o que precisa, para nenhum nome ser cortado.
- **Letra grande:** o nome não cresce. Segurar a aba mostra o ícone e o nome em tamanho grande. Quem cuida disso é `src/aba.js`.
- No computador, use `NavItem`.
- Ao trocar de aba, o sulco desliza até a nova.
- Com um botão de criar ao lado: `DockBar`.
