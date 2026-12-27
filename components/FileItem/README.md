Um arquivo em uma linha: a imagem ou o ícone do tipo, o nome, quanto já foi e o botão de tirar.

É uma peça da Blipen UI, em `src/arquivos.jsx`: `BlipenUI.FileItem` (`name`, `file`, `size`, `loaded`, `status`, `error`, `src`, `secondsLeft`, `onRemove`, `onRetry`).

Você fornece o nome e os bytes: `<FileItem name="contrato.pdf" size={1400000} loaded={300000} />`.

- O estado sai dos números: com `loaded` menor que `size`, está enviando; igual, ou sem `loaded`, está enviado; com `error`, falhou. `status` diz outro: `"waiting"` (na fila) ou `"uploading"` enquanto o servidor ainda confere.
- O tempo que falta é calculado pela velocidade. `secondsLeft` traz o seu.
- Ao terminar, a linha laranja corre até o fim, a barra some e o botão vira um certo verde. Sob o ponteiro ou o teclado ele volta a ser um x, para tirar. No toque o x fica, e o certo vai para junto de "Enviado".
- A altura não muda de um estado para o outro. Só uma mensagem de erro comprida cresce, para ser lida inteira.
- **Imagem aparece ela mesma.** Passe em `file` o arquivo que veio de `onFiles` ou `onAdd`, e a peça desenha a miniatura no aparelho, sem enviar nada e sem precisar liberar `blob:` na política de segurança. O que já está no servidor vem por `src`, com endereço `data:` ou do próprio site.
- **O resto tem um ícone por família**, pela terminação do nome: imagem, vídeo, áudio, PDF, texto, planilha, apresentação, compactado, código, chave ou certificado, e a folha em branco para o que ela não conhece. Sem terminação, vale o tipo do `file`. A imagem que o navegador não abre (HEIC fora do Safari) também fica com o ícone.
- Nome comprido encolhe no meio: o tipo continua à vista.
- É uma peça que sobe. Não ponha dentro de um `Card`.
