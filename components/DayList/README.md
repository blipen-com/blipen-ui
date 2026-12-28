O que aconteceu, dia por dia, em uma linha do tempo.

É uma peça da Blipen UI, escrita em `src/dias.jsx`: `BlipenUI.DayList`, com `days` (`id`, `label`, `items`), `label`, `emptyText`, `format` e `titleAs`. Cada acontecimento tem `id`, `time`, `title`, `detail`, `value` e `tone`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece os dias e os acontecimentos na ordem em que devem aparecer, com a hora em 24 horas: `"09:05"`. A peça escreve a hora no formato do idioma.

- **Um sulco por dia,** com um ponto em relevo para cada acontecimento. Um dia sem nada não aparece.
- **A cor é só reforço.** `tone="good"` e `tone="bad"` pintam o ponto e o valor de verde ou vermelho: diga em `value` como terminou, "Entrou" ou "Recusado".
- `titleAs` ajusta o nível do título do dia ao da página.
- É só para ver: nada aqui se toca. Linhas que se abrem ou se apagam: `RowActions`. O que ainda vem hoje: `DayStrip`.
