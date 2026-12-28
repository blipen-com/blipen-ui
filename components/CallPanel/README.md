Uma chamada, do toque ao fim.

É uma peça da Blipen UI, escrita em `src/chamada.jsx`: `BlipenUI.CallPanel`, com `state` (`ringing`, `talking`, `ended`, `declined`), `name`, `detail`, `icon`, `picture`, `startedAt`, `onAnswer`, `onDecline`, `onHangUp`, `muted`, `onMutedChange`, `speaker`, `onSpeakerChange`, `footer` e `titleAs`. O resto (`id`, `className`) vai para o elemento de fora.

A ligação é do produto: a peça mostra em que pé ela está e oferece os botões de cada momento.

- **Dois botões para responder,** longe um do outro, cada um com o nome embaixo. Recusar à esquerda, atender à direita.
- **O botão tocado fica afundado** até o `state` mudar, e os outros se apagam. A função é chamada no toque, sem espera.
- **O tempo** conta pelo relógio desde `startedAt`. Sem ela, desde que `state` virou `talking`. Depois do fim, ele continua à mostra.
- O botão do microfone e o do alto-falante só aparecem com `onMutedChange` e `onSpeakerChange`. O microfone desligado leva um risco.
- `footer` é o que se pode fazer depois do fim: chamar de novo, por exemplo.
- As ondas em volta da foto param com menos movimento ligado no aparelho. O som do toque é do produto.
- Um pedido por escrito, com prazo: `TimedRequest`. Falar com um assistente: `VoiceDial`.
