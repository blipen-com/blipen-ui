Quem está na frente: nomes e valores do maior para o menor, com uma barra em cada linha.

É uma peça da Blipen UI, escrita em `src/ranking.jsx`: `BlipenUI.RankBars`, com `items` (`id`, `label` e `value`), `label` e `format`. O resto (`id`, `className`) vai para a lista.

Você fornece os itens, em qualquer ordem, e `label`, o nome da lista para o leitor de tela.

- **A peça ordena sozinha.** Empate fica na ordem em que veio; item sem valor (`null`) mostra um traço e vai para o fim.
- **Quando os valores mudam, as linhas deslizam** até o lugar novo e as barras correm junto. Para isso, o `id` de cada item precisa ser sempre o mesmo.
- **Só o primeiro é laranja.** Os outros são cinza: a ordem e o tamanho da barra já dizem o resto.
- As barras se comparam com a do primeiro, que é sempre cheia.
- Nome comprido quebra em duas linhas e ocupa no máximo 42% da largura.
- Até uns oito itens. Para mais, mostre os primeiros e leve a lista inteira para outra tela.
- Números ao longo do tempo: `TrendChart`. Etapas em sequência: `StageFunnel`.
