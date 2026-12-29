# Cores

[English](colors.md) · **Português**

**Em uma frase:** A base é uma cor só. O laranja marca um detalhe, nunca preenche um botão.

- Texto principal em `color-ink`; secundário e ícones em repouso em `color-muted`; placeholder em `color-placeholder`.
- **A base é uma cor só.** `color-page`, `color-sidebar` e `color-surface` têm o mesmo valor. Não crie um cinza intermediário para separar uma área: use sombra.
- O que flutua por cima da tela (diálogo, menu, folha, dica, barra de abas do celular) usa `color-overlay`, um degrau mais claro que a base. Menu, lista e dica usam `shadow-popover` e abrem a 10px de quem os chamou; diálogo e folha têm sombra mais alta e também escurecem e desfocam a tela atrás (`color-backdrop`). O diálogo tem o relevo de um cartão, só que mais alto, e a etapa de um fluxo (`StepDialog`) é a mesma peça, no meio da janela ou, no celular, perto da base: luz em cima à esquerda, sombra embaixo à direita e borda com espessura. No claro, o diálogo e a folha são da cor da base (`color-page`) e quem escurece é o fundo; quase brancos, a luz dos botões e dos campos sumiria.
- Dentro do que flutua, `color-page` passa a valer `color-overlay` (já vem em `blipen-ui.css`). Pinte as peças sempre com `color-page`: se o tom da peça não for o de onde ela está, o brilho vira um contorno branco.
- Hover de item de menu suspenso em `color-subtle`; linha de lista não muda de cor, sobe mais. Divisória entre linhas de um cartão em `color-border`. Nada ganha borda.
- Ação principal: botão da cor da base, com o rótulo em `color-accent` e o ícone em `color-primary` (`#ff5a30`). Uma por tela. Não preencha botão de laranja: ele deixa de ser do mesmo material e sai do relevo.
- **O laranja puro nunca é texto.** No claro ele dá 2,5:1 sobre a base. Texto e ícone laranja são `color-accent`, mais fundo no claro.
- Como forma, o laranja aparece em: ícone do botão principal, chave ligada, barra e anel de progresso, a linha e o ponto do controle deslizante, os pontos e a barra de um compromisso no calendário, a gota e os riscos da voz enquanto ela está viva (`VoiceDial`, e as barras da `VoiceBar`), o fio que leva um valor até quem recebe (`SendFlight`) o símbolo do Blipen e o arco do logo da Blipen UI. Como o contraste da forma também é baixo no claro, ela nunca é a única pista: há sempre uma palavra, um número ou uma mudança de posição.
- O que está escolhido (item aberto, lugar no menu, aba ativa) muda de relevo e leva ícone e contagem a `color-accent`; na barra de abas do celular, o nome também. Não ganha fundo colorido.
- Links e endereços de site em `color-link`.
- **Estado**, sempre com fundo suave e texto da mesma cor: `color-success` sobre `color-success-soft` (bom, copiado), `color-info` (sincronizando), `color-warning` (atenção, perto do fim), `color-danger` (erro, excluir). O perigo é carmim, para não se confundir com o laranja: um botão de excluir é da cor da base com texto em `color-danger`.
- A paleta (`color-blue`, `color-green`, `color-amber`…) serve a pontos, barras e gráficos. Nunca texto corrido nem marca de linha.
- **Gráfico com mais de uma cor** só quando cada cor é uma coisa diferente: as partes de um total (`ShareChart`), na ordem roxo, âmbar, verde-água e vermelho, e o que entrou e o que saiu (`FlowChart`), em verde-água e vermelho. No resto, várias barras juntas têm uma laranja só.
- **Cor de objeto** fica fora dos tokens: o plástico de um cartão (`WalletCard`), a cor que a pessoa escolhe (`ColorPicker`) e a placa de um código QR (`QrCode`) são iguais nos dois temas.
- Ícones de sites e marcas de terceiros aparecem nas cores deles, como logos.
- Não use cor fixa (`#fff`, `white`, `black`): só tokens, para os dois temas funcionarem.

**Temas.** Escuro é o padrão; claro tem todos os valores. A troca à mão é o `ThemeSwitch`. Todo texto passa de 4,5:1 sobre a base nos dois temas.

Cada amostra mostra o escuro à esquerda e o claro à direita.

