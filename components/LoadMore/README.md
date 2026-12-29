O fim de uma lista que vem do servidor em partes: a conta e o botão que busca o resto.

É uma peça da Blipen UI, escrita em `src/mais.jsx`: `BlipenUI.LoadMore`, com `onMore` (a função que busca e devolve uma promessa), `hasMore`, `count` (as linhas na tela) e `total`. Os textos se trocam em `label`, `retryLabel`, `errorText`, `countText`, `addedText` e `endText`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece as linhas, a busca e a conta. A peça fica logo depois da lista, também quando ela acaba.

```jsx
<ul>{linhas.map((l) => <li key={l.id}>{l.nome}</li>)}</ul>
<LoadMore key={busca} count={linhas.length} total={total} hasMore={cursor !== null} onMore={async () => {
  const r = await buscaParte(cursor); // se falhar, deixe o erro sair: a peça avisa
  setLinhas((antes) => [...antes, ...r.linhas.filter((n) => !antes.some((l) => l.id === n.id))]);
  setCursor(r.cursor); setTotal(r.total);
}} />
```

- **Parada:** a conta à esquerda e o botão à direita. Sem `total`, só o botão.
- **Buscando:** o botão espera, e as linhas não saem do lugar. A peça faz um pedido por vez, mesmo com dois toques seguidos.
- **Falhou:** quando a promessa é recusada, a frase com o ícone de alerta toma o lugar da conta, e o botão vira "Tentar de novo". A frase fica até a próxima resposta. Se as duas não cabem na mesma linha, a frase quebra e o botão fica no lugar, à direita. Com letra muito grande, quando nem uma palavra inteira cabe ao lado dele, o botão desce, do mesmo lado. Se o seu código trata o erro, lance-o de novo: uma promessa que termina bem quer dizer que deu certo.
- **Acabou:** com `hasMore` em `false`, o botão some e a conta fica. Não tire a peça da tela nessa hora: é ela que segura o foco.
- **Linha repetida é com o produto,** porque só ele conhece as linhas. Se algo entra na lista entre uma parte e outra, a mesma linha pode vir duas vezes: tire as repetidas pelo `id`, como no exemplo.
- **Outra busca, outro filtro, outra lista:** troque a `key`. A peça recomeça, sem a falha nem a espera da lista anterior. A resposta atrasada da lista anterior é o produto que descarta.
- **Total:** use o da resposta mais nova, e só se ele contar a mesma lista que está na tela. Com um filtro que o total não acompanha, não passe `total`. Um total que não combina com `count` e `hasMore` não aparece.
- **Foco:** fica no botão durante a busca e na falha. Quando o botão some, passa para o fim da lista, e não para o começo da página.
- **Leitor de tela:** ouve quantas linhas chegaram, ou a falha, uma vez cada. `addedText` troca "linhas" pelo nome do que há na lista.
- **Toque:** no celular o botão cresce sozinho. Não há `size`.
- **Quando não usar:** a primeira parte ainda não chegou (`Skeleton` ou `Spinner`); a primeira parte falhou ou a lista está vazia (`EmptyState`).
