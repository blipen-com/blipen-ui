Uma lista em que a ordem importa, e se muda arrastando.

É uma peça da Blipen UI, escrita em `src/ordem.jsx`: `BlipenUI.ReorderList`, com `items` (`id`, `label`, `detail`), `onChange`, `label` e `disabled`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece a lista na ordem em uso e guarda a nova: `onChange` recebe os `id` quando a pessoa solta.

- **Arrasta-se pela alça,** à direita: assim, passar o dedo na lista ainda rola a tela.
- **Quem está no caminho abre espaço** e o número de cada linha muda na hora para o lugar em que ela ficaria. O primeiro é laranja.
- **Teclado:** na alça, as setas mudam a linha de lugar, Home e End levam ao começo e ao fim. O leitor de tela ouve o lugar novo. Durante o arrasto, Esc desiste.
- As linhas podem ter alturas diferentes.
- Até umas dez linhas. Lista longa pede outra forma de ordenar.
- Escolher um da lista: `Select`. Ações em cada linha: `RowActions`.
