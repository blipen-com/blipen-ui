Aviso dentro da página: o que houve, em uma frase, e o que dá para fazer.

É uma peça da Blipen UI, escrita em `src/aviso.jsx`: `BlipenUI.Notice`, com `children` (a frase), `tone` (`neutral`, `success`, `warning`, `danger`), `icon`, `action`, `note` e `live`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece a frase, o tom e, quando houver o que fazer, um botão.

- **É um sulco, porque só se lê.** O que se toca são os botões dele, que sobem do sulco com a mesma cor.
- **Tons:** neutro conta como as coisas estão; sucesso confirma; atenção pede cuidado antes de seguir; perigo é o que a pessoa pediu e não deu certo. Confirmação nunca vai em atenção.
- **Ícone:** sai do tom, e o neutro não tem. Passe outro em `icon`, pelo nome, quando ele ajudar a entender (`history`, `lock`), ou `null` para tirar.
- **Frase:** até duas linhas. Diz o que houve e o que fazer: "Não deu para salvar. Confira a conexão e tente de novo."
- **Botões** em `action`: um ou dois `Button` de `variant="secondary"`. Em `note`, uma frase pequena depois deles.
- **Leitor de tela:** perigo é lido na hora, sucesso na vez dele. O neutro e o de atenção são lidos quando a pessoa chega neles, porque costumam já estar na tela. Se um deles aparece depois de um toque, passe `live="polite"`. Só a frase é anunciada, sem os botões.
- **Quando não usar:** erro de um campo abre a gaveta do campo; ação que se faz uma vez termina no próprio botão (`ActionButton`); o que chega de fora vai para a `NotificationStack`; lista vazia é `EmptyState`.
- **Só com classes:** `.ob-notice`, com o `svg` e o texto dentro, é o tom de atenção; `.ob-notice--danger`, o de perigo.
