Uma tarefa curta sobre a tela: criar um projeto, convidar, adicionar conta.

É o item real do affectUI (`dialog-clean`), no Relevo: `Dialog`: `open`, `onOpenChange`, `title`, `description`, `footer`, `size`, `contained`.

Você fornece o título, o conteúdo e os botões.

- Tem o relevo de um cartão, só que mais alto. No claro é da cor da base; no escuro, um degrau acima. Canto de 32px e uma margem só, de 28px, dos quatro lados. Título, botão de fechar, campos e botões param na mesma linha.
- Botões no fim, à direita, de 40px e com 12px entre eles: "Cancelar" (`secondary`) e depois a ação principal. Use `footer`; se o conteúdo da janela muda no meio da tarefa, use `.ob-dlg-acoes` no corpo.
- Confirmação que não tem volta: use `AlertDialog`.
- No celular, a mesma tarefa sobe como folha.
