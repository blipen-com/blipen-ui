Em que etapa a pessoa está, em pontos.

É uma peça da Blipen UI, em `src/pecas.jsx`: `BlipenUI.StepDots` (`step`, `total`).

Você fornece a etapa da vez, a partir de 1, e o total.

- O ponto da vez se estica em um traço `color-primary` de 20px; os outros têm 6px, em `color-border-strong`.
- De três a seis etapas curtas. Etapas com nome: use `ProgressTracker`. Uma porcentagem: `ProgressBar`.
- O leitor de tela ouve "Etapa 2 de 3". Se isso já está escrito na tela, passe `aria-hidden="true"`.
- Não é navegação: os pontos não se tocam.
