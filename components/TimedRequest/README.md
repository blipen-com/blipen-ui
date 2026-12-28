Um pedido que espera resposta, com o prazo em um anel.

É uma peça da Blipen UI, escrita em `src/prazo.jsx`: `BlipenUI.TimedRequest`, com `title`, `text`, `actions` (`id`, `label`, `icon`, `main`, `danger`, `doneTitle`, `doneText`, `onSelect`), `seconds`, `left`, `urgentAt`, `onExpire`, `expiredTitle`, `expiredText`, `errorText` e `titleAs`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece o prazo inteiro em `seconds` e quanto falta em `left`, contado pelo servidor. A peça conta dali em diante pelo relógio.

- **O anel esvazia** e o número diz o tempo que falta. Nos últimos 20 segundos (`urgentAt`), o número fica laranja e o leitor de tela avisa, uma vez.
- **A resposta fica no lugar do pedido:** `doneTitle` e `doneText` dizem o que aconteceu. Com o prazo no fim, `expiredTitle` e `expiredText`.
- **Se `onSelect` devolver uma promessa,** o botão espera. Se ela falhar, a gaveta do erro se abre e dá para tentar de novo. Quem respondeu a tempo não vê o pedido vencer enquanto espera.
- Diga no `expiredText` o que acontece sem resposta. O servidor é quem decide se o prazo acabou: a peça só mostra.
- Um por tela: o anel vale como o mostrador (`Dial`).
- Uma chamada de voz: `CallPanel`. Uma escolha sem prazo: `AlertDialog`.
