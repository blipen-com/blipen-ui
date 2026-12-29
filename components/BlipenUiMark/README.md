O logo da Blipen UI: o B da marca, da cor do fundo, visto só pela sombra, com a luz de cima, à esquerda.

É `BlipenUiMark`: `size`, a altura em px. O resto (`className`, `style`, `aria-hidden`) vai para o `svg`.

Você fornece só o tamanho.

```jsx
<span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 700 }}>
  <BlipenUiMark size={26} aria-hidden="true" /> Blipen UI
</span>
```

- **É o logo desta biblioteca,** e de mais nada. O símbolo do Blipen e dos produtos dele é o `BlipenMark`.
- **Duas cores:** a tinta é a do texto (`currentColor`, em `color-ink`), e o arco de baixo é `color-primary`. Não troque as duas de lugar nem pinte tudo de laranja.
- **Até 24px, o desenho é outro,** com a sombra mais larga, para não se desfazer. A peça escolhe sozinha. Mínimo de 16px.
- **Sem relevo por cima:** a sombra já é o desenho. Não ponha `shadow-*` nele.
- Com o nome: Inter 700 ao lado. Aí o nome já está escrito: passe `aria-hidden`.
- O uso da marca não faz parte da licença: ver `TRADEMARKS.md`.
