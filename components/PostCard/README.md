Um aviso com data, fotos, arquivos, curtidas e comentários.

É uma peça da Blipen UI, escrita em `src/mural.jsx`: `BlipenUI.PostCard`, com `author`, `picture`, `icon`, `date`, `pinned`, `title`, `when`, `text`, `photos`, `files`, `onOpenFile`, `likes`, `liked`, `defaultLiked`, `onLike`, `comments`, `onComment`, `onDeleteComment`, `maxLength`, `link`, `defaultOpen` e `titleAs`. O resto (`id`, `className`) vai para o elemento de fora.

Você fornece os dados e guarda o que a pessoa faz. Só aparece o que for passado: sem `onLike`, não há curtir; sem `comments`, não há conversa; sem `link`, não há compartilhar.

- **Cada aviso é um cartão,** com o relevo do `Card`. Não o ponha dentro de outro. Entre um e outro, deixe 22px ou mais.
- **`when` é a data do que o aviso diz,** não a da publicação: "Quinta, 15 de dezembro". Fica em um sulco, logo abaixo do título.
- **Fotos:** até quatro à mostra, a última com o número das que faltam. Tocar abre o visor, com setas. `alt` diz o que cada uma mostra e aparece no visor.
- **Arquivos:** com `href`, abrem em outra aba; sem ele, `onOpenFile` é chamada.
- **Curtir e comentar são botões,** com relevo. O escolhido afunda, em laranja.
- **Responder a um comentário** mostra a quem se responde, em cima do campo. As respostas ficam em um nível só e começam ocultas, com "Ver 2 respostas". A resposta a uma resposta diz a quem é.
- **Apagar o próprio comentário** (`mine`) deixa o Desfazer por seis segundos: `onDeleteComment` só é chamada depois. Se ele tinha respostas, passe `deleted` ou só o tire da lista: elas ficam, com "Comentário apagado" no lugar.
- **Se `onComment` falhar,** o texto continua no campo, com o erro embaixo.
- `likes` já conta a curtida de quem lê, se houver. Com `liked`, mande também o número novo; sem ele, a peça soma a curtida dada ali.
- Uma conversa com um assistente: `Conversation`. Um cartão qualquer: `Card`.
