A abertura de um site: a base ondula, como água vista de lado, atrás do que está escrito. O ponteiro deixa um rastro, e o toque faz uma onda.

É uma peça da Blipen UI, escrita em `src/agua.jsx`: `BlipenUI.WaterSurface`. Ela envolve o conteúdo, com `center` (de onde as ondas saem), `size`, `strength`, `fade`, `interactive` e `paused`. O resto (`id`, `className`, `style`) vai para o elemento de fora.

Você fornece o conteúdo e a altura. A água ocupa a caixa inteira, até a borda.

```jsx
<WaterSurface center={(largura) => (largura < 860 ? [0.6, 0.78] : [0.69, 0.56])} strength={0.075} fade={110} style={{ minHeight: "88vh" }}>
  <h1 className="text-site-display">Toda peça sai da mesma superfície.</h1>
</WaterSurface>
```

- **Uma cor só:** as ondas são luz e sombra na base, com `color-relief-light` e `color-relief-shade`. Não há laranja nem outra cor, e não há como passar uma.
- **`center`** vai de 0 a 1, da esquerda e do alto. Pode ser uma função da largura e da altura da caixa, em px: no celular, leve o centro para longe do texto.
- **O texto fica fora do centro.** Perto dele a sombra é mais escura. Ponha o centro no lado vazio.
- **`fade`** é a faixa, em px, em que a água some antes da borda. Sem ela, a onda termina em um corte.
- **Só em site, e uma por vista.** Em tela de trabalho o movimento atrapalha. Pode haver outra no fim da página, mais fraca.
- **Botões e links funcionam por cima:** a água não recebe toque. A caixa inteira escuta o ponteiro; `interactive={false}` desliga.
- **Para quando ninguém vê:** fora da tela ou com a aba escondida, não gasta nada. `paused` para as ondas onde estão. O movimento não termina sozinho: se a página inteira precisa de um botão de pausa, ligue-o a `paused`.
- **Movimento reduzido:** a água fica parada, sempre com o mesmo desenho, e não responde ao ponteiro.
- **Sem WebGL,** a base fica lisa, e o conteúdo continua igual. Nada do que importa pode estar só na água.
- **Tema:** a cor acompanha a troca sozinha.
- **Leitor de tela:** não ouve nada desta peça.
