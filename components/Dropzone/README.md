A área onde se soltam arquivos. Tocar nela abre a escolha do aparelho.

É uma peça da Blipen UI, em `src/arquivos.jsx`: `BlipenUI.Dropzone` (`onFiles`, `onReject`, `accept`, `maxSize`, `multiple`, `disabled`, `label`, `activeLabel`, `hint`, `error`, `name`).

Você fornece o que ela aceita e o que fazer com os arquivos. Ela não envia nada.

- **Reage antes de soltar.** Com o arquivo a até 140px, o sulco afunda mais um pouco e o botão redondo, com o ícone em laranja, pende para ele. Em cima, a área cresce, o botão sobe e o texto vira "Solte para enviar".
- **Ao soltar,** o arquivo sai de onde caiu, inclinado como vinha, e voa até o botão, que afunda para engolir. Enquanto a pessoa arrasta, a imagem do arquivo é do sistema dela: nenhuma página consegue inclinar essa parte.
- `accept` é o mesmo do campo de arquivo (`.png,.pdf`, `image/*`) e vale também para o que é solto. `maxSize` é em bytes, de mil em mil: `20e6` são 20 MB.
- A linha de apoio sai daí: "PNG, JPG ou PDF · até 20 MB". `hint` troca o texto.
- O que não entra abre a gaveta de erro com o motivo e o que fazer. Os outros arquivos seguem. `error` abre a gaveta com um aviso seu.
- Soltar um arquivo fora da área não faz o navegador sair da página.
- O tipo é conferido pelo nome e pelo que o navegador diz. O servidor confere de novo.
- No toque, o texto é "Escolher arquivos".
