Um código para outra câmera ler: uma placa clara dentro de um sulco.

É uma peça da Blipen UI, escrita em `src/codigo.jsx`: `BlipenUI.QrCode`, com `value` (o que a câmera lê), `label` (o nome para o leitor de tela) e `size` (o lado do código, 164). O resto (`id`, `className`) vai para o elemento de fora.

Você fornece o conteúdo, o nome e, ao lado, o mesmo dado em texto, para quem não consegue apontar a câmera.

- **A placa é clara nos dois temas.** É a cor de um objeto, e não do tema: muita câmera não lê um código claro sobre fundo escuro. Não a escureça e não ponha marca no meio.
- **A margem clara tem quatro módulos,** como o padrão pede. Ela já faz parte da peça.
- **Tamanho:** cada quadradinho precisa de uns 3px ou mais. Com 164, isso vale até cerca de 180 letras; com mais conteúdo, aumente o `size` ou encurte o endereço. Em um espaço estreito, o código encolhe inteiro. O máximo é de 2331 bytes; acima disso, a peça para com um erro, que não repete o conteúdo.
- **O desenho é feito no próprio aparelho,** com correção de erro M. Nada vai para um servidor.
- **O conteúdo pode ser um segredo.** `label` diz para que serve o código, e nunca o que há nele. Quem mostra um segredo decide também quando escondê-lo.
- **Para ler um código:** `CodeScanner`.
