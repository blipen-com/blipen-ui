Uma aba da barra de baixo do app no celular.

É `TabItem`: `icon`, `label`, `current`, `badge`, `onClick`.

Você fornece o ícone (o nome de um da biblioteca ou o seu desenho), o nome e, se houver, a contagem.

- Quatro ou cinco abas, sempre com nome.
- A barra (`.ob-tabbar`) flutua sobre a lista: `color-overlay` e `shadow-popover`, como os menus. Não use `shadow-card`: com o mesmo relevo das linhas, ela parece mais uma linha.
- A aberta afunda inteira: o sulco envolve o ícone e o nome, e os dois ficam em laranja. Com a barra recolhida, só o ícone laranja marca a aberta.
- As abas têm a mesma largura. Em tela estreita, a de nome comprido cresce o que precisa, para nenhum nome ser cortado.
- Cinco abas cabem a partir de 320px de tela: a folga dos lados de cada aba é de 2px, e a área de toque fica com pelo menos 52px. Confira os nomes nos seis idiomas nessa largura.
- **Letra grande:** o nome não cresce. Segurar a aba mostra o ícone e o nome em tamanho grande. Quem cuida disso é `src/aba.js`.
- No computador, use `NavItem`.
- Ao trocar de aba, o sulco desliza até a nova e a página vai junto, de lado: a nova entra pelo lado da aba tocada e a anterior sai pelo outro. A barra fica parada. Tocar em outra aba no meio do caminho continua de onde a página está.
- **Para a página deslizar,** ponha a barra e a página dentro da mesma `.ob-app` e dê à página uma `key` por aba, para ela ser outra a cada troca:

```jsx
<div className="ob-app">
  <Fragment key={aba}>
    <header className="ob-appbar ob-appbar--large">…</header>
    <div className="ob-app__body">…</div>
  </Fragment>
  <nav className="ob-tabbar" aria-label="Abas">…</nav>
</div>
```

- Não há nada para ligar: quem cuida disso é `src/pagina.js`, e a página que sai é uma cópia sem uso, escondida do leitor de tela. Vale também para a `DockBar`. Com `prefers-reduced-motion`, a troca é na hora.
- **Abrir uma página por cima da aba** a traz da direita, e voltar a leva de volta. A anterior recua um pouco e escurece embaixo da nova. Diga a altura em `data-nivel`, na `.ob-app`: 0 é a página da aba, e cada uma aberta por cima soma 1. O número muda junto com a página, que também precisa de uma `key` própria:

```jsx
<div className="ob-app" data-nivel={aberta ? 1 : 0}>
  {aberta
    ? <Fragment key={aberta.id}><header className="ob-appbar"><IconButton icon="back" label="Voltar" onClick={volta} />…</header>…</Fragment>
    : <Fragment key={aba}>…</Fragment>}
  {!aberta && <nav className="ob-tabbar" aria-label="Abas">…</nav>}
</div>
```

  - Voltar no meio do caminho continua de onde a página está. Sem `data-nivel`, a página nova só sobe um pouco, como antes.
  - A barra que sai com a página é coberta junto com ela. A que fica nas duas não anda.
  - Se o gesto de voltar do navegador já moveu a página, ela não anda de novo.
  - A posição da rolagem e o foco, ao abrir e ao voltar, são de quem usa: a página é montada de novo.
- Com um botão de criar ao lado: `DockBar`.
