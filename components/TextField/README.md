Campo de texto de uma linha, com rótulo em cima e, se preciso, dica ou erro embaixo.

É o item real do affectUI (`text-field-clean`): `TextField`, com `label`, `hint`, `error`, `prefix`, `suffix` e `size` (`sm` 36px, `md` 42px, `lg` 50px no mobile). Aqui ele ganha `prefixIcon` e `suffixIcon`, que recebem o nome de um ícone. Os textos próprios do item ("Opcional", "Limpar", "Mostrar senha", "Copiado") saem no idioma em uso.

Você fornece o rótulo, o valor, e a mensagem de erro quando houver.

- **É um sulco:** cor da base, `shadow-inset`, raio `radius-full`, sem borda. `size="md"` no app, `size="sm"` no popup.
- **Foco:** o sulco afunda só um pouco, no mesmo tom dos outros (`shadow-inset-focus`); o cursor fica em `color-primary` e o ícone em `color-accent`. Sem contorno e sem sombra mais escura.
- **Erro:** passe `error`. O campo vira a tampa de uma gaveta em `color-danger-soft` com o aviso dentro; ela fecha sozinha quando você tira o `error`. A mensagem diz o que houve e como corrigir.
- **Busca:** o mesmo sulco, lupa em `color-muted` e a tecla de atalho num `Kbd`.
- **Senha:** `type="password"` traz o botão de mostrar dentro do campo, com o nome para leitor de tela no idioma em uso ("Mostrar senha", "Show password", "Passwort anzeigen").
- Rótulo sempre visível; placeholder (`color-placeholder`) só como exemplo de formato, nunca no lugar do rótulo.
