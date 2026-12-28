A janela da câmera que lê um código.

É uma peça da Blipen UI, escrita em `src/leitor.jsx`: `BlipenUI.CodeScanner`, com `state` (`scanning`, `found`, `blocked`), `stream`, `children`, `hint`, `foundText`, `onType`, `typeLabel`, `onSettings`, `blockedTitle` e `blockedText`. O resto (`id`, `className`) vai para o elemento de fora.

A câmera e a leitura são do produto. Passe a imagem em `stream`, de `getUserMedia`, ou o seu vídeo como `children`, e mude `state` quando o código for lido.

- **A imagem fica em uma janela afundada,** com uma linha laranja que varre. Ao ler, a linha some e o certo aparece no meio.
- **Sempre há uma saída.** Passe `onType`, para quem não consegue apontar a câmera digitar o código.
- **Sem acesso à câmera** (`blocked`), a peça diz por quê e oferece os ajustes do aparelho (`onSettings`) e a digitação.
- Diga em `hint` onde está o código: "Aponte para o código que está na etiqueta".
- Peça a câmera só quando a pessoa abrir o leitor, e desligue o `stream` ao sair. Para explicar o pedido antes: `PermissionDial`.
