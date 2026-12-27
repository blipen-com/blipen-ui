Confirmação de uma ação que não tem volta fácil: excluir, esvaziar, revogar.

É o item real do affectUI (`dialog-clean`): `AlertDialog`, com `title`, `description`, `confirmLabel`, `cancelLabel`, `danger`, `onConfirm` e `onCancel`. Para formulários e painéis, `Dialog` (`title`, `description`, `footer`, `closeLabel`, `size`).

Você fornece o título com o nome do que será afetado, uma frase com a consequência e os dois rótulos.

- Sem `confirmLabel`, `cancelLabel` e `closeLabel`, valem "Confirmar", "Cancelar" e "Fechar" no idioma em uso. Passe `confirmLabel` com o verbo da ação.
- Título é pergunta com o nome: "Excluir “Banco Aurora”?". A descrição diz o que acontece depois.
- O botão de confirmar repete o verbo do título ("Excluir"), com `danger`.
- Um diálogo por vez. Nada de diálogo para avisar sucesso: isso é uma linha de confirmação.
- Mesmas medidas do `Dialog`. Não tem botão de fechar: a saída segura é "Cancelar".
