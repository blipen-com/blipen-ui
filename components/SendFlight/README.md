O movimento de enviar: um fio laranja leva o valor até quem recebe. Parada, a peça não aparece.

É uma peça da Blipen UI, escrita em `src/viagem.jsx`: `BlipenUI.SendFlight`, com `active`, `onArrive` e `onEnd`. Ela envolve os dois lados. Os dela são os elementos com `data-flight="from"` e `data-flight="to"`; o `AmountField` e o `PersonPicker` já trazem os seus.

```jsx
<SendFlight active={Boolean(enviado)} onEnd={() => setTela("comprovante")}>
  <PersonPicker people={recentes} value={quem} onChange={setQuem} />
  <AmountField currency="BRL" balance={saldo} value={valor} onChange={setValor} />
  <HoldButton onConfirm={async () => setEnviado(await envia(valor, quem))}>Arrastar para enviar</HoldButton>
</SendFlight>
```

- **A viagem:** o fio sai do valor, que se apaga, e chega à pessoa, que dá um pulo. Depois ele se recolhe. Leva 0,8 segundo.
- **Só depois da resposta:** passe `active` quando o envio deu certo, e não quando começou. O fio diz que chegou.
- **`onArrive`** vem quando o fio chega, e **`onEnd`**, quando some. Troque de tela em `onEnd`.
- **O valor fica fora da tela** enquanto `active` for verdadeiro. Com `active` de volta em `false`, ele reaparece.
- **Enquanto `active` for verdadeiro, os toques não fazem nada** lá dentro. Não desligue as peças: elas desbotariam no meio do caminho. No comprovante, use os dados da resposta, e não os que estão na tela.
- **O fio não risca nada:** sai da borda de um lado e chega à borda do outro, para cima, para baixo ou de lado.
- **A cor:** é o único laranja em movimento que não é progresso nem escolha. A regra está em [`rules/colors.pt-BR.md`](../../rules/colors.pt-BR.md).
- **Movimento reduzido,** ou sem um dos dois lados na tela: não há fio, e `onArrive` e `onEnd` vêm em seguida.
- **Leitor de tela:** não ouve nada desta peça. Quem diz que foi enviado é o `HoldButton`, o `ActionButton` ou o `Receipt`.
- **Serve para outras coisas:** um arquivo que vai para uma pasta, um item que vai para uma pessoa. No máximo um fio por vez.
