Um calendário de semana ou de mês, com o dia escolhido em destaque e o que há nele.

É uma peça da Blipen UI, em `src/calendario.jsx`: `Calendar` (`value`, `defaultValue`, `onChange`, `view`, `defaultView`, `onViewChange`, `events`, `onAdd`, `addLabel`, `action`, `today`, `weekStart`).

Você fornece os compromissos: `events={[{ date: "2026-12-25", time: "18:00", title: "Ceia de Natal", place: "Casa" }]}`.

- Os dias são texto, `"2026-12-25"`, sem hora nem fuso. `onChange` e `onAdd` devolvem o mesmo formato.
- A escolha é um disco que sobe do sulco e desliza até o dia. De semana para mês, o cartão se abre em volta da semana à vista.
- Pontos embaixo do dia: um por compromisso, até três. No dia escolhido aparecem até três linhas; com mais de três, duas e "mais 2".
- As setas passam a semana ou o mês e levam a escolha junto: em 31 de janeiro, a próxima é 28 de fevereiro.
- Hoje, quando não é o escolhido, é um sulco vazio com o número em negrito.
- A semana começa no domingo em português e inglês e na segunda nos outros idiomas. `weekStart` muda isso.
- Teclado: `←` `→` andam um dia, `↑` `↓` uma semana, `Home` e `End` vão às pontas da semana, `PageUp` e `PageDown` trocam o mês.
- No Next.js, sem `value` nem `defaultValue`, o servidor só guarda o lugar: quem sabe que dia é hoje é o aparelho da pessoa.
- Ocupa a largura de onde está, até 380px. No celular, use dentro de `.ob-touch`.
- Um por tela, solto na página. Não ponha dentro de um `Card`: são dois relevos iguais, um no outro.
