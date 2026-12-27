Uma lista curta de etapas com o quanto falta.

É o item real do affectUI (`progress-tracker-clean`), no Relevo: `ProgressTracker`: `title`, `steps`, `onChange`.

Você fornece o título e de três a seis etapas.

- Etapa feita: laranja com certo escuro. A fazer: sulco vazio.
- Use nos primeiros passos da conta. Não use `autoPlay` no produto.
- Só uma porcentagem, sem etapas com nome: use `ProgressBar`.
- A barra é o modelo das retas: sulco de 10px com um traço `color-primary` de 4px dentro. Quando o valor muda, a ponta sai devagar, dispara e assenta em 0,7 segundo; ao voltar, recolhe em 0,55. O degradê do laranja corre pela linha só durante esse movimento; parada, ela é lisa. Com movimento reduzido, muda na hora. O `Dial` e a `ProgressBar` seguem o mesmo desenho.
