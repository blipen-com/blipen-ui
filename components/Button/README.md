Botão de ação, em quatro papéis: primário, secundário, ghost e destrutivo; o botão só de ícone é o `IconButton`.

São os itens reais do affectUI (`button-clean`, `icon-button-clean`): `Button` e `IconButton`. `variant`: `primary`, `secondary`, `ghost`, `destructive`; `size`: `sm` (30px), `md` (36px), `lg` (44px). `icon` aceita um elemento ou o nome de um ícone do conjunto (`icon="copy"`). No produto: `npx shadcn@latest add @affectui/button-clean`.

Você fornece o rótulo (verbo no infinitivo: "Copiar senha", "Desbloquear"), o papel e o tamanho.

- **Todo botão tem relevo.** Sobe em repouso e afunda ao apertar, inclusive o ghost, o de ícone e os que ficam dentro de um campo.
- **Primário** (cor da base, `shadow-card`, rótulo em `color-accent` com peso 700, ícone em `color-primary`): do mesmo material dos outros, um pouco mais alto, com o laranja só no rótulo e no ícone. Nunca preenchido de laranja. Um por tela ou diálogo. É a ação que conclui a tarefa: Desbloquear, Salvar, Preencher.
- **Secundário** (cor da base, `shadow-raised-sm`): as outras ações.
- **Ghost:** recusar ou voltar ("Agora não", "Cancelar"). Mesmo relevo do secundário, com o texto em `color-muted`.
- **Destrutivo** (texto `color-danger`, na cor da base): excluir e revogar; sempre pede confirmação em diálogo.
- **Nome que não cabe:** quebra em outra linha, centralizado, e o botão cresce para baixo. Nunca termina em reticências nem diminui a letra. A palavra só parte se nem sozinha couber. A altura do tamanho é a mínima, com 6 em cima e embaixo do nome; a curva é a metade da altura de uma linha. Vale para a letra em 200%, na menor largura, nos seis idiomas. Com a letra normal, o botão de uma linha não muda.
- **Dois lado a lado:** quando não cabem, um fica embaixo do outro, cada um na largura toda, na mesma ordem.
- **Altura:** `control-lg` em formulários e na tela de entrada, `control-md` em janelas pequenas e em barras, `control-sm` dentro de linhas.
- **Botão de ícone:** sempre com `aria-label` e tooltip com o mesmo texto. Ícone em `color-muted`, `color-ink` no hover.
- Não use botão primário para copiar: copiar é a ação mais repetida, e fica como botão de ícone na própria linha.
