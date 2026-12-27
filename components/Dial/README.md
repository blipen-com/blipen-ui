O mostrador: um sulco redondo com um botão no meio e um traço laranja que corre em volta. É a peça que assina o visual do sistema.

É `Dial`, em dois papéis. Sem `value` é o botão da digital: `state` (`idle`, `reading`, `done`), `icon`, `label` e `onClick`. Com `value` é um medidor: `value`, `max` (100) e `caption`.

Você fornece o estado da leitura, ou o valor e a legenda.

- **O sulco:** largo e macio, de 184px, com `shadow-dial`; no meio sobe o botão de 120px, com `shadow-dial-knob`.
- **O traço:** uma linha `color-primary` de 4,6px dentro do sulco. Enquanto anda, tem degradê: forte no alto à direita e embaixo à esquerda, pela metade nos outros dois cantos. Quando o círculo fecha, ou a nota do medidor assenta, o degradê some e o traço fica liso.
- **Digital:** parado, um arco de 0,18 volta anda devagar, uma volta a cada 10 segundos. Lendo, o arco cresce e gira a 0,6 segundo por volta. Pronto, a ponta dispara, o círculo fecha em 0,7 segundo no alto, o botão cresce um pouco e o ícone vira um certo.
- **O ícone é o da biometria do aparelho:** digital, `icon="fingerprint"` (o padrão), para Touch ID e a impressão digital do Android; rosto, `icon="face"`, para Face ID. Os dois têm 44px e o mesmo comportamento, e o ícone combina sempre com o `label`.
- **Sem biometria:** `icon="lock"`. O cadeado entra no lugar da biometria, no mesmo tamanho (44px), e o arco parado continua andando. Tocar leva ao campo da senha; a senha certa fecha o círculo do mesmo jeito.
- **Medidor:** o traço começa no alto e corre até o valor. O número vai em `text-display`; a cor não muda com a nota, quem diz se é boa é a palavra ao lado.
- **`NextButton`** é o par do mostrador: o botão redondo de 64px (`state`, `label`, `onClick`). Ao confirmar a senha, é ele que gira; fecha primeiro, e só depois o mostrador fecha.
- **Um por tela.** É o gesto principal da tela; não use como botão comum nem como carregando.
- A barra é `color-primary`, que no claro contrasta pouco com a base (2,5:1). Por isso o número ou o título dizem sempre a mesma coisa.
- No botão, `label` é obrigatório: "Usar Touch ID", "Usar Face ID"; com o cadeado, "Usar a senha". Com movimento reduzido, o traço muda na hora e não gira.
