Um número ao longo do tempo, com o período anterior para comparar.

É `TrendChart`: `label`, `labels`, `current`, `previous`, `currentLabel`, `previousLabel`, `unit`, `height`, `compact`, `initialPoint`.

Você fornece um rótulo por ponto, os números e o nome para quem ouve a tela.

- A série atual é uma linha em `color-primary`; a anterior, tracejada em `color-muted`. Um valor que falta (`null`) interrompe a linha.
- `compact` é a miniatura: só a linha, com 48px de altura, para o `chart` do `StatCard`. O completo tem 200px, mais a legenda e as datas. Mude com `height`.
- O eixo escolhe no máximo cinco marcas redondas e não começa sempre do zero: serve para ver a mudança, não para comparar tamanhos.
- Ponteiro, toque ou teclado marcam o ponto mais próximo e mostram os valores. No teclado: `←` `→` andam, `Home` e `End` vão às pontas, `Esc` sai. O leitor de tela ouve o ponto marcado e tem uma tabela com todos.
- `initialPoint` já começa destacado e volta quando a pessoa sai do gráfico. Na miniatura aparece só o ponto; no completo, também os valores.
- Datas que não cabem ficam de fora, a contar da última. Prefira rótulos curtos: "mar", "12/3".
- Com `unit="%"`, passe o número já em porcentagem: `33` é 33%.
- Sem nenhum valor, uma frase curta ocupa a mesma altura.
