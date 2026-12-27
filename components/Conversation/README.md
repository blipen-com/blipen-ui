Uma conversa em balões, com a espera da resposta e o campo embaixo.

É uma peça da Blipen UI, escrita em `src/conversa.jsx`: `BlipenUI.Conversation`, com `messages` (`id`, `from` e `text`), `onSend`, `waiting`, `theirName`, `label`, `suggestions`, `onDictate`, `dictating`, `value`, `onChange` e `placeholder`. O resto (`name`, `ref`) vai para o campo.

Você fornece as mensagens, da mais antiga à mais nova, e `onSend`, que recebe o texto enviado e o põe na lista.

- **O que a pessoa disse fica no sulco, à direita; a resposta, em relevo, à esquerda.** `from` é `"me"` ou `"them"`.
- **A resposta pode chegar aos poucos:** mude o `text` com o mesmo `id`, e a lista acompanha. Antes da primeira palavra, use `waiting`.
- **A lista fica no fim enquanto a pessoa estiver no fim.** Se ela subiu para reler, nada a puxa de volta, só a mensagem que ela mesma enviar.
- **Se `onSend` devolver uma promessa,** o campo espera por ela. Se ela falhar, o texto volta para o campo e a gaveta diz que a mensagem não foi. Nesse caso, só ponha a mensagem na lista depois que ela for.
- **Ditar:** com `onDictate`, o botão do campo vazio é um microfone, e vira o de enviar assim que há texto. Enquanto `dictating`, ele para. Quem ouve é o produto, que escreve em `value`. O mesmo vale na `AskBar`.
- Sem altura, a lista tem 262px. Com altura em `style` ou `className`, ela ocupa o que sobra do campo.
- `theirName` diz ao leitor de tela quem respondeu. Entre duas pessoas, passe o nome.
- Balão é para resposta curta. Texto longo, tabela e código ficam apertados: leve para fora da conversa.
- Um pedido por vez, que mostra antes o que vai mudar: `AskBar`.
