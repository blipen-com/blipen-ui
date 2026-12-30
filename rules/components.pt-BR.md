# Componentes

[English](components.md) · **Português**

**Em uma frase:** As 97 peças. O foco, o erro e o progresso são iguais em todas.

<!-- table:components -->
| Para | Peças |
| --- | --- |
| Botões | [`Button`](../components/Button/), [`IconButton`](../components/IconButton/), [`ActionButton`](../components/ActionButton/), [`HoldButton`](../components/HoldButton/) |
| Campos | [`TextField`](../components/TextField/), [`TextArea`](../components/TextArea/), [`NumberInput`](../components/NumberInput/), [`AmountField`](../components/AmountField/), [`OtpInput`](../components/OtpInput/), [`TagInput`](../components/TagInput/), [`Keypad`](../components/Keypad/), [`AskBar`](../components/AskBar/), [`Conversation`](../components/Conversation/), [`CodeScanner`](../components/CodeScanner/), [`FormField`](../components/FormField/) |
| Escolhas | [`Checkbox`](../components/Checkbox/), [`Switch`](../components/Switch/), [`SegmentedControl`](../components/SegmentedControl/), [`ToggleGroup`](../components/ToggleGroup/), [`Select`](../components/Select/), [`PersonPicker`](../components/PersonPicker/), [`ScrollSelect`](../components/ScrollSelect/), [`ArcSlider`](../components/ArcSlider/), [`Calendar`](../components/Calendar/), [`PeriodPicker`](../components/PeriodPicker/), [`TimeRange`](../components/TimeRange/), [`ReorderList`](../components/ReorderList/), [`ColorPicker`](../components/ColorPicker/), [`ThemeSwitch`](../components/ThemeSwitch/) |
| Arquivos | [`Dropzone`](../components/Dropzone/), [`FileItem`](../components/FileItem/), [`FileUpload`](../components/FileUpload/) |
| Estado | [`Badge`](../components/Badge/), [`Spinner`](../components/Spinner/), [`Skeleton`](../components/Skeleton/), [`Loading`](../components/Loading/), [`EmptyState`](../components/EmptyState/), [`Notice`](../components/Notice/), [`NotificationStack`](../components/NotificationStack/), [`Receipt`](../components/Receipt/), [`SendFlight`](../components/SendFlight/), [`ProgressBar`](../components/ProgressBar/), [`ProgressTracker`](../components/ProgressTracker/), [`StepDots`](../components/StepDots/), [`Dial`](../components/Dial/), [`VoiceDial`](../components/VoiceDial/), [`VoiceBar`](../components/VoiceBar/), [`CallPanel`](../components/CallPanel/), [`TimedRequest`](../components/TimedRequest/) |
| Números e planos | [`StatCard`](../components/StatCard/), [`TrendChart`](../components/TrendChart/), [`GoalGauge`](../components/GoalGauge/), [`RankBars`](../components/RankBars/), [`StageFunnel`](../components/StageFunnel/), [`ShareChart`](../components/ShareChart/), [`FlowChart`](../components/FlowChart/), [`WalletCard`](../components/WalletCard/), [`PricingTable`](../components/PricingTable/), [`FeatureGrid`](../components/FeatureGrid/), [`DayStrip`](../components/DayStrip/) |
| Sobreposição | [`Dialog`](../components/Dialog/), [`AlertDialog`](../components/AlertDialog/), [`StepDialog`](../components/StepDialog/), [`DropdownMenu`](../components/DropdownMenu/), [`Popover`](../components/Popover/), [`Tooltip`](../components/Tooltip/) |
| Navegação | [`NavItem`](../components/NavItem/), [`TabItem`](../components/TabItem/), [`DockBar`](../components/DockBar/), [`TreeView`](../components/TreeView/), [`Breadcrumb`](../components/Breadcrumb/) |
| Estrutura | [`Card`](../components/Card/), [`CardHeader`](../components/CardHeader/), [`CardContent`](../components/CardContent/), [`CardFooter`](../components/CardFooter/), [`PostCard`](../components/PostCard/), [`RowActions`](../components/RowActions/), [`DayList`](../components/DayList/), [`LoadMore`](../components/LoadMore/), [`Separator`](../components/Separator/), [`ScrollArea`](../components/ScrollArea/), [`ScrollRuler`](../components/ScrollRuler/), [`Avatar`](../components/Avatar/), [`AvatarGroup`](../components/AvatarGroup/), [`Kbd`](../components/Kbd/), [`CodeBlock`](../components/CodeBlock/), [`QrCode`](../components/QrCode/) |
| Permissões | [`PermissionDial`](../components/PermissionDial/), [`PermissionRow`](../components/PermissionRow/), [`PermissionFlow`](../components/PermissionFlow/) |
| Site | [`WaterSurface`](../components/WaterSurface/), [`ReliefText`](../components/ReliefText/), [`LitText`](../components/LitText/) |
| Base | [`Icon`](../components/Icon/), [`ItemMark`](../components/ItemMark/), [`BlipenMark`](../components/BlipenMark/), [`LocaleRoot`](../components/LocaleRoot/) |
<!-- /table -->

