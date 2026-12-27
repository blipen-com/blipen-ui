# Regras visuais da Blipen UI

O visual se chama **Relevo**: tudo é da cor do fundo e se separa por luz e sombra, com um laranja como única cor de marca. Ele é igual em todos os produtos do Blipen: cada um muda só a marca, os textos e as telas. O tema escuro é o padrão. Os valores estão em `tokens/tokens.json`.

## Princípios

1. **Uma superfície só.** Página, painel, cartão e botão têm a mesma cor; o que muda é a sombra. O que se toca sobe, o que se preenche ou está ligado afunda.
2. **Uma cor de marca; o resto é estado.** O laranja marca a ação principal, o que está ligado e o que está escolhido, sempre num detalhe (rótulo, ícone, ponto, barra), nunca no botão inteiro. As outras cores dizem um estado, sempre com a palavra junto.
3. **Um sistema, todas as superfícies.** A mesma peça no computador, no navegador e no celular. Muda a densidade, não o desenho.
4. **Nenhuma exceção sem o ok de quem cuida da biblioteca.** Efeito, movimento, canto, cor, sombra ou tamanho que não esteja nestas regras não entra, nem quando a referência tem. Da referência vem a ideia; o visual é o daqui. Se parecer que falta algo, pergunte antes, com propostas.

## Cores

- Texto principal em `color-ink`; secundário e ícones em repouso em `color-muted`; placeholder em `color-placeholder`.
- **A base é uma cor só.** `color-page`, `color-sidebar` e `color-surface` têm o mesmo valor. Não crie um cinza intermediário para separar uma área: use sombra.
- O que flutua por cima da tela (diálogo, menu, folha, dica, barra de abas do celular) usa `color-overlay`, um degrau mais claro que a base. Menu, lista e dica usam `shadow-popover` e abrem a 10px de quem os chamou; diálogo e folha têm sombra mais alta e também escurecem e desfocam a tela atrás (`color-backdrop`). O diálogo tem o relevo de um cartão, só que mais alto, e a etapa de um fluxo (`StepDialog`) é a mesma peça, no meio da janela ou, no celular, perto da base: luz em cima à esquerda, sombra embaixo à direita e borda com espessura. No claro ele é da cor da base (`color-page`) e quem escurece é o fundo; quase branco, a luz sumiria.
- Dentro do que flutua, `color-page` passa a valer `color-overlay` (já vem em `blipen-ui.css`). Pinte as peças sempre com `color-page`: se o tom da peça não for o de onde ela está, o brilho vira um contorno branco.
- Hover de item de menu suspenso em `color-subtle`; linha de lista não muda de cor, sobe mais. Divisória entre linhas de um cartão em `color-border`. Nada ganha borda.
- Ação principal: botão da cor da base, com o rótulo em `color-accent` e o ícone em `color-primary` (`#ff5a30`). Uma por tela. Não preencha botão de laranja: ele deixa de ser do mesmo material e sai do relevo.
- **O laranja puro nunca é texto.** No claro ele dá 2,5:1 sobre a base. Texto e ícone laranja são `color-accent`, mais fundo no claro.
- Como forma, o laranja aparece em: ícone do botão principal, chave ligada, barra e anel de progresso, a linha e o ponto do controle deslizante, os pontos e a barra de um compromisso no calendário e o símbolo do Blipen. Como o contraste da forma também é baixo no claro, ela nunca é a única pista: há sempre uma palavra, um número ou uma mudança de posição.
- O que está escolhido (item aberto, lugar no menu, aba ativa) muda de relevo e leva ícone e contagem a `color-accent`; na barra de abas do celular, o nome também. Não ganha fundo colorido.
- Links e endereços de site em `color-link`.
- **Estado**, sempre com fundo suave e texto da mesma cor: `color-success` sobre `color-success-soft` (bom, copiado), `color-info` (sincronizando), `color-warning` (atenção, perto do fim), `color-danger` (erro, excluir). O perigo é carmim, para não se confundir com o laranja: um botão de excluir é da cor da base com texto em `color-danger`.
- A paleta (`color-blue`, `color-green`, `color-amber`…) serve a pontos, barras e gráficos. Nunca texto corrido nem marca de linha.
- Ícones de sites e marcas de terceiros aparecem nas cores deles, como logos.
- Não use cor fixa (`#fff`, `white`, `black`): só tokens, para os dois temas funcionarem.

**Temas.** Escuro é o padrão; claro tem todos os valores. A troca à mão é o `ThemeSwitch`. Todo texto passa de 4,5:1 sobre a base nos dois temas.

## Tipografia

