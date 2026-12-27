Um botão que faz uma coisa uma vez e diz, no mesmo lugar, que está feita. Ao lado, abre-se o Desfazer.

É uma peça da Blipen UI, escrita em `src/acao.jsx`: `BlipenUI.ActionButton`, com `children`, `icon`, `onAction`, `onUndo`, `busyLabel`, `doneLabel`, `errorText`, `defaultDone` e `disabled`. O resto (`id`, `ref`) vai para o botão.

Você fornece o rótulo, no infinitivo ("Adicionar ao calendário"), e `onAction`, que faz. Se ela devolver uma promessa, a peça espera.

- **Feito, o botão afunda e vira a resposta:** "No seu calendário", com o sinal de certo. Ela não se toca mais. Escreva `doneLabel` como o estado das coisas, não como "Sucesso".
- **`onUndo` abre o Desfazer ao lado.** Passe sempre que der para voltar. Sem ela, só a resposta aparece.
- **Se falhar,** o botão vira a tampa de uma gaveta com o que houve e passa a dizer "Tentar de novo". Escreva em `errorText` o que aconteceu e se algo ficou pela metade.
- Se já estava feito quando a tela abriu, passe `defaultDone`.
- O foco do teclado segue do botão para o Desfazer, e de volta.
- Ocupa a largura que tiver. **É a ação principal da tela: uma só.** Para o que se faz várias vezes, ou leva a outra tela, use `Button`.
