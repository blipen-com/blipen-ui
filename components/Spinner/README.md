Algo em andamento, sem tempo previsto.

É do próprio sistema, com o mesmo traço do `Dial`: `Spinner`: `size` (18 por padrão), `label`.

Você fornece o `label`, se não houver texto ao lado.

- O arco laranja corre num sulco redondo, igual ao das barras de progresso.
- Botão ocupado: `loading` no `Button`, com `icon`. O giro entra no lugar do ícone e o botão não aceita toque.
- **Procurando os outros dispositivos:** o giro de 18px e a frase, no lugar da lista, no celular, na web e no computador (`.ob-buscando`). Letra de 14px em `--color-muted`, sem título acima. No celular, 10px entre o giro e a frase e 4px de recuo; na web e no computador, dentro do cartão, o giro fica no lugar do ícone (32px) e a frase alinha com os nomes.
- Com frase ao lado, o giro não leva `label`: a área é `role="status"`, e o leitor de tela lê a frase uma vez só.
- Espera curta, até 150ms: não mostre nada.
- Outras listas carregando: use `Skeleton`.
