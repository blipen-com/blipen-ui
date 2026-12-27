Uma quantidade que enche um arco em volta de um botão, como um termostato: brilho, volume, temperatura.

É uma peça da Blipen UI, escrita em `src/arco.jsx`: `BlipenUI.ArcSlider`, com `value`, `defaultValue`, `onChange`, `min` (0), `max` (100), `step` (1), `label`, `icon`, `detail`, `unit`, `format`, `off`, `offText`, `size` (`md` 280px, `sm` 208px) e `disabled`. O resto (`name`, `id`, `ref`) vai para o `<input type="range">` que fica por baixo.

Você fornece o nome do que se ajusta, em uma ou duas palavras, e os limites.

- **Quatro jeitos de mudar:** arrastar a bolinha, ou de qualquer ponto, em volta do meio; tocar no sulco ou num risco, e ela vai até ali; rolar com o ponteiro em cima, para cima aumenta; as setas, Page Up, Page Down, Home e End.
- **Rolar não prende a página:** uma rolagem que começou fora da peça continua sendo da página, e no fim da escala a próxima volta a rolar a página.
- **Desligado** (`off`): o arco se recolhe, a bolinha some e `offText` ("Desligado", nos seis idiomas) entra no lugar do número. O valor fica guardado, e ao ligar o arco corre até ele. Quem liga e desliga é outra peça, como um `Switch`.
- **O número rola:** sobe quando aumenta e desce quando diminui.
- **Riscos:** 61, em 270 graus. Os que o valor já passou acendem, mais fortes perto da bolinha.
- `unit` fica menor, ao lado do número (`"%"`, `"min"`). Sinal que se lê junto, como o grau, vai em `format`: `(n) => n + "°"`.
- `detail` é uma linha curta sob o número. O leitor de tela a lê depois do valor.
- `onChange` é chamada a cada passo, também no meio do arrasto. Se guardar o valor custa caro, espere a pessoa parar.
- Várias quantidades com a mesma peça: ponha um `SegmentedControl` em cima e troque `label`, `icon` e `value`.
- Com movimento reduzido, tudo muda na hora.
- **Um por tela**, e nunca junto do `Dial`. Valor sem ideia de cheio ou vazio, como um ângulo ou uma opção: `ScrollSelect`. Número exato, que a pessoa já sabe: `NumberInput`. Só mostrar, sem ajustar: `Dial` com `value`.
