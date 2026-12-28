Uma cor qualquer, em uma roda, com a claridade embaixo.

É uma peça da Blipen UI, escrita em `src/cor.jsx`: `BlipenUI.ColorPicker`, com `value`, `defaultValue`, `onChange`, `label`, `icon` e `disabled`. O resto (`id`, `className`) vai para o elemento de fora.

A cor é um texto, `"#4BC87A"`, na entrada e em `onChange`, que é chamada enquanto se arrasta.

- **A força da cor é sempre a mesma,** para o que a pessoa escolher combinar com o resto da tela. Por isso, uma cor de fora muito apagada ou muito viva é aproximada quando a pessoa mexe; até lá, ela aparece como veio.
- **O meio mostra como fica,** com o seu `icon` por cima, escuro ou branco, o que se ler melhor.
- **Teclado:** a roda e a faixa são controles deslizantes. O leitor de tela ouve o nome da cor, no idioma em uso.
- Use para a cor de uma categoria ou de uma conta. A cor escolhida é só marca: nunca texto nem fundo de botão.
- Poucas cores já escolhidas bastam na maioria das telas: `ToggleGroup`.
