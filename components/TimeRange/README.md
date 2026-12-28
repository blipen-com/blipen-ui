De que horas a que horas, em um arrasto.

É uma peça da Blipen UI, escrita em `src/horario.jsx`: `BlipenUI.TimeRange`, com `value`, `defaultValue`, `onChange`, `variant` (`ruler`, `clock`), `label`, `startLabel`, `endLabel`, `startIcon`, `endIcon`, `step`, `min`, `disabled` e `format`. O resto (`id`, `className`) vai para o elemento de fora.

O valor é `{ start: "22:00", end: "07:00" }`, em 24 horas. Se o fim vem antes do começo, ele é no dia seguinte.

- **Régua (`ruler`)** para uma linha de ajustes. Ela começa à meia-noite ou ao meio-dia, onde a faixa couber inteira.
- **Relógio (`clock`)** quando o horário é o assunto da tela. São 24 horas, com a meia-noite em cima. Vale como o mostrador (`Dial`): um por tela.
- **Cada ponta anda sozinha, e o meio leva as duas.** Tocar fora da faixa traz a ponta mais próxima.
- **Os riscos acendem dentro da faixa,** mais fortes perto das pontas, e os números rolam.
- `step` é de quantos em quantos minutos (30) e `min`, a menor duração (60).
- **Teclado:** as setas andam um passo, Page Up e Page Down, uma hora.
- `startIcon` e `endIcon` são a lua e o sol. Troque quando não for um horário de noite.
- Uma quantidade só: `ArcSlider`. Um dia: `Calendar`.
