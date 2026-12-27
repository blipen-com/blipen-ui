Tecla de atalho, ao lado da ação que ela dispara.

É o item real do affectUI (`kbd-clean`): `Kbd`, com `keys` (`["mod", "K"]`), `size` e `platform` (`mac` ou `other`).

Você fornece as teclas, já no formato do sistema em que a pessoa está.

- Passe `mod` e o item desenha `⌘` no macOS e `Ctrl` no Windows e no Linux. Os nomes de tecla seguem o teclado do idioma em uso: `Shift` e `Enter` em português e inglês, `Mayús` e `Intro` em espanhol, `Strg` e `Umschalt` em alemão.
- 16px de altura dentro de campos e menus; 20px em páginas de atalhos.
- Decorativa para leitor de tela (`aria-hidden`) quando o atalho já está no nome acessível do controle.
- A tabela de atalhos por plataforma está em "Plataformas".
