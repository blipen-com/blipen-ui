As abas de baixo do app, com um botão ao lado que faz a barra crescer e mostrar o que se pode criar.

É uma peça da Blipen UI, escrita em `src/doca.jsx`: `BlipenUI.DockBar`, com `items` (`id`, `icon`, `label`, `badge`), `value`, `defaultValue`, `onChange`, `actions` (`id`, `label`, `description`, `icon`, `onSelect`), `label`, `actionsLabel`, `open`, `defaultOpen` e `onOpenChange`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece as abas, as ações e o lugar: a peça não se prende ao pé da tela sozinha. Embaixo ela já soma a folga do aparelho (`--safe-bottom`).

- **Uma superfície só.** As opções nascem dentro da barra, que cresce para cima. As abas são as da `TabItem` e continuam no lugar.
- **A escolha se vê antes de a barra fechar:** o sulco desliza até a opção tocada, a barra se recolhe, e só então `onSelect` é chamada.
- **De duas a quatro abas e até quatro ações,** com nomes curtos. Sem `actions`, o botão + não aparece.
- Esc, um toque fora e trocar de aba fecham a barra. Com Esc, o foco volta ao +.
- Só as abas, sem criar nada: `TabItem` em `.ob-tabbar`. Uma lista de ações que sai de um botão: `DropdownMenu`.
