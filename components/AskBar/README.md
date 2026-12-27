Um campo para pedir algo com as próprias palavras. O que o pedido muda aparece antes, para a pessoa aplicar ou descartar.

É uma peça da Blipen UI, escrita em `src/pedido.jsx`: `BlipenUI.AskBar`, com `onAsk`, `onApply`, `onUndo`, `onDiscard`, `suggestions`, `onDictate`, `dictating`, `value`, `defaultValue`, `onChange`, `label`, `placeholder` e `disabled`. O resto (`name`, `id`, `ref`) vai para o `<input>`.

Você fornece `onAsk`, que entende o pedido. A peça não fala com nenhum serviço de IA: ela só recebe a resposta.

```jsx
<AskBar
  onAsk={async (pedido, { signal }) => entende(pedido, signal)}
  onApply={(proposta) => salva(proposta)}
  onUndo={(proposta) => volta(proposta)}
  suggestions={["Preencher os dias que faltam"]}
/>
```

- **O que `onAsk` devolve:** um texto é uma resposta e aparece acima do campo. Um objeto com `changes` é uma mudança: cada uma tem `label`, `to` e, se já havia algo, `from`. `done` é a frase de depois, no lugar de "Pronto".
- **Nada muda antes de `onApply`.** Em `onAsk`, prepare a mudança, mas não a grave.
- **Aplicar e desfazer podem demorar.** O botão espera a promessa. Se ela falhar, a peça avisa e deixa tentar de novo.
- **Desfazer** só aparece com `onUndo`. Ofereça sempre que der para voltar.
- **Esc** desiste da espera ou descarta a mudança. Quem desiste, ou faz outro pedido, aciona o `signal`: use-o para parar o trabalho.
- Se `onAsk` falhar, aparece "Não deu certo agora. Tente de novo.". Para explicar o motivo, devolva um texto em vez de falhar.
- `suggestions` são dois ou três pedidos prontos. Ensinam o que dá para pedir.
- **Ditar:** com `onDictate`, o botão do campo vazio é um microfone, e vira o de enviar assim que há texto. Enquanto `dictating`, ele para. Quem ouve é o produto, que escreve em `value`.
- O leitor de tela ouve a espera, a resposta e a lista do que vai mudar, sem sair do campo.
- O que a pessoa escreve pode ter dado pessoal. Mostre a ela para onde o texto vai, e não o guarde em log.
- Procurar por nome: `TextField` com o ícone de busca. Texto longo: `TextArea`.
