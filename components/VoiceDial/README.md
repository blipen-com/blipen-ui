Falar com um assistente: mostra se ele ouve, pensa ou fala, com as palavras embaixo.

É uma peça da Blipen UI, escrita em `src/voz.jsx`: `BlipenUI.VoiceDial`, com `state`, `level`, `text`, `hint` e `disabled`. O resto (`onClick`, `ref`) vai para o botão.

O microfone, o entendimento e a voz são do produto. A peça só mostra em que ponto a conversa está:

| `state` | O que se vê | O que o toque quer dizer |
| --- | --- | --- |
| `idle` | A gota cinza e parada, e "Toque e diga o que precisa" | Falar com o assistente |
| `listening` | A gota laranja e os riscos seguem o volume de quem fala | Parar de ouvir |
| `thinking` | Uma cauda laranja corre pelos riscos, e o que se ouviu fica em cinza | Cancelar |
| `speaking` | A gota e os riscos seguem o volume da resposta | Parar a resposta |

- **Quem muda o `state` é o produto**, em `onClick` e quando a voz começa ou acaba.
- **`level` é o volume, de 0 a 1.** Prefira uma função, como `() => volumeDoMicrofone.current`: ela é lida a cada quadro, sem refazer a tela. Sem `level`, a gota balança devagar, sem fingir que ouve.
- **`text` pode crescer aos poucos.** Só as palavras novas entram. Mostre sempre o que se ouviu: é como a pessoa confere, e quem não ouve lê a resposta.
- **Todo toque tem resposta,** também o de parar: o botão afunda e a gota se aperta e volta.
- Os riscos aqui são o som. Riscos em volta de um controle que gira são do `ScrollSelect`, e os dois não ficam na mesma tela.
- **Uma por tela,** e nunca ao lado do `Dial`: ela é o centro da tela. No pé da tela ou dentro de um cartão: `VoiceBar`. Um pedido escrito, com microfone: `AskBar`.
- O leitor de tela ouve só o estado. As palavras não são lidas sozinhas, para não falar por cima da voz.
- Peça a permissão do microfone antes, com `PermissionFlow`. Se ela foi negada, deixe a peça parada, diga o que fazer em `hint` e ofereça o campo escrito.
- Com movimento reduzido, a gota e os riscos mudam de cor com o estado e ficam parados.
