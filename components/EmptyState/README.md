Estado vazio: o que falta, em uma frase, e a ação para começar.

É o item real do affectUI (`empty-state-clean`): `EmptyState`, com `title`, `text`, `action`, `icon` (um elemento ou o nome de um ícone), `bare` e `tall`.

Você fornece o título, uma linha de apoio e, quase sempre, um botão.

- Título diz o que está vazio: "Nenhum login salvo para este site", "Nada pede atenção".
- A ação é um `Button` secundário pequeno.
- Com `tall`, ocupa a altura da lista e fica centrado; com `bare`, sem a moldura.
- **Lista que não chegou:** serve também para o lugar de uma lista que não deu para buscar, quando o resto da tela continua valendo. Leva o ícone `alert`, o motivo no título ("Sem conexão"), o que acontece depois na linha de apoio e "Tentar de novo" na ação. Nunca diz que está vazio. Fica em `role="status"`. É o caso de Dispositivos.
