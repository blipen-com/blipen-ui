De qual mês são os números. O botão mostra o mês em uso e abre um painel com os doze meses de um ano.

É uma peça da Blipen UI, escrita em `src/periodo.jsx`: `BlipenUI.PeriodPicker`, com `value`, `defaultValue`, `onChange`, `min`, `max`, `label`, `align` (`start`, `center`, `end`), `size` (`sm`, `md`, `lg`), `disabled` e `defaultOpen`. O resto (`id`, `className`) vai para o elemento de fora.

O mês é um texto, `"2026-12"`, na entrada e em `onChange`: assim o fuso não muda a conta.

- **Escolher fecha o painel** e devolve o foco ao botão. Esc e um toque fora também fecham.
- **Sem `max`, vai até o mês de hoje:** um painel de números olha para trás. Para meses que ainda vêm, passe a data ou `null`, que tira o limite. `min` é o primeiro mês. Fora dos limites, o mês fica apagado.
- **Teclado:** as setas andam pelos meses e passam de um ano ao outro, Page Up e Page Down mudam o ano, Home e End vão a janeiro e a dezembro.
- Sem um mês escolhido, o botão diz "Escolha o mês".
- `label` não aparece: entra antes do mês no nome do botão, para o leitor de tela ("Resultados: Dezembro de 2026").
- O nome dos meses segue o idioma em uso.
- No canto direito da tela, use `align="end"`. Se faltar espaço, o painel vai para o outro lado sozinho.
- Um dia: `Calendar`. Duas a cinco opções fixas, como "Mês" e "Ano": `SegmentedControl`.
