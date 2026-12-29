Uma frase grande que acende, palavra por palavra, enquanto a página rola.

É uma peça da Blipen UI, escrita em `src/acende.jsx`: `BlipenUI.LitText`, com o texto dentro, `as` (a etiqueta: `p`, `h2`, `blockquote`…) e `progress`. O resto (`id`, `className`, `style`) vai para o elemento.

Você fornece o texto, sem outras etiquetas dentro.

```jsx
<LitText>O botão sobe, porque se aperta. O campo afunda, porque guarda um valor.</LitText>
```

- **Quando acende:** a primeira palavra, quando a frase entra na parte de baixo da janela; a última, quando o alto dela passa do meio. No fim da página, onde não há mais o que rolar, ela acende antes. Voltar a rolar apaga.
- **A área que rola** pode ser a página ou uma caixa com rolagem própria: a peça acha sozinha.
- **`progress`** (de 0 a 1) troca a rolagem por um valor seu.
- **Apagada ainda se lê:** a palavra apagada fica em `color-placeholder`, que passa de 4,5:1 nos dois temas. Ninguém perde texto por não rolar.
- **Uma frase por página,** de duas a cinco linhas. Texto comprido fica no corpo normal, em `text-site-body`.
- **O tamanho** acompanha a janela, de 28 a 46px. Para outro, use `style`.
- **Movimento reduzido:** a frase já vem toda acesa.
- **Leitor de tela:** ouve a frase inteira, uma vez, como texto comum.
