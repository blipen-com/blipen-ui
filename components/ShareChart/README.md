De que um total é feito, com uma cor para cada parte.

É uma peça da Blipen UI, escrita em `src/partes.jsx`: `BlipenUI.ShareChart`, com `parts` (`id`, `label`, `value`, `icon`, `color`), `variant` (`ring`, `blocks`, `bubbles`), `value`, `defaultValue`, `onChange`, `label` e `format`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece as partes, da maior para a menor. A soma delas é o total.

- **Anel (`ring`)** com a lista embaixo, quando os valores importam. **Blocos (`blocks`)** quando a proporção importa. **Bolhas (`bubbles`)** para um resumo leve.
- **Só a escolhida tem a cor cheia;** as outras ficam com um tom dela. Tocar troca, e o nome e o valor estão sempre escritos.
- **Até quatro cores,** nesta ordem: roxo, âmbar, verde-água e vermelho, que se distinguem também por quem não vê todas as cores. Da quinta parte em diante, a peça soma em "Outros", em cinza.
- Para a mesma parte ter a mesma cor em todos os meses, passe `color`.
- Parte com zero fica na lista, mas não no desenho. Sem nenhum valor, a peça diz que não há dados.
- Comparar tamanhos entre muitas coisas: `RankBars`. Etapas que se perdem no caminho: `StageFunnel`.
