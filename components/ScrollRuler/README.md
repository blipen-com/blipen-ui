A régua de rolagem de uma lista longa: uma coluna de riscos ao lado dela, com o laranja no ponto em que a pessoa está.

É uma peça da Blipen UI, escrita em `src/regua.jsx`: `BlipenUI.ScrollRuler`, com `target`, `label` e `tip`. O resto vai para a `div`.

Você fornece a área que rola (`target`, a `ref` dela), o que a régua faz, para o leitor de tela (`label`), e, se quiser, o que se lê ao lado do dedo (`tip`).

- **Fica ao lado das linhas,** em uma coluna de 40px só dela e com a altura da lista. Dê à lista 40px de respiro no fim e ponha a régua em cima dele, com `position: absolute`: assim a sombra das linhas não é cortada. Nunca por cima das linhas.
- **A lista rola, o risco anda.** Os riscos são os do `ScrollSelect`: atrás do ponto atual sobem, à frente são sulcos, e só o do ponto é laranja. Ele é mais comprido que os outros, e o rastro se apaga atrás dele.
- **A régua leva a lista:** arrastar, tocar em qualquer altura, rolar com o ponteiro em cima, ou o teclado. As setas andam um risco, Page Up e Page Down, uma tela, Home e End vão às pontas.
- **`tip`** recebe o ponto da lista, de 0 a 1, e devolve um texto muito curto, como a letra do item: `(p) => itens[Math.round(p * (itens.length - 1))].nome[0]`. Ele aparece em um disco enquanto o dedo está na régua, e o leitor de tela o diz no lugar da porcentagem.
- **Um risco a cada 11px:** a quantidade sai da altura.
- **Lista curta não tem régua.** Com menos de duas telas de conteúdo ela some e não recebe o foco. A coluna continua lá, para as linhas não mudarem de largura.
- Esconda a barra comum da área (`scrollbar-width: none`): são duas para a mesma coisa.
- No celular, com a peça do React Native, uma batida pequena a cada risco, ao arrastar a régua e ao rolar a lista. Ver [Retorno tátil](../../native/README.md#retorno-tátil).
- Com movimento reduzido, o risco e o disco mudam na hora.
- **Uma por tela.** Área pequena dentro da página, como um menu: `ScrollArea`. Lista que chega em partes: `LoadMore`, sem a régua, porque o fim dela ainda não é o fim.