<!-- table:color -->
|  | Token | Escuro | Claro | Para que serve |
| --- | --- | --- | --- | --- |
| <img src="img/colors/color-ink.svg" width="48" height="24" alt=""> | `color-ink` | `#ecebe8` | `#24262b` | Texto principal e títulos, sobre `color-page` e `color-overlay` (14:1 no escuro, 12:1 no claro). |
| <img src="img/colors/color-muted.svg" width="48" height="24" alt=""> | `color-muted` | `#a3a29f` | `#5c5a56` | Texto secundário e ícones em repouso (6,6:1 no escuro, 5,5:1 no claro). |
| <img src="img/colors/color-placeholder.svg" width="48" height="24" alt=""> | `color-placeholder` | `#8e8e8d` | `#65625d` | Placeholder de campo (5,1:1 no escuro, 4,9:1 no claro). Nunca informação. |
| <img src="img/colors/color-page.svg" width="48" height="24" alt=""> | `color-page` | `#1b1d21` | `#e8e6e2` | A base: o fundo de tudo e também a cor do que está em relevo sobre ela. |
| <img src="img/colors/color-sidebar.svg" width="48" height="24" alt=""> | `color-sidebar` | `#1b1d21` | `#e8e6e2` | Menu lateral, barra de título e barra de abas. Igual à base: quem separa é a sombra, não o tom. |
| <img src="img/colors/color-surface.svg" width="48" height="24" alt=""> | `color-surface` | `#1b1d21` | `#e8e6e2` | Cartões, campos e botões. Igual à base: sobe com `shadow-card` ou afunda com `shadow-inset`. |
| <img src="img/colors/color-subtle.svg" width="48" height="24" alt=""> | `color-subtle` | `rgba(255, 255, 255, 0.04)` | `rgba(120, 112, 100, 0.09)` | Hover de item de menu suspenso. Só hover; nada fica em repouso com este fundo. |
| <img src="img/colors/color-overlay.svg" width="48" height="24" alt=""> | `color-overlay` | `#25282e` | `#f3f1ed` | O que flutua por cima da tela: diálogos, menus, folhas do mobile. Um degrau mais claro que `color-page`, com `shadow-popover` ou `shadow-dialog`. No claro, diálogo e folha ficam em `color-page`. Dentro dele `color-page` passa a valer `color-overlay`, para as peças terem o tom de onde estão. |
| <img src="img/colors/color-border.svg" width="48" height="24" alt=""> | `color-border` | `rgba(255, 255, 255, 0.07)` | `rgba(120, 112, 100, 0.18)` | Divisória entre linhas de um mesmo cartão. Não contorna nada. |
| <img src="img/colors/color-border-strong.svg" width="48" height="24" alt=""> | `color-border-strong` | `rgba(255, 255, 255, 0.17)` | `rgba(120, 112, 100, 0.34)` | Partes apagadas de um medidor: resto de uma barra ou de um anel. |
| <img src="img/colors/color-relief-light.svg" width="48" height="24" alt=""> | `color-relief-light` | `rgba(255, 255, 255, 0.055)` | `rgba(255, 255, 255, 0.92)` | A luz do relevo, sozinha: o mesmo valor que as sombras usam. Só para desenho que não é caixa. Em caixa, use as sombras. |
| <img src="img/colors/color-relief-shade.svg" width="48" height="24" alt=""> | `color-relief-shade` | `rgba(0, 0, 0, 0.5)` | `rgba(150, 142, 130, 0.42)` | A sombra do relevo, sozinha, par de `color-relief-light`. Só para desenho que não é caixa. |
| <img src="img/colors/color-primary.svg" width="48" height="24" alt=""> | `color-primary` | `#ff5a30` | `#ff5a30` | O laranja da marca em peças pequenas: chave ligada, o preenchimento das barras e anéis, o ícone do botão principal e o símbolo. Nunca fundo de botão, e nunca texto: no claro dá 2,5:1. |
| <img src="img/colors/color-on-primary.svg" width="48" height="24" alt=""> | `color-on-primary` | `#1b1d21` | `#1b1d21` | Texto e ícone sobre `color-primary` (5,4:1). É escuro nos dois temas; branco daria 3,1:1. |
| <img src="img/colors/color-accent.svg" width="48" height="24" alt=""> | `color-accent` | `#ff7d57` | `#ad3410` | O laranja como texto e ícone: rótulo do botão principal, o que está escolhido, lugar no menu, link. Mais fundo no claro para passar de 4,5:1. |
| <img src="img/colors/color-accent-soft.svg" width="48" height="24" alt=""> | `color-accent-soft` | `rgba(255, 90, 48, 0.16)` | `rgba(255, 90, 48, 0.11)` | Seleção de texto e fundo de selo informativo. O que está escolhido não usa este fundo: afunda ou sobe. |
| <img src="img/colors/color-link.svg" width="48" height="24" alt=""> | `color-link` | igual a `color-accent` | igual a `color-accent` | Links e endereços de site. |
| <img src="img/colors/color-focus.svg" width="48" height="24" alt=""> | `color-focus` | `#a3a29f` | `#5c5a56` | Anel de 2px para quem navega com o teclado, em botões e linhas. Neutro, nunca laranja. Campo de texto não usa anel: afunda com `shadow-inset-focus`. |
| <img src="img/colors/color-backdrop.svg" width="48" height="24" alt=""> | `color-backdrop` | `rgba(8, 9, 12, 0.64)` | `rgba(182, 177, 169, 0.66)` | Fundo atrás de diálogo, de folha do mobile e do menu flutuante em tela estreita. |
| <img src="img/colors/color-danger.svg" width="48" height="24" alt=""> | `color-danger` | `#ff86a3` | `#a80f3d` | Erro, falha, ação destrutiva. Puxa para o carmim para não se confundir com o laranja do botão principal. Sempre com a palavra. |
| <img src="img/colors/color-danger-soft.svg" width="48" height="24" alt=""> | `color-danger-soft` | `rgba(255, 96, 136, 0.13)` | `rgba(168, 15, 61, 0.09)` | Fundo de selo e aviso de erro; texto em `color-danger`. |
| <img src="img/colors/color-warning.svg" width="48" height="24" alt=""> | `color-warning` | `#f2ac5a` | `#7d4600` | Atenção, prazo perto do fim, símbolos num código à mostra. |
| <img src="img/colors/color-warning-soft.svg" width="48" height="24" alt=""> | `color-warning-soft` | `rgba(242, 161, 92, 0.12)` | `rgba(190, 112, 10, 0.12)` | Fundo de selo e aviso de atenção; texto em `color-warning`. |
| <img src="img/colors/color-success.svg" width="48" height="24" alt=""> | `color-success` | `#7fcfa0` | `#1c6340` | Bom, copiado, sincronizado. |
| <img src="img/colors/color-success-soft.svg" width="48" height="24" alt=""> | `color-success-soft` | `rgba(125, 207, 159, 0.12)` | `rgba(28, 99, 64, 0.1)` | Fundo de selo de sucesso; texto em `color-success`. |
| <img src="img/colors/color-info.svg" width="48" height="24" alt=""> | `color-info` | igual a `color-accent` | igual a `color-accent` | Sincronizando e dígitos num código à mostra. |
| <img src="img/colors/color-info-soft.svg" width="48" height="24" alt=""> | `color-info-soft` | igual a `color-accent-soft` | igual a `color-accent-soft` | Fundo de selo informativo; texto em `color-info`. |
| <img src="img/colors/color-blue.svg" width="48" height="24" alt=""> | `color-blue` | `#4fb0fe` | `#0190fe` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-green.svg" width="48" height="24" alt=""> | `color-green` | `#7dcf9f` | `#5fc88a` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-amber.svg" width="48" height="24" alt=""> | `color-amber` | `#e6c24d` | `#e8b000` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-orange.svg" width="48" height="24" alt=""> | `color-orange` | `#f2a15c` | `#f28a2e` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-red.svg" width="48" height="24" alt=""> | `color-red` | `#ff6b5f` | `#f04438` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-pink.svg" width="48" height="24" alt=""> | `color-pink` | `#f06db5` | `#ee3e9e` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-purple.svg" width="48" height="24" alt=""> | `color-purple` | `#b98af0` | `#a651f0` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-teal.svg" width="48" height="24" alt=""> | `color-teal` | `#4fc3b4` | `#13b3a0` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
| <img src="img/colors/color-cyan.svg" width="48" height="24" alt=""> | `color-cyan` | `#5cc6ee` | `#14b3f0` | Paleta: pontos, barras e gráficos. Nunca texto corrido nem marca de linha. |
<!-- /table -->

---

[Blipen UI](../docs/README.pt-BR.md) · Depois: [Tipografia](typography.pt-BR.md)
