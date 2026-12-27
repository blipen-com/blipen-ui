Os próximos compromissos em um relance, com o que vem agora em destaque.

É uma peça da Blipen UI, escrita em `src/dia.jsx`: `BlipenUI.DayStrip`, com `items` (`id`, `time`, `label`, `icon` e `was`), `now`, `label`, `doneText`, `loading` e `format`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece os compromissos, em qualquer ordem, com a hora em 24 horas: `"07:30"`. A peça escreve a hora no formato do idioma.

- **De um a quatro, com nomes curtos.** Se forem mais, aparecem o que acabou de passar e os três seguintes.
- **Só o próximo tem o ícone laranja.** O que passou fica em cinza, e a linha de baixo diz quanto falta: "Treino em 50 min". No fim, "Nada mais por hoje", ou o que vier em `doneText`.
- **Quando um horário muda, passe a hora de antes em `was`.** A nova rola no lugar e a linha de baixo diz o que era. Tire o `was` quando a pessoa já tiver visto. Para rolar, o `id` precisa ser o mesmo.
- **Sem `now`, vale o relógio do aparelho,** conferido a cada dez segundos. No servidor, nada fica marcado até a página abrir, porque ele pode estar em outro fuso.
- `loading` mostra as colunas vazias, no mesmo lugar.
- Os ícones são lisos e do mesmo traço da biblioteca: 1,9px em grade de 24. Passe o nome ou o seu desenho.
- É só para ver: nada aqui se toca. Escolher um dia: `Calendar`.
