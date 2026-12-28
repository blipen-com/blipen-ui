O que entrou, o que saiu e o que sobrou em cada período.

É uma peça da Blipen UI, escrita em `src/fluxo.jsx`: `BlipenUI.FlowChart`, com `periods` (`id`, `label`, `name`, `in`, `out`, `opening`), `variant` (`pairs`, `mirror`, `bridge`), `value`, `defaultValue`, `onChange`, `opening`, `label`, `format` e `formatShort`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece os períodos, do mais antigo ao mais novo, com `in` e `out` positivos. A peça faz as contas.

- **Lado a lado (`pairs`):** duas barras por período. **Espelho (`mirror`):** o que entrou para cima, o que saiu para baixo, e uma marca no que sobrou ou faltou. **Ponte (`bridge`):** um período por vez, do que se tinha ao que ficou.
- **A resposta vem antes do gráfico:** "Sobrou em dezembro", com o valor. O que faltou fica em `color-danger`, com a palavra.
- **Verde-água entra e vermelho sai,** sempre com o nome escrito. O período escolhido tem a cor cheia.
- Toque em um período, passe o dedo por eles ou use as setas. Começa no último.
- Em `bridge`, `opening` é o que se tinha antes do primeiro período; o que sobra passa ao seguinte. Um período pode trazer o seu `opening`. `formatShort` escreve o número em cima da barra: "5,3 mil".
- `name` é o nome por extenso, usado na frase.
- Uma linha ao longo do tempo: `TrendChart`. De que o gasto é feito: `ShareChart`.
