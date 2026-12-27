Uma permissão do aparelho, com o estado em palavras e a chave.

É uma peça da Blipen UI, em `src/pecas.jsx`, sobre o `Switch` do affectUI: `BlipenUI.PermissionRow` (`icon`, `label`, `allowed`, `busy`, `disabled`, `allowedText`, `notAllowedText`, `onChange`).

Você fornece o ícone, o nome e se está permitida.

- A linha é um sulco (`shadow-inset`) de 66px. Permitida, o ícone e a palavra passam a `color-accent`.
- Tocar no nome também muda a chave.
- `busy`: o aparelho está perguntando. A linha diz "Aguardando…" e a chave não muda até a resposta.
- "Permitido" e "Não permitido" já vêm nos seis idiomas; troque por `allowedText` e `notAllowedText` quando houver algo melhor a dizer, como "Só durante o uso".
- Serve sozinha em uma tela de ajustes. Para ajuste comum, que não é permissão, use `Switch`.