- Inter em tudo (família `sans`). Fonte mono do sistema (família `mono`) para códigos, chaves e IDs.
- A ênfase vem do peso: 400 texto, 500 rótulos, 600 botões, 700 títulos. Título é apertado (`-0.035em`) e grande em relação ao resto: numa tela sem cor, é ele que guia o olho.
- Página: `text-heading`. Conteúdo aberto e diálogo: `text-heading-sm`. Seção: `text-subheading`. Corrido e valor de campo: `text-body`. Rótulo e menu: `text-nav-label`. Segunda linha e selo: `text-caption`.
- Só no site: `text-site-display` na abertura, uma vez por página, `text-site-heading` em cada seção e `text-site-body` no texto. Dentro de `.ob-site` os dois títulos encolhem com a janela.
- Números que mudam ou se alinham (contagens, segundos, nota) usam algarismos tabulares.

## Forma e espaço

- **A luz vem sempre de cima, à esquerda.** Cada sombra é um par: uma clara de um lado, uma escura do outro. Use os tokens; não monte um par próprio nem inverta a luz.
- **Sobe** o que se aperta ou se carrega: `shadow-raised-sm` em botões, seletores, marcas e em cada linha de lista que abre algo; `shadow-card` no botão principal, em cartões e na linha sob o ponteiro; `shadow-raised-lg` nos painéis soltos, no máximo dois por tela.
- **Afunda** o que recebe ou guarda um valor, e o que está ligado: `shadow-inset` em campos, nas linhas de um conteúdo e na linha aberta da lista; `shadow-inset-sm` no lugar aberto do menu, em conteúdo só de leitura (notas, anexos, números: `.ob-card--well`), na aba atual e em botão apertado.
- **Todo botão tem relevo**, do principal ao de ícone. O principal é igual aos outros, só um degrau mais alto (`shadow-card`); todos afundam com `shadow-inset-sm` ao apertar. A única peça clicável sem sombra própria é a opção não escolhida de um seletor, que já está dentro de um sulco.
- **Lista que se toca é feita de peças soltas.** Cada linha sobe sozinha, com 10px até a próxima, sem um cartão em volta. Linha plana parece texto; se ela abre algo, tem de subir. Só o menu lateral fica plano em repouso, porque já está dentro de um painel que sobe: a linha sob o ponteiro sobe e a atual afunda.
- **Flutua** só o que cobre a tela: `shadow-popover` ou `shadow-dialog`. No celular, a barra de abas também flutua, porque a lista passa por baixo dela; se subisse como as linhas, pareceria mais uma. A sombra cai em três camadas para baixo e para a direita, como a dos botões, e a borda tem espessura. Menu e dica não têm luz clara por fora, porque podem estar sobre o site dos outros; o diálogo tem, porque cobre só o nosso app.
- **Ponteiro por cima, a peça sobe um degrau** (de `shadow-raised-sm` para `shadow-card`); apertada, afunda. Sem contorno, mancha cinza ou cor de fundo. A passagem leva `duration-standard`.
- **Um traço de progresso só.** Reto ou em círculo: uma linha laranja fina que corre dentro de um sulco mais largo. Parada, a linha é lisa e de uma cor só, também com o círculo cheio. Só enquanto se move ela ganha um degradê, do laranja cheio à metade da força, que corre por ela e some quando assenta. É o único degradê do sistema: botões e superfícies são sempre lisos. Quando o valor muda, a ponta sai devagar, dispara e assenta em 0,7 segundo. Na entrada, o arco anda devagar em volta do mostrador, gira depressa enquanto confirma e fecha o círculo quando abre.
- **O que se gira tem riscos em volta** (`ScrollSelect`). O risco à frente da marca é um sulco, o que ela já passou sobe, e só o da marca é laranja. Enquanto gira, um rastro laranja vem atrás e se apaga. A borda serrilhada e a marca giram; a luz e as sombras ficam paradas. É escolha de valor, não progresso.
- **Quantidade que se ajusta enche um arco** (`ArcSlider`). O traço laranja de sempre corre no sulco em volta do botão, até a bolinha que se arrasta. Os riscos por fora acendem atrás dela, mais fortes perto do valor, e o do valor é mais comprido. O número rola para cima quando aumenta e para baixo quando diminui. Desligado, o arco se recolhe e nada fica laranja.
- **A escolha desliza.** No menu, na árvore, na barra do celular e nos seletores, o sulco é uma peça só que vai da opção antiga à nova. Em peças soltas, como as linhas da lista, a antiga sobe enquanto a nova afunda.
- **Erro abre uma gaveta.** O campo com erro vira a tampa (`shadow-lid`) de uma gaveta afundada em `color-danger-soft`, com o ícone e a mensagem em `color-danger` dentro. A gaveta desce sob o campo, que não sai do lugar, e fecha quando o valor fica certo. É igual em todos os campos, na caixa de seleção e no código. Nada de texto vermelho solto embaixo do campo. A mensagem diz o que fazer.
- **Onde se solta, só o sulco.** A área que recebe arquivos é um sulco, como um campo, sem linha tracejada nem borda. Com um arquivo por perto ela afunda mais um pouco (`shadow-inset-focus`) e o ícone do botão redondo fica laranja; com ele em cima, o texto também muda.
- **Relevo não basta sozinho.** Campo em uso afunda um pouco mais e tem o cursor e o ícone em laranja, caixa vazia é um sulco mais escuro que a base e marcada ganha o sinal em laranja, erro abre uma gaveta com ícone e texto. Quem não vê a sombra ainda precisa achar o controle.
- **Sombra é desfocada, sempre.** Nada de fio de 1px (`box-shadow` com espalhamento, ou `inset` sem desfoque) em canto colorido: em tela 1×, a curva vira degrau. A face do botão é chapada, sem brilho nem sombra por dentro em repouso; quem dá volume é a sombra de fora.
- **Botão não fica em cima de botão.** Se a peça inteira se aperta (uma linha da lista) e há também uma ação (preencher), as duas ficam lado a lado, cada uma solta na base, com 12px entre elas. Dentro da peça ficam só textos, selos e códigos.
- **Ícone de linha é liso.** A letra, o ícone ou a pessoa no começo de uma linha não tem círculo, sulco nem elevação: o relevo é da linha inteira, que é o que se toca. Só a marca grande, sozinha no alto da tela, sobe.
- **Não empilhe relevo do mesmo tipo:** um cartão que sobe não leva outro cartão que sobe dentro. Dentro do que sobe vêm sulcos, e dentro do sulco, um botão.
- **Raios:** `radius-full` no que se toca (botão, campo, seletor, selo, marca); `radius-lg` (24px) em cartões, sulcos e menus; `radius-2xl` (36px) em painéis, diálogos e folhas; `radius-xl` (16px) e `radius-sm` (10px) no que fica dentro de um menu.
- **Espaço:** o relevo precisa de ar. 22px entre painéis, 12px entre sulcos e entre botões, 8px ou mais entre botões de ícone, 14px entre a borda e o texto de uma pílula, `card-padding` (16px) ou mais dentro de cartões, `section-gap` (24px) entre seções. A margem é a mesma dos quatro lados: 28px no diálogo, 24px no aviso. Botão de fechar, texto e ações param na mesma linha. Um contêiner que rola precisa de ao menos 14px de folga dos lados, senão corta a sombra.
- **Altura dos controles:** `control-sm` (30px), `control-md` (36px), `control-lg` (44px). Controles na mesma linha têm a mesma altura. No mobile, `size="lg"` dentro de `.ob-touch`, que liga as medidas de toque.
- **Linhas:** `row-height` (64px) no app, `row-height-compact` (52px) em janelas pequenas, `row-height-touch` (60px) no celular. Campos em lista, e ajustes no celular, usam `row-height-field` (66px).
- Sem gradiente de fundo, sem textura e sem efeito de vidro.

