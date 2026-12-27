A troca entre claro e escuro, com o sol e a lua na bolinha que desliza.

É `ThemeSwitch`: `theme` (`light` ou `dark`), `label` e `onChange`, que recebe o tema novo.

Você fornece o tema em uso e o nome para leitor de tela ("Tema escuro").

- Fica no alto da tela de entrada. Dentro do app, a escolha com "Como o sistema" é um Select em Ajustes.
- 64 × 34px, `role="switch"`. A bolinha é da cor da base, com o ícone em `color-accent`.
- **A troca:** o tema novo cresce em círculo a partir da chave, até cobrir a tela, em `duration-theme` com `ease-theme`. Vale em toda superfície.
- **Outro controle que troca o tema,** como o Select de Aparência, usa o mesmo movimento, a partir dele: `trocaTema(muda, elemento)`.
