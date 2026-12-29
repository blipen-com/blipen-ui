Uma pessoa entre as mais usadas, em uma fila de rostos.

É uma peça da Blipen UI, escrita em `src/pessoa.jsx`: `BlipenUI.PersonPicker`, com `people`, `value`, `onChange`, `onOther`, `otherLabel` e `label`. Cada pessoa tem `id`, `name` e, se quiser, `shortName`, `src` (a foto) e `seed`.

```jsx
<PersonPicker people={recentes} value={quem} onChange={setQuem} onOther={abreBusca} />
```

- **Escolhida:** o rosto fica no fundo do sulco, e o nome, em `color-accent`. O sulco desliza de uma pessoa à outra.
- **Nome:** embaixo vai a primeira palavra, ou `shortName`. O leitor de tela diz o nome inteiro. Se duas pessoas têm o mesmo primeiro nome, passe `shortName`: "Ana P." e "Ana S.".
- **Muitas pessoas:** a fila rola de lado, e quem foi escolhido aparece inteiro. Ponha as mais usadas primeiro, até umas dez.
- **Outra:** `onOther` abre a escolha de quem não está na fila. Depois, acrescente a pessoa a `people` e escolha-a em `value`.
- **Ninguém escolhido:** sem `value` nem `defaultValue`, a fila começa sem o sulco.
- **Teclado:** é um grupo de opções. As setas andam e escolhem, e `Home` e `End` vão às pontas. A Outra é um botão à parte.
- **Confirme o nome inteiro** antes de uma ação sem volta: a fila só mostra o primeiro.
- **Com o `SendFlight`:** o rosto escolhido já é a ponta de chegada do fio.
- **Quando não usar:** escolher em uma lista grande (`Select`, com busca); só mostrar quem participa (`AvatarGroup`).
