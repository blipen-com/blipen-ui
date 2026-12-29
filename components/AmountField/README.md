Um valor em dinheiro, grande, com quanto sobra do saldo e atalhos que somam.

É uma peça da Blipen UI, escrita em `src/valor.jsx`: `BlipenUI.AmountField`, com `value`, `onChange`, `currency`, `balance`, `steps`, `label` e `error`. O resto (`name`, `id`, `onBlur`) vai para o campo.

```jsx
const [valor, setValor] = useState("");
<AmountField currency="BRL" balance={428000} steps={[5000, 10000, 50000]} value={valor} onChange={setValor} />
<Keypad letters={false} length={9} value={valor} onChange={setValor} aria-label="Valor" />
```

- **Tudo na menor parte da moeda.** `"26000"` são R$ 260,00, e `balance` e `steps` seguem a mesma conta. O valor é texto, como no `Keypad`, e não há conta com vírgula. Em moeda sem centavos, `"260"` são ¥ 260.
- **Os dígitos entram pelos centavos:** 2, 6, 0 e 0 dão 2,60 e depois 26,00. Cabem nove. Dê `length={9}` também ao `Keypad`.
- **Idioma:** o número, o símbolo e o lado dele seguem o idioma em uso.
- **Número:** o que muda rola, para cima quando o valor cresce e para baixo quando diminui. A letra diminui em vez de quebrar a linha.
- **Saldo:** a linha laranja mostra quanto do saldo o valor usa, e a frase embaixo diz quanto sobra.
- **Acima do saldo:** a gaveta de erro abre com o saldo, e a frase diz quanto falta. A peça deixa escrever: quem impede o envio é a tela, com o botão desligado.
- **Outro erro:** passe a frase em `error`, por exemplo um limite por dia. Ela vale mais que a do saldo.
- **Atalhos:** cada um soma ao que já está escrito. O Tudo põe o saldo inteiro.
- **Leitor de tela:** é um campo de texto comum, com o nome em `label` e o saldo como descrição.
- **Com o `SendFlight`:** o número já é a ponta de partida do fio.
- **Quando não usar:** quantidade pequena, com menos e mais (`NumberInput`); valor em um formulário comprido (`TextField`); sem saldo para mostrar.
