Um botão que só faz se a pessoa segurar até o fim. Para o que não dá para desfazer, como enviar dinheiro ou assinar.

É uma peça da Blipen UI, escrita em `src/segurar.jsx`: `BlipenUI.HoldButton`, com o rótulo em `children`, `onConfirm` (o que fazer), `icon` e `duration`. Os textos se trocam em `busyLabel`, `doneLabel`, `hintLabel`, `againLabel`, `retryLabel` e `errorText`.

```jsx
<HoldButton busyLabel="Enviando" doneLabel="Enviado" againLabel="Toque de novo para enviar" errorText="Sem conexão. Nada foi enviado."
  onConfirm={() => envia(valor, pessoa)}>Segurar para enviar</HoldButton>
```

- **Segurando:** o disco corre no sulco, com a linha laranja atrás, e o texto some por baixo dele. Leva 1,3 segundo. Segurar em qualquer ponto do botão vale; não é preciso arrastar.
- **Soltar antes do fim** volta tudo, e nada acontece. Um toque curto troca o rótulo por "Segure até o fim".
- **Trocar de aba ou de app** também solta. O tempo com a página parada não conta.
- **Fazendo:** `onConfirm` é chamada uma vez. Se ela devolver uma promessa, a peça espera.
- **Feito:** o botão diz como ficou e não se aperta mais. Para começar de novo, troque a `key`.
- **Falhou:** quando a promessa é recusada, a mensagem abre a gaveta de sempre e o disco volta. Se o seu código trata o erro, lance-o de novo.
- **Teclado:** segurar `Espaço` ou `↵` é o mesmo que segurar com o dedo.
- **Leitor de tela:** quem não consegue segurar toca duas vezes. O primeiro toque pede o segundo, que é esperado por 6 segundos.
- **Movimento reduzido:** a linha e o disco continuam andando com o dedo, porque são o tempo que falta. O resto muda sem animar.
- **Rótulo:** diga o gesto e o que ele faz, em até quatro palavras.
- **Quando não usar:** excluir continua no `AlertDialog`; o que se desfaz é `ActionButton`; todo o resto é `Button`. No máximo um por tela.
