O mostrador de uma permissão: um disco grande com o ícone dela, que acorda quando a pessoa permite.

É uma peça da Blipen UI, em `src/pecas.jsx`: `BlipenUI.PermissionDial` (`icon`, `on`, `count`, `done`).

Você fornece o ícone e se a permissão foi dada.

- É o desenho do `Dial`, sem ser botão: quem liga é a chave da `PermissionRow`.
- **Dormindo:** ícone em `color-muted`. **Acordado:** em `color-accent`, com um movimento de uma vez só.
- **Cada ícone tem o seu movimento:** `bell` toca, `pin` cai e solta uma onda no chão, `camera` fecha o obturador e dispara o flash. Qualquer outro só cresce.
- **A luz laranja** aparece durante o movimento e some, como o degradê do traço. Parado, o disco é liso.
- `count` põe um número ao lado do ícone quando está ligado: "3" no sino.
- `done`: o traço fecha o círculo em 0,7 segundo e o ícone vira um certo.
- É só desenho, escondido do leitor de tela. O estado em palavras tem de estar ao lado.
- Um por tela, e nunca junto do `Dial`. Com movimento reduzido, só a cor muda.
