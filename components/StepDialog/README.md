A etapa de um fluxo: um diálogo solto por cima do conteúdo, perto da base no celular e no meio da janela no computador e na web. Serve para criar conta, entrar, recuperar o acesso e outros fluxos com campos ou passos.

Composição: `.ob-etapa` e `data-theme` na raiz, com `.ob-touch` no celular; dentro, nesta ordem, o que fica atrás, o véu (`.ob-scrim`) e `.ob-etapa__rola` com a ficha `.ob-step`.

Você fornece a marca, o progresso quando há passos, o título, o texto, os campos e as ações.

- **Lugar no computador e na web:** no meio da janela, com 512px de largura, 24px livres dos lados e 32px em cima e embaixo. Mais alta que a janela, a etapa rola inteira. A barra da janela fica por cima do véu e continua funcionando.
- **Lugar no celular:** a 12px dos lados e 12px da base, ou acima da área segura quando ela é maior. O diálogo cresce para cima e para 12px abaixo da área segura do alto; daí em diante rola inteiro. Com o teclado aberto, a base é o alto do teclado.
- **Peça:** `color-overlay`, cantos de 32px, no celular 26px em cima e embaixo e 22px dos lados, na janela 34px e 36px, e o relevo do `Dialog` (`--dlg-*`). Dentro dele, campos e botões usam `color-overlay` como base.
- **Movimento:** no celular, sobe da borda em 380ms, com a curva das folhas, e desce em 260ms ao fechar. Na janela, chega e sai como o `Dialog`: 240ms e 150ms, quase no lugar. De um passo para o outro a ficha fica no lugar e só o conteúdo muda. Com "reduzir movimento", aparece e some na hora. Ao sair, o véu e o borrão clareiam junto com a ficha, e a barra da janela não muda nem sai do lugar.
- **Leitor de tela e teclado:** `role="dialog"`, `aria-modal="true"` e o título como nome. O que está atrás fica `inert` e fora do leitor de tela, menos a barra da janela. Ao fechar, o foco volta ao botão que abriu a etapa.
- **Tocar fora não fecha:** a etapa tem campos preenchidos ou uma chave que só aparece uma vez. Quem fecha é "Voltar", "Cancelar" ou a ação.
- **Avisos na etapa:** o que explica por que a pessoa está ali (a sessão acabou, o dispositivo foi removido, o app foi fechado no meio) fica embaixo do texto, em um `Notice` neutro ou de atenção. O que falhou agora fica junto do botão que falhou, em um `Notice` de perigo.
- **Folha, diálogo ou etapa:** escolha rápida e confirmação são folha (`.ob-sheet`) no celular e `Dialog` ou `AlertDialog` na janela. Fluxo com campos ou passos é etapa.
