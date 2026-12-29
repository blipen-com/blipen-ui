Um nome grande que sobe da própria base, para fechar a página de um site.

É uma peça da Blipen UI, escrita em `src/letras.jsx`: `BlipenUI.ReliefText`, com o texto dentro e `maxSize`. O resto (`id`, `className`, `style`) vai para o elemento de fora.

Você fornece o nome, em uma linha: uma ou duas palavras.

```jsx
<footer>
  <a href="/">Blipen UI</a>
  <ReliefText>blipen ui</ReliefText>
</footer>
```

- **O tamanho se acerta sozinho:** o nome ocupa a largura de onde está, até `maxSize` (292px de letra). A linha nunca quebra nem passa da caixa.
- **É só enfeite.** A letra tem a cor da base, e só a luz a separa do fundo: quem não vê a sombra não lê. Por isso o leitor de tela pula a peça, e o nome precisa estar escrito também em texto comum na página.
- **Não use em título, preço ou botão.** Para isso há os estilos de texto.
- **Uma por página,** no fim.
- **A luz** é a de sempre, de cima e da esquerda, e a sombra cresce com a letra.
- **Dentro do que flutua,** a letra toma a cor de onde está.