## Movimento e foco

- Curva `ease-out`; `ease-spring` só para o pop do sinal de copiado.
- `duration-instant` em hover e pressão, `duration-quick` em fades, `duration-standard` em menus, `duration-calm` na troca de conteúdo, `duration-slow` na entrada de listas.
- O que entra também sai: menu, popover, dica e etiqueta somem aos poucos, na direção de quem os abriu. A folha e a etapa solta do celular sobem da borda e descem por ela.
- O que troca no lugar não pisca: o ícone novo cresce, a tela nova sobe 12px enquanto aparece.
- **Trocar o tema é um círculo que cresce de onde a pessoa tocou,** com o tema novo, até cobrir a tela: `duration-theme` e `ease-theme`. É igual no site, no app web, no computador e no celular. Se quem troca é o sistema, os dois temas se fundem.
- Um movimento chamativo por componente. Com `prefers-reduced-motion`, só a mudança de estado.
- **Apertar é afundar:** o botão troca a sombra de fora pela de dentro. O mostrador gira enquanto lê e fecha o círculo ao terminar.
- **Foco:** campo de texto em uso não ganha contorno nem sombra mais escura: afunda um pouco, no mesmo tom (`shadow-inset-focus`), com o cursor e o ícone em laranja. Para quem navega com o teclado, botões e linhas têm um anel de `focus-width` em `color-focus`, neutro, 2px para fora (para dentro em linhas de lista); com o mouse ou o toque ele não aparece, nem quando uma janela abre e leva o foco para o primeiro botão. Em menu e lista de opções não há anel: a linha em uso sobe em relevo, com o mouse e com o teclado.
- Tudo o que se faz com o mouse se faz com o teclado: a lista anda com `↑` `↓`, `↵` abre ou preenche, `Esc` fecha.
- **O mostrador** (`Dial`) é a assinatura do sistema: no máximo um por tela, no gesto principal do produto.
- **O ícone de uma permissão acorda** (`PermissionDial`) quando ela é dada: passa de `color-muted` a `color-accent` com um movimento só dele (o sino toca, o alfinete cai, a câmera dispara) e uma luz laranja atrás, que some quando ele para. Negada, é o avesso: ele se cala, em cinza, e um risco o corta e fica; nunca em vermelho, porque negar não é erro. Em repouso o disco é liso, como todo botão. Vale como o mostrador da tela: um só.