Cada pasta tem a documentação e a prévia da peça.

## O que vale para todas

- **Botão não fica em cima de botão.** Se a peça inteira se aperta (uma linha da lista) e há também uma ação (preencher), as duas ficam lado a lado, cada uma solta na base, com 12px entre elas. Dentro da peça ficam só textos, selos e códigos.
- **Foco:** campo de texto em uso não ganha contorno nem sombra mais escura: afunda um pouco, no mesmo tom (`shadow-inset-focus`), com o cursor e o ícone em laranja. Para quem navega com o teclado, botões e linhas têm um anel de `focus-width` em `color-focus`, neutro, 2px para fora (para dentro em linhas de lista); com o mouse ou o toque ele não aparece, nem quando uma janela abre e leva o foco para o primeiro botão. Em menu e lista de opções não há anel: a linha em uso sobe em relevo, com o mouse e com o teclado.
- Tudo o que se faz com o mouse se faz com o teclado: a lista anda com `↑` `↓`, `↵` abre ou preenche, `Esc` fecha.
- **Erro abre uma gaveta.** O campo com erro vira a tampa (`shadow-lid`) de uma gaveta afundada em `color-danger-soft`, com o ícone e a mensagem em `color-danger` dentro. A gaveta desce sob o campo, que não sai do lugar, e fecha quando o valor fica certo. É igual em todos os campos, na caixa de seleção e no código. Nada de texto vermelho solto embaixo do campo. A mensagem diz o que fazer.
- **Um traço de progresso só.** Reto ou em círculo: uma linha laranja fina que corre dentro de um sulco mais largo. Parada, a linha é lisa e de uma cor só, também com o círculo cheio. Só enquanto se move ela ganha um degradê, do laranja cheio à metade da força, que corre por ela e some quando assenta. É o único degradê do sistema: botões e superfícies são sempre lisos. Quando o valor muda, a ponta sai devagar, dispara e assenta em 0,7 segundo. Na entrada, o arco anda devagar em volta do mostrador, gira depressa enquanto confirma e fecha o círculo quando abre.
- **O que se gira tem riscos em volta** (`ScrollSelect`). O risco à frente da marca é um sulco, o que ela já passou sobe, e só o da marca é laranja. Enquanto gira, um rastro laranja vem atrás e se apaga. A borda serrilhada e a marca giram; a luz e as sombras ficam paradas. É escolha de valor, não progresso. A exceção é a voz (`VoiceDial`): lá os riscos são o som, e nada gira.
- **Lista longa tem uma régua ao lado** (`ScrollRuler`). São os mesmos riscos, em uma coluna só deles: o laranja diz em que ponto da lista a pessoa está, e arrastar a régua leva a lista. A letra do item aparece ao lado do dedo. Uma por tela, e só quando a lista passa de duas telas.
- **Quantidade que se ajusta enche um arco** (`ArcSlider`). O traço laranja de sempre corre no sulco em volta do botão, até a bolinha que se arrasta. Os riscos por fora acendem atrás dela, mais fortes perto do valor, e o do valor é mais comprido. O número rola para cima quando aumenta e para baixo quando diminui. Desligado, o arco se recolhe e nada fica laranja.
- **Várias barras juntas, uma laranja** (`RankBars`, `StageFunnel`). O laranja marca o que importa: o primeiro de um ranking, a última etapa de um funil. As outras ficam em `color-muted`. A barra que pede atenção não é pintada: uma frase embaixo diz o que houve.
- **Pedido mostra antes o que vai mudar** (`AskBar`). A lista vem com o valor de antes e o de depois, e nada acontece até a pessoa aplicar. Depois, há como voltar.
- **Na conversa, o relevo diz quem falou** (`Conversation`). O que a pessoa disse fica no sulco, à direita; a resposta, em relevo, à esquerda. Nenhum balão é colorido.
- **O botão vira a resposta** (`ActionButton`). Uma ação que se faz uma vez termina no lugar onde começou: o botão afunda, diz como as coisas ficaram e abre o Desfazer ao lado. Não use aviso para isso.
- **Aviso é um sulco no tom do estado** (`Notice`). O ícone e a frase têm a cor do estado, e o neutro não tem cor. Os botões sobem do sulco, com o mesmo tom. Confirmação é `color-success`, nunca `color-warning`.
- **O resto da lista vem quando a pessoa pede** (`LoadMore`). A conta diz quanto já está na tela, e o botão busca a próxima parte. As linhas não saem do lugar, e a falha aparece ali, junto do botão que tenta de novo. Se a frase não cabe ao lado do botão, quem quebra é ela.
- **O que não tem volta se arrasta até o fim** (`HoldButton`). O disco segue o dedo no sulco, com o traço de sempre atrás, e soltar antes volta tudo. Tocar ou segurar só explica o gesto, e quem usa o teclado ou o leitor de tela confirma duas vezes. No máximo um por tela, e excluir continua no `AlertDialog`.
- **O valor diz quanto sobra** (`AmountField`). O número é o maior texto da tela, o traço mostra a parte do saldo que ele usa, e a frase embaixo diz quanto fica.
- **O comprovante é um papel** (`Receipt`). Sai da fenda uma vez, com o estado escrito na cor dele. É a única peça picotada e a única com a cor do que flutua sem flutuar.
- **O fio leva o valor** (`SendFlight`). É o traço laranja fora do sulco, e só existe enquanto anda: liga o valor a quem recebe e se recolhe. Só depois que o envio deu certo.
- **Em um site, a própria base se mexe** (`WaterSurface`). As ondas são só luz e sombra, sem cor, e o texto fica longe do centro delas. Uma por vista, na abertura ou no fim da página, e nunca em tela de trabalho.
- **O nome em relevo fecha a página** (`ReliefText`). Tem a cor da base, e só a luz o mostra: é enfeite, e o nome está escrito também em texto comum.
- **A frase acende com a rolagem** (`LitText`). Uma por página. A palavra apagada também passa de 4,5:1.
- **O que só se mostra fica no fundo, ou solto na base** (`FeatureGrid`, `DayStrip`). Relevo é só para o que se toca.
- **Onde se solta, só o sulco.** A área que recebe arquivos é um sulco, como um campo, sem linha tracejada nem borda. Com um arquivo por perto ela afunda mais um pouco (`shadow-inset-focus`) e o ícone do botão redondo fica laranja; com ele em cima, o texto também muda.
- **A barra cresce** (`DockBar`). O que o botão + oferece nasce dentro da barra de abas, na mesma superfície, e não em um menu ao lado. O sulco desliza até a opção tocada antes de a barra se recolher.
- **O apagado vira a resposta, com o Desfazer** (`RowActions`, `PostCard`). A linha afunda no lugar onde estava, diz o que houve e uma linha laranja mostra o tempo que resta. Só depois a exclusão acontece.
- **Gesto nunca é o único caminho** (`RowActions`, `ReorderList`). O que se faz ao deslizar, segurar ou arrastar também se faz com o teclado e com o leitor de tela.
- **O que se escolhe em um gráfico tem a cor cheia** (`ShareChart`, `FlowChart`). As outras partes ficam com um tom da própria cor. O nome e o valor estão sempre escritos.
- **A faixa tem duas pontas** (`TimeRange`). Cada uma anda sozinha, o meio leva as duas, e os riscos acendem só dentro dela.
- **O mostrador** (`Dial`) é a assinatura do sistema: no máximo um por tela, no gesto principal do produto.
- **A voz tem uma gota** (`VoiceDial`). Parada, ela é cinza. Enquanto o assistente ouve ou fala, a gota fica laranja, e ela e os riscos em volta seguem o volume; enquanto pensa, uma cauda laranja corre pelos riscos. O nome do estado está sempre escrito embaixo, com as palavras. Vale como o mostrador da tela: só um, e não junto de um `ScrollSelect`. Quando a voz não é o centro da tela, use a fita (`VoiceBar`), em que o som passa por barras.
- **O ícone de uma permissão acorda** (`PermissionDial`) quando ela é dada: passa de `color-muted` a `color-accent` com um movimento só dele (o sino toca, o alfinete cai, a câmera dispara) e uma luz laranja atrás, que some quando ele para. Negada, é o avesso: ele se cala, em cinza, e um risco o corta e fica; nunca em vermelho, porque negar não é erro. Em repouso o disco é liso, como todo botão. Vale como o mostrador da tela: um só.

