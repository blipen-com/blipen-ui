Um número com contexto, para um painel de resumo.

É `StatCard`: `label`, `value`, `change`, `changeUnit`, `period`, `betterWhen` (`higher` ou `lower`), `chart`, `footer`, `loading`.

Você fornece o rótulo, o número e, se houver, quanto ele mudou.

- `value` em número sai no formato do idioma em uso. Texto sai como veio: "4 de 5". Sem valor, um traço.
- `change` é a diferença, com sinal: `6` subiu, `-33` caiu, `0` ficou igual. Com `changeUnit="%"`, o sinal de porcentagem segue o idioma.
- Subir é bom por padrão. Quando cair é que é bom, como em "Senhas fracas", use `betterWhen="lower"`. O bom sai em `color-success`, o ruim em `color-danger`, sempre com a seta. O leitor de tela ouve "subiu 6 pontos".
- `chart` recebe um `TrendChart compact`. `footer` é um texto curto ou um link, abaixo de uma linha fina.
- Carregando: use `loading` e passe já o que se sabe (`period`, `chart`, `footer`). Eles guardam o lugar, e o cartão não muda de tamanho quando o valor chega. Se a variação ainda vem e não há `period`, passe `change={null}`.
- O cartão afunda, porque só se lê. Não ponha dentro de um `Card` nem faça dele um botão.
- Em uma grade, ponha o `StatCard` direto na grade: os da mesma linha ficam com a mesma altura e o rodapé embaixo.
