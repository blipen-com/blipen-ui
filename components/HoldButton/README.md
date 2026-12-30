Um botão que só faz se a pessoa arrastar o disco até o fim. Para o que não dá para desfazer, como enviar dinheiro ou assinar.

É uma peça da Blipen UI, escrita em `src/segurar.jsx`: `BlipenUI.HoldButton`, com o rótulo em `children`, `onConfirm` (o que fazer) e `icon`. Os textos se trocam em `busyLabel`, `doneLabel`, `hintLabel`, `againLabel`, `retryLabel` e `errorText`.

```jsx
<HoldButton busyLabel="Enviando" doneLabel="Enviado" againLabel="Toque de novo para enviar" errorText="Sem conexão. Nada foi enviado."
  onConfirm={() => envia(valor, pessoa)}>Arrastar para enviar</HoldButton>
```

- **Arrastando:** o disco segue o dedo no sulco, com a linha laranja atrás, e o texto some por baixo dele. Chegou ao fim, está confirmado, sem esperar soltar.
- **Só o disco se arrasta.** Tocar ou segurar, no disco ou no resto do botão, não confirma nada: ao soltar, o rótulo vira "Arraste até o fim" por um instante. Fora do disco, o dedo rola a página.
- **Soltar antes do fim** volta tudo, e nada acontece. Trocar de aba ou de app também solta.
- **Fazendo:** `onConfirm` é chamada uma vez. Se ela devolver uma promessa, a peça espera.
- **Feito:** o botão diz como ficou e não se aperta mais. Para começar de novo, troque a `key`.
- **Falhou:** quando a promessa é recusada, a mensagem abre a gaveta de sempre e o disco volta. Se o seu código trata o erro, lance-o de novo.
- **Teclado e leitor de tela:** quem não arrasta confirma duas vezes, com `Espaço`, `↵` ou o toque do leitor. A primeira pede a segunda, que é esperada por 6 segundos. Manter a tecla presa conta como uma vez só.
- **Movimento reduzido:** a linha e o disco continuam andando com o dedo, porque mostram quanto falta. O resto muda sem animar.
- **Rótulo:** diga o gesto e o que ele faz, em até quatro palavras.
- **Quando não usar:** excluir continua no `AlertDialog`; o que se desfaz é `ActionButton`; todo o resto é `Button`. No máximo um por tela.
