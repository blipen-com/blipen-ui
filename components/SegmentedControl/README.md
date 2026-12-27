Alternância entre duas a quatro visões ou modos que se excluem.

É o item real do affectUI (`segmented-control-clean`), com a fileira de filtros por cima (`src/filtros.jsx`): `SegmentedControl`, com `options`, `value`, `onChange`, `size`, `fullWidth` e `variant`. A variante padrão é `tray`.

Você fornece os rótulos (uma ou duas palavras) e o escolhido.

- Trilho afundado (`shadow-inset`); o escolhido é uma peça que sobe dentro dele (`shadow-knob`), texto em `color-ink`; os outros em `color-muted`.
- 40px de altura; 36px em barras e no popup; 44px no mobile.
- `variant="buttons"`: opções soltas, sem trilho. As livres sobem como botão; a escolhida afunda e fica laranja.
- **Quando as opções soltas não cabem na largura** (os filtros do celular), a fileira rola de lado, sempre com botões inteiros:
  - Os que cabem dividem a largura toda, sem sobra e sem corte. O vizinho de cada lado vira uma bolinha de 12px na ponta, e os outros somem atrás dela.
  - Ao arrastar, a fileira acompanha o dedo: a bolinha cresce até virar botão, e o que sai encolhe do outro lado. O nome aparece quando o botão passa de metade do tamanho. Ao soltar, ela segue um pouco e para na posição inteira mais próxima, em 0,62 segundo.
  - Se o escolhido ficou de fora, a bolinha dele é `color-primary`, afundada (`shadow-inset-primary`).
  - Tocar numa bolinha traz os próximos. Escolher um filtro da ponta mostra também o vizinho dele, quando os dois cabem. Com um nome longo, só o escolhido fica à vista.
  - As setas do teclado, Home e End escolhem e trazem o escolhido à vista. Todas as opções continuam no leitor de tela, também as que estão fora.
  - Com menos movimento ligado no aparelho, a fileira troca de posição sem deslizar.
- Rótulo que vem da pessoa, como o nome de um grupo, tem até 240px e termina em reticências, também na fileira que rola. Com a letra grande, até 340px. Se nem assim couber na fileira, o texto do botão encolhe até caber.
- Mais de quatro opções: use um Select. A exceção é a fileira de filtros do celular, que rola.
