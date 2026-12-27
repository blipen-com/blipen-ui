Interruptor para uma opção que vale na hora, sem botão de salvar.

É o item real do affectUI (`switch-clean`): `Switch`, com `label`, `description`, `placement` (`start` ou `end`) e `size`.

Você fornece o rótulo e, se ajudar, uma linha de descrição.

- 46 × 26px. Desligado: um sulco vazio (`shadow-inset-sm`). Ligado: o sulco enche de `color-primary` (`shadow-inset-primary`). A bolinha é da cor da base, com `shadow-knob`.
- O rótulo diz o que fica ligado ("Bloquear ao fechar a janela"), nunca "Ativar…".
- Em linha de configuração, o interruptor fica à direita e o texto à esquerda.
- Para escolher entre opções que se excluem, use o `SegmentedControl`. Para marcar vários itens de uma lista, o `Checkbox`.
