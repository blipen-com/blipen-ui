# Duração e curvas

[English](motion.md) · **Português**

**Em uma frase:** Apertar é afundar. O que entra animado também sai animado.

- Curva `ease-out`; `ease-spring` só para o pop do sinal de copiado.
- `duration-instant` em hover e pressão, `duration-quick` em fades, `duration-standard` em menus, `duration-calm` na troca de conteúdo, `duration-slow` na entrada de listas.
- O que entra também sai: menu, popover, dica e etiqueta somem aos poucos, na direção de quem os abriu. A folha e a etapa solta do celular sobem da borda e descem por ela.
- O que troca no lugar não pisca: o ícone novo cresce, a tela nova sobe 12px enquanto aparece.
- **A escolha desliza.** No menu, na árvore, na barra do celular e nos seletores, o sulco é uma peça só que vai da opção antiga à nova. Em peças soltas, como as linhas da lista, a antiga sobe enquanto a nova afunda.
- **Trocar de aba leva a página de lado.** No celular, a página nova entra pelo lado da aba tocada e a anterior sai pelo outro, no mesmo tempo e na mesma curva do sulco da barra, que fica parada no lugar.
- **Abrir uma página a traz da direita; voltar a leva de volta.** No celular, a nova cobre a anterior, que recua 30% da largura e escurece. Voltar faz o contrário: a de cima sai pela direita e descobre a de baixo. `duration-slow` e `ease-out`. A barra de abas que só existe na página de baixo é coberta junto com ela.
- **Trocar o tema é um círculo que cresce de onde a pessoa tocou,** com o tema novo, até cobrir a tela: `duration-theme` e `ease-theme`. É igual no site, no app web, no computador e no celular. Se quem troca é o sistema, os dois temas se fundem.
- Nada se mexe sem parar, fora o que ainda está acontecendo (carregando, ouvindo) e a água de um site (`WaterSurface`): devagar, só luz e sombra, parada quando ninguém vê e com `prefers-reduced-motion`.
- Um movimento chamativo por componente. Com `prefers-reduced-motion`, só a mudança de estado.
- **Apertar é afundar:** o botão troca a sombra de fora pela de dentro. O mostrador gira enquanto lê e fecha o círculo ao terminar.
- **No celular, afundar também se sente na mão.** O botão é uma tecla: uma batida ao descer e outra, mais leve, ao subir. O que fica selecionado depois do toque bate uma vez só; linhas e abas, uma vez, de leve. Certo e erro usam as batidas do aparelho. Rolar a tela não bate, menos na lista que tem uma régua (`ScrollRuler`): lá é uma batida pequena a cada risco, com o dedo e no embalo, e nunca quando a lista anda sozinha. A pessoa pode desligar, e nada é dito só pela batida. Na web não há: o navegador do iPhone não deixa um botão vibrar sem mudar o que o leitor de tela diz dele.

<!-- table:duration -->
| Token | Tempo | Para que serve |
| --- | --- | --- |
| `duration-instant` | 120ms | Hover e pressão. |
| `duration-quick` | 160ms | Fades, tooltips, borda de campo. |
| `duration-standard` | 220ms | Menus abrindo, menu lateral recolhendo. |
| `duration-calm` | 320ms | Troca de conteúdo no painel, entrada de etapa. |
| `duration-slow` | 420ms | Entrada de listas. |
| `duration-theme` | 720ms | Troca de tema: o círculo que cresce da chave até cobrir a tela. Só nela. |
<!-- /table -->

<!-- table:ease -->
| Token | Curva | Para que serve |
| --- | --- | --- |
| `ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Curva padrão de entrada e deslize. |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Só para um pop: o sinal de copiado. |
| `ease-theme` | `cubic-bezier(0.5, 0, 0.2, 1)` | Troca de tema: sai devagar da chave e chega devagar às bordas. Só nela. |
<!-- /table -->

---

[Blipen UI](../docs/README.pt-BR.md) · Antes: [Tamanhos](sizes.pt-BR.md) · Depois: [Ícones](icons.pt-BR.md)
