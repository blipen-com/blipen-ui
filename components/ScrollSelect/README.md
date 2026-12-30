Um valor que se escolhe girando: um botão serrilhado, riscos em volta e o número no meio.

É uma peça da Blipen UI, escrita em `src/roda.jsx`: `BlipenUI.ScrollSelect`, com `value`, `defaultValue`, `onChange`, `min` (0), `max` (100), `step` (1), `label`, `format`, `size` (`md` 280px, `sm` 208px) e `disabled`. O resto (`name`, `id`, `ref`) vai para o `<input type="range">` que fica por baixo.

Você fornece o nome do que se ajusta, em uma ou duas palavras, e os limites.

- **Três jeitos de mudar:** arrastar o botão, de qualquer ponto dele, sem salto; rolar com o ponteiro em cima do botão, para cima aumenta; as setas, Page Up, Page Down, Home e End.
- **Só o botão recebe o gesto.** Os riscos em volta mostram o valor: tocar, arrastar ou rolar neles não muda nada, e o gesto é da página. Um arrasto que começou no botão continua valendo se o dedo sair dele.
- **Rolar não prende a página:** uma rolagem que começou fora do botão continua sendo da página, e no fim da escala a próxima volta a rolar a página.
- **Riscos:** 51, em 270 graus. À frente da marca são sulcos; atrás dela, sobem. O da marca é `color-primary`.
- **Rastro:** ao girar, os riscos por onde a marca passou ficam laranja e apagam em cerca de 0,2 segundo. Parado, só um fica aceso.
- **Mudou por fora** (outra propriedade, voltar ao começo): a marca e o número correm até o valor novo.
- **A luz não gira:** só a borda serrilhada e a marca andam. A sombra de cada risco é calculada para a luz continuar em cima, à esquerda.
- `format` escreve o valor no meio, nas pontas e para o leitor de tela: `"50%"`, ou uma palavra por passo, como "Baixa", "Média" e "Alta". Texto comprido diminui de tamanho.
- `onChange` é chamada a cada passo, também no meio do giro. Se guardar o valor custa caro, espere a pessoa parar.
- Várias propriedades com a mesma peça: ponha um `SegmentedControl` com `variant="buttons"` embaixo e troque `label` e `value`.
- Com movimento reduzido, a marca e o número mudam na hora, sem rastro.
- **Um por tela**, e nunca junto do `Dial`. Número exato, que a pessoa já sabe: `NumberInput`. Lista de nomes: `Select`.
