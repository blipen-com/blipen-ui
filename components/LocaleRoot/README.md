Fixa o idioma de uma tela e mostra os mesmos componentes nos seis idiomas do sistema.

É `LocaleRoot`, com `locale` (`pt-BR`, `en`, `es`, `fr`, `de`, `it`, ou um código regional como `es-MX` ou `fr-CA`). Junto dele: `setLocale`, `getLocale`, `getLocales`, `useLocale`, `t`, `addMessages` e `formatNumber`.

Você fornece o idioma escolhido pela pessoa; sem ele, vale o `lang` da página, depois o do navegador.

- Envolva a tela inteira, uma vez. Ele põe `lang` e `dir` no invólucro e remonta o conteúdo quando o idioma muda.
- Um idioma por página: não use dois `LocaleRoot` com idiomas diferentes lado a lado.
- Os itens affectUI e as composições leem o idioma sozinhos. O texto da tela vem dos arquivos de tradução do produto.
- As regras de tradução, os formatos e o glossário estão em "Idiomas".
