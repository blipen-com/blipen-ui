Campo para digitar um código de verificação recebido, uma caixa por dígito.

É o item real do affectUI (`otp-input-clean`): `OtpInput`, com `length`, `separator`, `value`, `onChange`, `onComplete`, `status` (`idle`, `verifying`, `error`, `success`), `errorMessage` e `successLabel`.

Você fornece o que acontece quando o código chega ao fim (`onComplete`) e o estado da verificação.

- Rótulo, erro, sucesso e o reenvio ("Não recebeu o código? Reenviar em 0:24") saem no idioma em uso; passe `errorMessage` só para um erro específico.
- `onResend` mostra a linha de reenvio com a contagem de `resendIn` segundos.
- Usos: confirmar e-mail ao criar a conta, autorizar um dispositivo novo.
