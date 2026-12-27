O teclado numérico na tela, para digitar um PIN ou um código.

É uma peça da Blipen UI, em `src/teclado.jsx`: `BlipenUI.Keypad`, com `value`, `defaultValue`, `onChange`, `length`, `onComplete`, `letters` (ligado), `action` e `disabled`.

Você fornece onde os dígitos aparecem e o que acontece quando o último entra (`onComplete`).

- **O valor é texto:** `"0482"` continua com o zero da frente. O teclado não mostra o que foi digitado.
- **Com o `OtpInput`:** dê às duas peças o mesmo `value`, `onChange` e `onComplete`. Só chama `onComplete` a peça que recebeu o último dígito. Passe `disabled` enquanto o código é conferido.
- **O teclado não pode sair do lugar:** guarde embaixo do `OtpInput` o espaço da mensagem de erro. Se ela empurrar as teclas, o próximo toque cai na tecla errada.
- **O dígito entra quando o dedo encosta**, para acompanhar quem digita com os dois polegares. Um toque rápido também afunda a tecla.
- **Apagar:** um toque tira o último dígito; segurar continua apagando.
- **`action`** é a tecla à esquerda do zero, com `icon`, `label` e `onClick`: a digital, o rosto. Age quando o dedo sai, porque só então o navegador deixa abrir a biometria. Sem ela, o lugar fica vazio.
- **`letters={false}`** tira as letras do telefone. Deixe-as quando o PIN pode ser lembrado como palavra.
- **Teclado do computador:** com o foco no teclado da tela, os números e o Backspace digitam, e as setas andam entre as teclas. Se a pessoa está com o cursor em um campo, ele continua lá.
- **Leitor de tela:** cada tecla diz o número, e depois de cada toque ouve-se quantos dígitos já entraram, nunca quais.
- **Medidas:** ocupa a largura de onde está, até 300px. A tecla tem 52px de altura, e 60px dentro de `.ob-touch`.
- **Código que chega por SMS, na web do celular:** use só o `OtpInput`. O teclado do aparelho oferece o código sozinho, e este não consegue.
- Um por tela. Para um número que a pessoa ajusta, `NumberInput` ou `ScrollSelect`.
