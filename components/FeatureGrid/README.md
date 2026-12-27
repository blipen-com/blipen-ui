O que está incluído, em um relance: os principais em azulejos e o resto em pílulas.

É uma peça da Blipen UI, escrita em `src/incluido.jsx`: `BlipenUI.FeatureGrid`, com `items` (`id`, `label`, `icon` e `main`) e `label`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece os itens, com `main` nos principais, e `label`, o nome da lista para o leitor de tela.

- **Tudo é sulco, porque nada aqui se toca.** Para escolher entre opções, use a grade de escolha ou o `ToggleGroup`.
- **Três principais** e de quatro a seis dos outros. Com outra conta, a última linha se ajusta e não sobra buraco.
- Uma ou duas palavras por item, sem frase. Se o item precisa de explicação, use uma lista.
- Nada é laranja: aqui nenhum item vale mais que o outro.
- Em um espaço com menos de 280px, cada item ocupa a linha inteira.
- Para comparar planos e preços: `PricingTable`.
