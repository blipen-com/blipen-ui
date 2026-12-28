Uma lista em que cada linha guarda as suas ações, ao deslizar ou ao segurar.

É uma peça da Blipen UI, escrita em `src/linhas.jsx`: `BlipenUI.RowActions`, com `items` (`id`, `title`, `detail`, `icon`), `actions` (`id`, `label`, `icon`, `danger`, `doneLabel`, `onSelect`), `variant` (`swipe`, `hold`), `onOpen` e `label`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece a lista já em ordem e tira dela a linha apagada, em `onSelect`.

- **Deslizar (`swipe`):** uma ou duas ações, só com o ícone. A linha vai para a esquerda e os botões ficam soltos na base, com 12px entre eles.
- **Segurar (`hold`):** até cinco ações, com nome, em um menu junto da linha. As outras se apagam. O botão direito do mouse também abre.
- **Apagar tem volta.** Com `doneLabel`, a linha vira a resposta no mesmo lugar, com o Desfazer. `onSelect` só é chamada quando os seis segundos acabam, ou quando a pessoa sai da tela. A contagem para com o ponteiro em cima ou o foco dentro. Se `onSelect` falhar, a linha volta.
- **Teclado:** a seta para a esquerda abre as ações e Esc fecha. O leitor de tela encontra um botão "Ações" em cada linha.
- `onOpen` é o toque na linha. Sem ela, o toque abre as ações.
- Nada de gesto escondido como único caminho: o que está nas ações também fica na tela do item.
- Um botão que se faz uma vez e tem volta: `ActionButton`.
