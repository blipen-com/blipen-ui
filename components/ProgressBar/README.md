Uma barra para dizer quanto já foi de uma tarefa.

É `ProgressBar`: `value`, `max` (padrão 100), `label`, `valueText`, `showValue`, `hint`. Sem `value`, ela espera: um trecho corre pelo sulco até o valor chegar.

Você fornece o valor e o rótulo.

- Sulco de 10px com um traço `color-primary` de 4px dentro, o mesmo do `ProgressTracker` e do `Dial`. Quando o valor muda, a ponta sai devagar, dispara e assenta em 0,7 segundo. O degradê só existe durante o movimento; parada, a linha é lisa. Com movimento reduzido, muda na hora.
- À direita do rótulo sai a porcentagem, no idioma em uso. Troque por `valueText` quando a conta diz mais: "Passo 2 de 5", "120 de 340".
- Se o rótulo já está perto, como no topo de criar conta, use só a barra com `aria-label`.
- Use quando dá para saber quanto falta: importar, exportar, enviar anexo, passos de um fluxo. Se não dá, deixe sem `value`; se leva menos de 1 segundo, não mostre nada.
- Etapas com nome são do `ProgressTracker`, e botão ocupado usa `Spinner`.
