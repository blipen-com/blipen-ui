O mostrador de uma permissão: um disco grande com o ícone dela, que acorda quando a pessoa permite.

É uma peça da Blipen UI, em `src/pecas.jsx`: `BlipenUI.PermissionDial` (`icon`, `on`, `denied`, `count`, `done`).

Você fornece o ícone e se a permissão foi dada ou negada.

- É o desenho do `Dial`, sem ser botão: quem liga é a chave da `PermissionRow`.
- **Dormindo:** ícone em `color-muted`. **Acordado:** em `color-accent`, com um movimento de uma vez só.
- **Cada ícone tem o seu movimento:** `bell` toca, `pin` cai e solta uma onda no chão, `camera` fecha o obturador e dispara o flash. Qualquer outro só cresce.
- **Negada** (`denied`): o avesso do acordar. O `bell` dá dois toques abafados, o `pin` quica e tomba, a `camera` fecha a lente; outro ícone só se encolhe. Depois, um risco corta o ícone e fica, para quem volta ver que já foi negada. Segue em `color-muted`: negar é uma escolha, não um erro, por isso nunca em `color-danger`.
- `denied` é só para um pedido que o aparelho respondeu com não. Quem ainda não pediu vê o ícone dormindo, sem risco.
- **A luz laranja** aparece durante o movimento e some, como o degradê do traço. Parado, o disco é liso.
- `count` põe um número ao lado do ícone quando está ligado: "3" no sino.
- `done`: o traço fecha o círculo em 0,7 segundo e o ícone vira um certo.
- É só desenho, escondido do leitor de tela. O estado em palavras tem de estar ao lado.
- Um por tela, e nunca junto do `Dial`. Com movimento reduzido, só a cor muda, e o risco já aparece pronto.
