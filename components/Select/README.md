Escolha de uma opção numa lista, com rótulo e dica.

É do próprio sistema, com o contrato do `select-clean` do affectUI: `Select`, com `options` (`value`, `label`, `description`, `icon`), `value`, `onChange`, `label`, `hint`, `error`, `placeholder` e `size`.

Você fornece as opções e o rótulo.

- Peça única: o campo cresce e vira a lista, no mesmo material, por cima do que está embaixo. Sem espaço embaixo, cresce para cima; sem espaço à direita, encosta no fim do campo e cresce para a esquerda. O limite é a janela ou o `[data-janela]` em volta.
- A opção em uso fica laranja, com a marca no trilho afundado. Ao escolher outra, a marca corre até ela e a peça fecha.
- Sem `placeholder`, o item mostra "Escolha…" no idioma em uso.
- Duas a quatro opções curtas que se excluem: prefira o `SegmentedControl`.
