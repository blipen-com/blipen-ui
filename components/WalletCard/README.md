Os cartões da pessoa, como objetos, com a fatura do que está na frente.

É uma peça da Blipen UI, escrita em `src/carteira.jsx`: `BlipenUI.WalletCard`, com `cards`, `variant` (`queue`, `stack`), `value`, `defaultValue`, `onChange`, `currency`, `label` e `detail`. Cada cartão tem `id`, `name`, `last4`, `kind`, `holder`, `expires`, `color`, `brand`, `chip` e `bill` (`amount`, `limit`, `note`, `label`). O resto (`id`, `className`) vai para o elemento de fora.

Você fornece só os quatro últimos números: a peça não recebe o número inteiro.

- **Fila (`queue`):** o cartão do meio fica de frente e os outros, girados. Passa com o dedo, com dois dedos no trackpad, nos pontos ou com as setas. Com o mouse, o da frente se inclina.
- **Pilha (`stack`):** todos à vista, com o nome e o final. O tocado vem para a frente.
- **O plástico tem cor própria,** igual nos dois temas, porque é um objeto: `blue`, `green`, `purple`, `graphite` ou `copper`. São as únicas cores da biblioteca fora dos tokens.
- **`brand` é seu:** um texto ou um desenho com 28px de altura. A biblioteca não traz a marca de nenhuma empresa. Confira as regras de uso da marca antes de pôr.
- A barra da fatura é o traço de progresso de sempre. Sem `limit`, ela não aparece.
- `detail` troca a fatura por outra coisa sua.
- Na borda da tela do celular, use `--sangra` com a margem da página: a fila passa por ela até o fim da tela.
- Uma lista simples de contas: `RowActions`.