## Padrões de página

Dois padrões usam só classes, com as peças dentro:

- **Escolha em grade** (`.ob-choices` com `.ob-choice`): Cada opção é um botão com a marca do tipo e o nome. Com `.ob-choices--lista`, uma embaixo da outra, e só a lista rola quando são muitas. A que não dá para escolher agora fica plana, com `aria-disabled="true"`, o nome e a marca em `--color-muted` e o motivo na segunda linha; continua recebendo o foco.
- **Ajustes** (`.ob-settings`): seções à esquerda (`.ob-settings__nav`, com `NavItem`) e cartões à direita. Cada linha é `.ob-setrow`: o texto em `.ob-setrow__text` (nome e, embaixo, a explicação em `small`) e o controle em `.ob-setrow__end`. O texto fica com pelo menos 10 vezes o tamanho da letra (140 com a letra normal), ou a palavra mais longa, se for maior; quando não cabe, os botões descem inteiros, no fim da linha, também com a letra normal. Segredo à mostra vai embaixo, em `.ob-setrow__segredo`, na largura da linha, com copiar ao lado; o aviso de copiado, em `.ob-setrow__nota`. Interruptor ocupa a linha inteira, com `placement="end"`.

---

[Blipen UI](../docs/README.pt-BR.md) · Antes: [Textos e idiomas](writing.pt-BR.md)
