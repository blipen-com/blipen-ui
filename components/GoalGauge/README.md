Quanto de uma meta já foi: o arco enche, uma marca mostra a meta e a linha de baixo diz o que falta.

É uma peça da Blipen UI, escrita em `src/meta.jsx`: `BlipenUI.GoalGauge`, com `value`, `goal`, `max`, `label`, `goalLabel` e `format`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece o valor, a meta e `label`, que é o nome da peça para o leitor de tela. Ele não aparece: o título visível é o do cartão em volta.

- **O arco vai além da meta:** sem `max`, a marca fica a quatro quintos dele. Assim, quem passa da meta vê quanto passou. Um valor maior que `max` enche o arco, e a linha de baixo diz o resto.
- **A linha de baixo** diz "Faltam R$ 36 mil", "Meta batida" ou "R$ 18 mil acima da meta", nos seis idiomas. O valor vem de `format`, o mesmo do número do meio.
- **A porcentagem é inteira e não arredonda para cima no fim:** quem ainda não chegou nunca lê 100%.
- **O número diminui para caber** quando o texto é longo. Prefira a forma curta: "R$ 84 mil", não "R$ 84.000,00".
- `goalLabel` é o nome ao lado da marca, em uma palavra. Sem ele, "Meta".
- Quando o valor muda, o traço corre e o número o acompanha. Com movimento reduzido, tudo muda na hora.
- Sem valor (`null`), aparece um traço. A peça ocupa a largura que tiver, até 344px.
- **Um por cartão, e poucos por tela.** Progresso de uma tarefa: `ProgressBar`. Nota de 0 a 100, sem meta: `Dial` com `value`. Quantidade que se ajusta: `ArcSlider`.