## Ícones

- Linha com traço arredondado de 1,9px numa grade de 24, na cor do texto. 16px por padrão, 12px em chevrons, 14px em botões pequenos, 20px em estados vazios.
- `color-muted` em repouso, `color-ink` no hover ou ligado. Cor de estado só dentro de selo ou aviso.
- Categoria tem ícone fixo, em `color-ink`.
- Arquivo tem ícone pela família (`FileItem`): imagem, vídeo, áudio, PDF, texto, planilha, apresentação, compactado, código, chave e folha em branco. Todos em `color-ink`, lisos, sem a sigla escrita: a terminação já está no nome. **Imagem que dá para abrir aparece ela mesma**, no lugar do ícone.
- Todo botão só de ícone tem `aria-label` e tooltip com o mesmo texto.
- Os ícones das prévias são desenhos provisórios nesse traço. O conjunto definitivo ainda não foi escolhido.

## Componentes affectUI

Toda peça de interface começa pelo item affectUI gratuito, na variante clean. Item pago (Pro) não entra na biblioteca: `StatCard`, `TrendChart` e `Calendar` são peças nossas, em `src/indicador.jsx`, `src/grafico.jsx` e `src/calendario.jsx`; `Dropzone`, `FileItem` e `FileUpload` também, em `src/arquivos.jsx`. `PricingTable` também é nossa, em `src/preco.jsx`. Os itens reais estão empacotados em `dist/blipen-ui.js`, no global `window.BlipenUI` (`BlipenUI.Button`, `BlipenUI.TextField`…), e são eles que os cartões da base mostram. No código do produto, instale com `npx shadcn@latest add @affectui/<slug>-clean`: o arquivo cai em `src/components/ui/` e não é editado. A cor e o raio chegam nos itens pelos tokens `--aui-*`, que `blipen-ui.css` aponta para os tokens deste sistema; o relevo, pela seção "Relevo" do mesmo arquivo, que veste cada item dentro de um elemento `.ob`.

| Para | Item affectUI |
|---|---|
| Botões | `button`, `icon-button` |
| Campos | `text-field`, `form-field`, `text-area`, `number-input`, `otp-input`, `tag-input` |
| Escolhas | `checkbox`, `switch`, `segmented-control`, `select`, `toggle-group` |
| Estado | `badge`, `spinner`, `skeleton`, `empty-state`, `notification-stack` |
| Sobreposição | `dialog`, `dropdown-menu`, `popover`, `tooltip` |
| Estrutura | `card`, `separator`, `scroll-area`, `tree-view`, `breadcrumb`, `kbd`, `avatar` |


Os itens affectUI trazem textos fixos em inglês ("Optional", "Show password", "Choose…"). No pacote deste sistema eles já saem no idioma em uso, por `BlipenUI.t`. No código do produto, aplique a mesma tabela de trocas depois de instalar ou atualizar um item.

Três padrões de página usam só classes, com itens affectUI dentro:

- **Escolha em grade** (`.ob-choices` com `.ob-choice`): Cada opção é um botão com a marca do tipo e o nome. Com `.ob-choices--lista`, uma embaixo da outra, e só a lista rola quando são muitas. A que não dá para escolher agora fica plana, com `aria-disabled="true"`, o nome e a marca em `--color-muted` e o motivo na segunda linha; continua recebendo o foco.
- **Ajustes** (`.ob-settings`): seções à esquerda (`.ob-settings__nav`, com `NavItem`) e cartões à direita. Cada linha é `.ob-setrow`: o texto em `.ob-setrow__text` (nome e, embaixo, a explicação em `small`) e o controle em `.ob-setrow__end`. O texto fica com pelo menos 10 vezes o tamanho da letra (140 com a letra normal), ou a palavra mais longa, se for maior; quando não cabe, os botões descem inteiros, no fim da linha, também com a letra normal. Segredo à mostra vai embaixo, em `.ob-setrow__segredo`, na largura da linha, com copiar ao lado; o aviso de copiado, em `.ob-setrow__nota`. Interruptor ocupa a linha inteira, com `placement="end"`.
