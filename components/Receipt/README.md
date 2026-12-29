O comprovante de uma operação: um papel que sai da fenda, com o estado, o valor e os dados.

É uma peça da Blipen UI, escrita em `src/recibo.jsx`: `BlipenUI.Receipt`, com `status` (`done`, `pending` ou `failed`), `title`, `detail`, `rows`, `onRetry`, `copyable` e `actions`.

```jsx
<Receipt status="done" title="R$ 260,00" detail="para Nina Prado"
  rows={[{ label: "Data", value: "Hoje, 09:41" }, { label: "Tarifa", value: "Sem tarifa" }, { label: "Código", value: "7K2Q-0941" }]} />
```

- **O papel** sai da fenda uma vez, em 1,1 segundo. Quando `status` muda, sai outro.
- **Feito:** o estado em `color-success`, com "Copiar comprovante" embaixo.
- **Em análise:** em `color-warning`. Diga em `rows` até quando a resposta vem.
- **Não feito:** em `color-danger`. Diga o motivo em `rows` e passe `onRetry`: o botão espera a promessa. Quando der certo, mude `status`. Se falhar de novo, o papel fica, e o leitor de tela ouve o estado outra vez.
- **A cor nunca vem sozinha:** o estado está sempre escrito. `statusLabel` troca a palavra: "Pago", "Assinado".
- **Valores já escritos:** `title` e `rows` são texto. Para o dinheiro, use `formatNumber` com `style: "currency"`.
- **Copiar** leva o estado, o título, a linha de baixo e os dados, um por linha. Desligue com `copyable={false}` se houver algo que não pode sair do app.
- **Foco:** quando o comprovante toma o lugar da tela, leve o foco para ele, com `ref` e `tabIndex={-1}`.
- **Quando não usar:** um aviso no meio da tela (`Notice`); nada para guardar (`EmptyState`). O papel é para dinheiro, assinatura e entrega.
