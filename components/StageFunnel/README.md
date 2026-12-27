Quantos chegam a cada etapa de um caminho e onde se perde mais.

É uma peça da Blipen UI, escrita em `src/funil.jsx`: `BlipenUI.StageFunnel`, com `stages` (`label` e `value`; `id` é opcional), `label`, `format` e `unit`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece as etapas, da primeira à última, e `label`, o nome do caminho para o leitor de tela.

- **Um tubo por etapa,** cheio em relação à maior delas. Só a última é laranja: é o resultado.
- **Entre os tubos** fica a parte que passa para a etapa seguinte. A menor delas usa `color-warning`, e a frase de baixo diz a mesma coisa com palavras: "Maior perda: de Proposta para Fechado, 18 pessoas".
- **A maior perda é a de menor porcentagem,** não a de mais gente. Se ninguém se perde, a frase não aparece.
- `unit` é o que se conta: um texto (`"pessoas"`) ou uma função que escolhe o plural, `(n) => (n === 1 ? "pessoa" : "pessoas")`.
- De três a cinco etapas, com nomes de uma palavra. Com mais, os tubos não cabem no celular.
- Quando os valores mudam, os tubos enchem ou esvaziam, e os números os acompanham.
