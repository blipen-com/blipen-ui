# Sombras

[English](shadows.md) · **Português**

**Em uma frase:** O que se toca sobe, o que guarda um valor afunda, o que cobre a tela flutua.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="img/shadows-light.pt-BR.png">
  <img src="img/shadows-dark.pt-BR.png" alt="As oito sombras principais">
</picture>

- **A luz vem sempre de cima, à esquerda.** Cada sombra é um par: uma clara de um lado, uma escura do outro. Use os tokens; não monte um par próprio nem inverta a luz.
- **Sobe** o que se aperta ou se carrega: `shadow-raised-sm` em botões, seletores, marcas e em cada linha de lista que abre algo; `shadow-card` no botão principal, em cartões e na linha sob o ponteiro; `shadow-raised-lg` nos painéis soltos, no máximo dois por tela.
- **Afunda** o que recebe ou guarda um valor, e o que está ligado: `shadow-inset` em campos, nas linhas de um conteúdo e na linha aberta da lista; `shadow-inset-sm` no lugar aberto do menu, em conteúdo só de leitura (notas, anexos, números: `.ob-card--well`), na aba atual e em botão apertado.
- **Todo botão tem relevo**, do principal ao de ícone. O principal é igual aos outros, só um degrau mais alto (`shadow-card`); todos afundam com `shadow-inset-sm` ao apertar. A única peça clicável sem sombra própria é a opção não escolhida de um seletor, que já está dentro de um sulco.
- **Lista que se toca é feita de peças soltas.** Cada linha sobe sozinha, com 10px até a próxima, sem um cartão em volta. Linha plana parece texto; se ela abre algo, tem de subir. Só o menu lateral fica plano em repouso, porque já está dentro de um painel que sobe: a linha sob o ponteiro sobe e a atual afunda.
- **Flutua** só o que cobre a tela: `shadow-popover` ou `shadow-dialog`. No celular, a barra de abas também flutua, porque a lista passa por baixo dela; se subisse como as linhas, pareceria mais uma. A sombra cai em três camadas para baixo e para a direita, como a dos botões, e a borda tem espessura. Menu e dica não têm luz clara por fora, porque podem estar sobre o site dos outros; o diálogo tem, porque cobre só o nosso app.
- **Ponteiro por cima, a peça sobe um degrau** (de `shadow-raised-sm` para `shadow-card`); apertada, afunda. Sem contorno, mancha cinza ou cor de fundo. A passagem leva `duration-standard`.
- **Sombra é desfocada, sempre.** Nada de fio de 1px (`box-shadow` com espalhamento, ou `inset` sem desfoque) em canto colorido: em tela 1×, a curva vira degrau. A face do botão é chapada, sem brilho nem sombra por dentro em repouso; quem dá volume é a sombra de fora.
- **Ícone de linha é liso.** A letra, o ícone ou a pessoa no começo de uma linha não tem círculo, sulco nem elevação: o relevo é da linha inteira, que é o que se toca. Só a marca grande, sozinha no alto da tela, sobe.
- **Não empilhe relevo do mesmo tipo:** um cartão que sobe não leva outro cartão que sobe dentro. Dentro do que sobe vêm sulcos, e dentro do sulco, um botão.
- **Relevo não basta sozinho.** Campo em uso afunda um pouco mais e tem o cursor e o ícone em laranja, caixa vazia é um sulco mais escuro que a base e marcada ganha o sinal em laranja, erro abre uma gaveta com ícone e texto. Quem não vê a sombra ainda precisa achar o controle.
- Sem gradiente de fundo, sem textura e sem efeito de vidro.

<!-- table:shadow -->
| Token | Para que serve |
| --- | --- |
| `shadow-raised-lg` | Painel solto sobre a base: menu lateral, conteúdo aberto. No máximo dois por tela. |
| `shadow-card` | O botão principal, cartões, a linha da lista sob o ponteiro, a marca grande no alto da tela. |
| `shadow-raised-sm` | O que se aperta: botões, seletores, marcas, etiquetas. |
| `shadow-inset-primary` | O laranja afundado: o trilho da chave ligada. Só nele. |
| `shadow-inset` | O que se preenche ou guarda um valor: campos, linhas de conteúdo, trilho do seletor. |
| `shadow-inset-sm` | O que está apertado ou ligado: lugar no menu, favorito, aba atual; trilho da chave. |
| `shadow-inset-focus` | O campo em uso: o mesmo sulco, no mesmo tom, um pouco mais fundo. Quem marca o uso é o cursor e o ícone em laranja. |
| `shadow-inset-danger` | Caixa de seleção com erro: o sulco com a sombra no tom do perigo, dentro da gaveta do aviso. |
| `shadow-lid` | A tampa da gaveta de erro: a caixa do campo solta sobre o aviso. Só nela. |
| `shadow-knob` | A bolinha que desliza dentro de um sulco: chave, controle deslizante, opção do seletor. |
| `shadow-dial` | O sulco largo do mostrador. Passa por cima do traço laranja. Só nele. |
| `shadow-dial-knob` | O botão que sobe no meio do mostrador. Só nele. |
| `shadow-popover` | O que flutua sem parar a tela: menus, listas, dicas, barra de abas do celular. Três camadas na direção da luz e uma borda com espessura. Sem luz por fora, porque pode estar sobre um site. |
| `shadow-dialog` | O que está mais alto: diálogos, folhas do celular, avisos e janelas. As mesmas camadas, mais longe. |
<!-- /table -->

Os valores, que mudam com o tema, estão em [`tokens/tokens.json`](../tokens/tokens.json).

---

[Blipen UI](../docs/README.pt-BR.md) · Antes: [Raio dos cantos](radius.pt-BR.md) · Depois: [Tamanhos](sizes.pt-BR.md)
