O envio de arquivos inteiro: título, área, lista e o botão de concluir.

É uma peça da Blipen UI, em `src/arquivos.jsx`: `BlipenUI.FileUpload` (`files`, `onAdd`, `onOpen`, `onRemove`, `onRetry`, `onDone`, `done`, `title`, `description`, `doneLabel`, `doneMessage`, e do `Dropzone`: `accept`, `maxSize`, `multiple`, `disabled`, `label`, `hint`, `error`, `onReject`).

Você guarda a lista e faz o envio. A peça desenha: `files={[{ id: "1", name: "contrato.pdf", size: 1400000, loaded: 300000 }]}`.

- `onAdd` recebe os arquivos novos (`File[]`). Acrescente cada um à lista com um `id` e o próprio `file`, que dá a miniatura das imagens, e atualize `loaded` conforme o envio anda.
- Clicar em um arquivo o mostra (ver `FileItem`). `onOpen` recebe o `id` e faz outra coisa no lugar.
- `onRemove` e `onRetry` recebem o `id`. Ao tirar um arquivo que ainda está indo, cancele o envio.
- A linha nova desce da área; a que sai vai para o lado e as de baixo sobem. O foco do teclado passa para a linha seguinte.
- A frase embaixo do título conta os arquivos. `title={null}` e `description={null}` tiram as duas.
- Com `onDone` aparece o botão de concluir. Ele espera os envios terminarem; com `done`, afunda e diz "Tudo enviado".
- Quem ouve a tela sabe quando cada arquivo termina ou falha.
- Não tem painel próprio: ponha direto na página, em um `Dialog` ou em uma folha, nunca em um `Card`. Vai até 480px de largura.
