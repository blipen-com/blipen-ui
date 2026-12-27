Os planos de um produto, com o preço por mês ou por ano, e a escolha de um deles.

É uma peça da Blipen UI, em `src/preco.jsx`: `BlipenUI.PricingTable` (`plans`, `currency`, `period`, `plan`, `onChoose`, `confirmation`, `layout`).

Você fornece os planos e a moeda. Cada plano tem `id`, `name`, `description`, `icon`, `badge`, `featured`, `price`, `seats`, `text`, `features`.

- **Fileira ou um à frente:** a peça decide pela própria largura. Três planos ficam lado a lado a partir de 840px; em menos que isso, um fica à frente e os vizinhos aparecem atrás. Puxe de lado, toque no vizinho ou use os pontos (`←` `→`). `layout="carousel"` e `layout="row"` fixam um dos dois.
- **Preço:** `price={{ month: 24, year: 19 }}`, os dois por mês. O desconto e a economia do ano saem da conta; não os escreva. Sem `year` em nenhum plano, a troca de período não aparece. Para plano sem valor fixo, `priceLabel="Sob consulta"`.
- **Pessoas:** `seats={{ min: 1, max: 10 }}` mostra o controle deslizante e multiplica o preço.
- **Destaque:** `featured` em um plano só. É ele que tem o botão principal, sobe mais e começa à frente.
- **Escolher:** `onChoose` recebe `{ plan, period, seats, total }`. Se devolver uma promessa, o botão espera; quando ela termina, o cartão vira e confirma. Se ela falhar ou devolver `false`, o cartão não vira, e a página mostra o erro. O valor cobrado é sempre calculado de novo no servidor.
- **Depois de escolher:** `confirmation={{ title, text, label, onContinue }}` troca os textos do verso e diz aonde o botão leva. Para um link no lugar do botão do plano, use `action`.
- O preço rola casa a casa quando muda. Com movimento reduzido, troca direto, e o cartão não gira.
