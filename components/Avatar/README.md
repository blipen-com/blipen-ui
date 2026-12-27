A pessoa da conta e quem participa de um grupo: foto ou iniciais.

É o item real do affectUI (`avatar-clean`): `Avatar` (`name`, `src`, `size` 20, 24, 32 ou 40, `shape`, `status`) e `AvatarGroup` (`max`, `size`, `total`).

Você fornece o nome; a foto é opcional.

- Pessoa: círculo. Grupo: `shape="square"`.
- No cartão da conta, 32px; em listas de quem tem acesso, 24px, agrupados com `AvatarGroup`.
- **Lisa**, como a marca do item: sem moeda, sulco nem elevação, porque não é um botão. Só no `AvatarGroup`, com as pessoas lado a lado, cada uma fica em uma moeda na cor da base, que separa as iniciais.
- Sozinha no alto da página da pessoa, no celular, use `ItemMark` com `size="lg"` e as iniciais em `initial`, como na página do grupo.
- Item de lista não usa `Avatar`: usa `ItemMark` (ícone do site, da categoria ou a inicial).
