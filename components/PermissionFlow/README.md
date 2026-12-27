Pede as permissões do aparelho uma a uma, dizendo para que serve cada uma, e termina com o resumo do que foi permitido.

É uma peça da Blipen UI, em `src/pecas.jsx`: `BlipenUI.PermissionFlow` (`steps`, `granted`, `defaultGranted`, `defaultStep`, `onChange`, `onRequest`, `onSkip`, `onDone`, `doneTitle`, `doneText`). Junta `PermissionDial`, `PermissionRow`, `StepDots` e `NextButton`.

Você fornece as etapas: `steps={[{ id: "avisos", icon: "bell", title: "Fique por dentro", text: "Permita as notificações para não perder nada importante.", label: "Notificações", count: 3 }]}`.

- **O pedido de verdade é do app:** `onRequest(id)` chama o aparelho e devolve `true` ou `false`. Enquanto espera, a linha diz "Aguardando…"; com `false`, ou se o pedido falhar, a chave continua desligada, o ícone se cala e fica riscado. Pedir de novo tira o risco. Sem `onRequest`, ela liga na hora.
- Seguir sem permitir é sempre possível. O fluxo não insiste.
- `onSkip` mostra "Pular", que sai do fluxo inteiro. `onDone` é o botão do resumo. Os dois recebem os ids permitidos.
- As etapas deslizam de lado em `duration-slow`. No resumo, o traço fecha o círculo e as permissões chegam uma a uma.
- No resumo, cada permissão é um sulco, porque só se lê; a que foi dada ganha o certo.
- O título diz o que a pessoa ganha, não o nome da permissão. Peça só o que o app usa logo no começo.
- Ocupa a largura de onde está, até 380px. Um por tela, solto na página, fora de um `Card`. Troca de tema é o `ThemeSwitch`, à parte.
- O leitor de tela ouve a etapa e o título a cada passo; as etapas fora da vez ficam fora do alcance do teclado.
