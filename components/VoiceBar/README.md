Falar com um assistente em uma fita baixa: o botão no começo, o som em barras e as palavras embaixo.

É uma peça da Blipen UI, escrita em `src/voz.jsx`: `BlipenUI.VoiceBar`. Tem as mesmas props do `VoiceDial` (`state`, `level`, `text`, `hint` e `disabled`), e o resto (`onClick`, `ref`) vai para o botão. Troca-se uma pela outra só pelo nome.

- **Cada estado move as barras de um jeito.** Ouvindo, o som entra pelo fim da fita e anda para o começo; falando, sai do meio para as pontas; pensando, uma onda baixa vai e volta. Parada, as barras ficam baixas e cinza.
- **O botão é o microfone quando a peça está parada,** e o de parar em todos os outros estados. Ele afunda a cada toque, também no de parar.
- **Use a fita quando a voz é um controle da tela,** no pé dela ou dentro de um cartão. Quando a voz é o centro da tela, use o `VoiceDial`. As duas não ficam juntas.
- Ao contrário do `VoiceDial`, ela pode repetir e ficar na mesma tela que o `Dial`.
- Ocupa a largura que tiver. São sempre 30 barras, que se espalham.
- `level`, `text`, a permissão do microfone e o leitor de tela funcionam como no `VoiceDial`: veja a página dele.
- Com movimento reduzido, as barras ficam paradas e mudam de cor com o estado.
