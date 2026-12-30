A marca de um item: ícone do site, ícone da categoria ou a inicial.

É `ItemMark`: `src`, `srcTone`, `icon`, `initial`, `size`.

Você fornece um dos três; `src` vale mais que `icon`, que vale mais que `initial`.

- **Lisa:** sem círculo, sulco nem elevação. A marca não é um botão, e o relevo já é da linha em que ela está. O espaço continua de 40px (32px em `sm`), para os títulos ficarem alinhados.
- **Ícone do site:** nas cores dele, solto. O que some no fundo ganha uma placa lisa, em `color-ink`, só no tema em que some: `srcTone="dark"` para o ícone escuro, `srcTone="light"` para o claro. Os outros ficam sem `srcTone`: a placa em todos vira uma coluna de quadrados.
- **Quem mede é quem prepara o ícone**, uma vez, e não a tela. O ícone some em um tema quando menos de 10% da parte visível dele tem contraste de 3:1 com o `color-page` daquele tema.
- Só a grande (`lg`, 72px), sozinha no alto do item, fica em um círculo que sobe.
- Pessoa não é item: use `Avatar`.
