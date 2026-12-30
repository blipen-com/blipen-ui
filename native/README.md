# Blipen UI em React Native (Expo)

As peças da Blipen UI para os apps de celular. Têm o mesmo nome, as mesmas propriedades e o mesmo desenho da versão React.
As cores, as medidas, as sombras, os ícones e os textos vêm dos mesmos arquivos dela, por script.

Hoje há 56 das 97 peças. A [tabela](#a-situação-de-cada-peça) diz a situação de cada uma.

- [Pôr em um app](#pôr-em-um-app)
- [Usar](#usar): tema, idiomas, funções do app
- [O que muda em relação à versão React](#o-que-muda-em-relação-à-versão-react)
- [Ver as peças](#ver-as-peças): o app de exemplo
- [Mexer na biblioteca](#mexer-na-biblioteca)

## Pôr em um app

Pede Expo 58, React Native 0.88, iOS 17 ou mais novo e Android 10 (API 29) ou mais novo. Tem código nativo: funciona com
`expo-dev-client` ou em uma compilação própria, e não no Expo Go.

As peças entram por **cópia**. O app fica com os arquivos dentro dele, e a próxima cópia os atualiza.

**1. Copie.** Desta pasta, com o caminho do app:

```bash
node scripts/copia.mjs ../../meu-app
```

O app recebe:

| O quê | Onde |
|---|---|
| As peças | `src/blipen-ui/` |
| Os módulos nativos | `modules/blipen-relevo/` e `modules/blipen-troca-tema/` |
| A fonte Inter, um arquivo por peso | `assets/fonts/Inter-*.ttf` |

Guarde esses arquivos no git do app, mas não os mude lá. Se alguém mudar, a próxima cópia para e diz quais foram, em vez
de apagar. `--por-cima` copia mesmo assim, e `--check` só confere, o que serve para o CI.

**2. Instale o que elas usam.** Dentro do app:

```bash
npx expo install expo-blur expo-build-properties expo-font expo-localization react-native-gesture-handler react-native-reanimated react-native-safe-area-context react-native-svg react-native-worklets
```

O script de cópia avisa se faltar algum. O `expo install` já escreve alguns nomes em `plugins`: no próximo passo, ponha
estas entradas no lugar delas.

**3. Ligue a fonte e as versões mínimas** em `app.config.js` (ou no `app.json`, com os mesmos valores):

```js
const pesos = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
const arquivo = (nome) => `./assets/fonts/Inter-${nome}.ttf`;

module.exports = {
  // …
  userInterfaceStyle: 'automatic',
  plugins: [
    ['expo-build-properties', { ios: { deploymentTarget: '17.0' }, android: { minSdkVersion: 29 } }],
    ['expo-localization', { supportedLocales: ['pt-BR', 'en', 'es', 'fr', 'de', 'it'] }],
    ['expo-font', {
      ios: { fonts: Object.values(pesos).map(arquivo) },
      android: {
        fonts: [{
          fontFamily: 'Inter',
          fontDefinitions: Object.entries(pesos).map(([peso, nome]) => ({ path: arquivo(nome), weight: Number(peso) })),
        }],
      },
    }],
  ],
};
```

O Android 10 é o primeiro em que o React Native desenha a sombra de dentro, que é metade do Relevo.

**4. Compile de novo.** Os módulos nativos são achados sozinhos em `modules/`:

```bash
npx expo prebuild
```

```bash
npx expo run:ios
```

## Usar

```tsx
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context';
import { BlipenUI, Button } from './src/blipen-ui';

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <BlipenUI>
        <Button onClick={() => {}}>Salvar</Button>
      </BlipenUI>
    </SafeAreaProvider>
  );
}
```

`BlipenUI` fica uma vez só, em volta do app inteiro. Para trazer uma peça sozinha: `./src/blipen-ui/pecas/Button`.

### Tema

Sem nada, as peças seguem o aparelho. Para guardar a escolha da pessoa:

```tsx
<BlipenUI preferencia={guardada} aoMudarTema={guarda}>
```

`preferencia` é `'light'`, `'dark'` ou `'system'`. As peças não gravam nada: guardar é do app.

- `ThemeSwitch` já troca o tema, com o círculo que cresce a partir dela.
- Em uma tela de ajustes, `useTema().muda('dark')`. Com um segundo valor, `{ x, y }`, o círculo cresce daquele ponto.
- `useTema().cor` traz as cores do tema em uso, e `useCorAnimada('page', 'backgroundColor')`, uma cor que acompanha a troca.
  Ponha essa no fundo das suas telas.
- Dentro de um diálogo seu, ponha `<Base>` em volta das peças. No escuro, ele é um degrau mais claro, e elas ficam da mesma cor.

### Idiomas

Português, inglês, espanhol, francês, alemão e italiano vêm prontos. Sem `locale`, vale o idioma do aparelho; se as peças
não o falarem, inglês. As funções são as da versão React: `t`, `setLocale`, `getLocale`, `getLocales`, `matchLocale`,
`formatNumber`, `isRtl` e `useLocale`.

Os textos do app entram pela mesma porta, sem mudar a cópia:

```ts
addMessages('pt-BR', { 'app.itens': { one: '{count} item', other: '{count} itens' } });
```

```tsx
const { t } = useTextos();
t('app.itens', { count: 3 }); // 3 itens
```

Dentro de um componente use `useTextos()`: com o `t` importado, a tela não é refeita quando o idioma muda.

### O que as peças pedem ao app

```tsx
const funcoes = { copiar, aoUsar }; // fora do componente, ou com useMemo
<BlipenUI funcoes={funcoes}>
```

| Função | Para quê | Sem ela |
|---|---|---|
| `copiar(texto)` | O botão de copiar do `TextField` e o de copiar o link do `PostCard`. O app decide como copiar e por quanto tempo | O botão não aparece |
| `aoUsar()` | Avisa a cada toque, letra ou arrasto. Serve a quem conta o tempo parado | Nada |

### Retorno tátil

As peças respondem na mão. O botão é uma tecla: uma batida firme ao afundar e outra, leve, ao subir. O que fica selecionado
depois do toque bate **uma vez só**.

| Quem | O que se sente |
|---|---|
| `Button`, `IconButton` e os botões de dentro das peças | Uma batida ao afundar, outra ao subir. O principal e o que apaga são mais firmes |
| O que fica selecionado: `Switch`, `Checkbox`, `ThemeSwitch`, `SegmentedControl`, `Select`, `Calendar`, `PersonPicker`, `WalletCard`, `FlowChart`, `ShareChart`, `ActionButton`, os botões da `CallPanel`, o de curtir e o de comentários do `PostCard`, e `Button` com `aria-pressed` ou `IconButton` com `pressed` | Uma batida, quando o toque vale |
| `NavItem`, `TabItem`, linhas e menus | Uma batida leve, ao soltar |
| Arrastar de um passo a outro: `ScrollSelect`, `TimeRange`, `ReorderList`, `RowActions`, `WalletCard`, `FlowChart` e `SegmentedControl` | Uma batida pequena a cada passo |
| Uma lista com `ScrollRuler` | Uma batida pequena a cada risco: ao arrastar a régua e ao rolar a lista, com o dedo e no embalo |
| `HoldButton` | Cresce conforme o disco anda, e no fim diz se deu certo |
| Uma ação que falhou, em `ActionButton` e `HoldButton` | A batida de erro do aparelho |

As opções soltas do `SegmentedControl` (`buttons`), quando rolam, batem a cada opção que avança, com o dedo e no embalo. A fileira
que anda sozinha, porque a pessoa tocou em uma opção, não bate, nem ao puxar além da ponta.

A lista com régua não bate quando anda sozinha, como ao voltar ao começo, nem ao puxar além da ponta. A curta, que não mostra a régua,
também não. Nas outras listas, rolar não bate.

Rolar a tela com o dedo em cima de um botão não bate, e uma peça desligada ou ocupada também não. Acionado pelo leitor de tela ou
pelo teclado, sem o dedo, o botão dá só a batida de afundar. O `ColorPicker` não bate,
porque a cor muda sem passos.

São os padrões do iPhone e do Android: não pedem permissão e se calam sozinhos quando a pessoa desliga a vibração do toque no
aparelho. No Android, a força é a do sistema. Para dar a escolha também no app:

```tsx
<BlipenUI retornoTatil={ligado}>
```

O simulador do iPhone não vibra: confira em um aparelho.

### Os módulos nativos

| Módulo | O que faz | Sem ele |
|---|---|---|
| `blipen-relevo` | Desenha o relevo de uma linha uma vez e usa a mesma imagem nas outras. É o que deixa uma lista longa rolar lisa, com `RelevoParado` | A sombra é a comum, mais lenta em listas longas |
| `blipen-toque` | O retorno tátil | Nada vibra |
| `blipen-troca-tema` | O círculo da troca de tema. A imagem da tela fica só na memória | Os dois temas se fundem |

## O que muda em relação à versão React

**Em todas**

- `onClick` e `onChange` continuam com esses nomes. `onChange` entrega o valor, e não o evento.
- `className` e `inputClassName` não existem. Use `style`, para margem e largura.
- O texto de dentro de uma peça é `string`, e não um elemento.
- Um ícone recebe a cor por `color`, porque no React Native ele não herda a do texto.
- "Reduzir movimento" e o tamanho de letra do aparelho valem sozinhos. Até 200%, as peças crescem ou quebram linha.
- Idiomas da direita para a esquerda: o app liga com `I18nManager`, e precisa reabrir.

**Peça por peça**

| Peça | Diferença |
|---|---|
| `ActionButton` | `children`, `busyLabel` e `doneLabel` são texto. O Desfazer se abre pela largura dele. Com letra grande e o Desfazer ao lado, a letra cresce até onde a palavra mais longa ainda cabe inteira |
| `AmountField` | O teclado é o de números do aparelho. O cursor não aparece: quem mostra que o campo está em uso é a marca laranja, como na versão React. Não há `name`, `id` nem `ref` |
| `Avatar` | `color` pinta o desenho do agente |
| `Calendar` | A data e a agenda entram só com opacidade e deslocamento, sem o borrão. Não há as setas do teclado para andar pelos dias: cada dia é um botão. Com letra maior que 130%, um compromisso quebra linha em vez de ser cortado; o número grande não cresce, e os dias crescem até caber no disco |
| `CallPanel` | A chamada, o som e o microfone são do app: a peça mostra a fase e avisa o toque |
| `Checkbox`, `Switch` | `checked`, `defaultChecked`, `onChange(checked)`. Não há `name` nem `value`, porque não há formulário |
| `CodeScanner` | A câmera entra como `children`: ponha a do app, que ocupa o visor. Não há `stream`. Quem lê o código e pede a permissão é o app |
| `ColorPicker` | O anel de tons é pintado em fatias, porque aqui não há degradê em volta de um centro. Muda com o dedo ou pelo leitor de tela, um passo por vez |
| `Conversation` | O campo é um `TextInput`: aceita as propriedades dele, e a tecla de enviar do teclado envia sem fechá-lo. As mensagens entram sem o borrão. A lista é montada inteira: serve a uma conversa, e não a um histórico de milhares de mensagens. Para ela ocupar a tela, dê `style={{ flex: 1 }}` |
| `DayList` | Com letra grande, a coluna da hora cresce até um limite, e o valor vai para baixo do nome |
| `DayStrip` | A hora cresce com a letra até caber na coluna. As unidades ("50 min") vêm da biblioteca, porque o iPhone as escreve errado |
| `DockBar` | Fecha ao tocar fora dela e com o voltar do Android. Com `Paginas`, ponha-a fora delas, para ficar parada |
| `EmptyState` | O leitor de tela não o anuncia quando ele aparece no meio do uso. Se for importante, anuncie no app |
| `Button` | `aria-expanded` diz ao leitor de tela se está aberto o que o botão abre |
| `FeatureGrid` | Os azulejos viram uma lista onde três não cabem, e com letra grande isso chega antes. No iPhone uma palavra longa não recebe hífen |
| `FormField` | `children` é um controle só, que recebe o nome e `disabled`, ou uma função que os recebe: `{(controle) => <Grupo {...controle} />}`. O asterisco de `required` só aparece: o React Native não tem como dizer "obrigatório" ao leitor de tela |
| `HoldButton` | `children`, `busyLabel` e `doneLabel` são texto. Arrasta-se o disco até o fim; tocar ou segurar só explica o gesto. Com o leitor de tela ou um teclado físico, o primeiro toque pergunta e o segundo faz. Se o app for para trás de outro, ele solta |
| `IconButton` | `color` muda a cor do ícone. `espelhado` vira só o ícone, para um lado usar o desenho do outro |
| `ItemMark` | `parada`: em uma lista longa, sem cor animada. `color`: a cor do ícone ou da inicial. `src` e `picture` aceitam também um `require`. `onError`: a imagem não abriu, para trocar pela inicial |
| `NavItem` | Cada linha é uma peça solta, como na versão React no celular, e o sulco não desliza de uma para outra. Ponha as linhas dentro de `Acoes`. `count` aceita um texto. Com letra maior que a comum, o que não cabe quebra |
| `LocaleRoot` | Ao trocar o idioma, refaz os textos sem desmontar a tela. O que já foi digitado fica |
| `LoadMore` | O botão tem sempre a altura de toque. Os avisos são falados pela peça, no iPhone e no Android. Em uma lista longa (`FlatList`, `FlashList`), ponha-a no rodapé: `ListFooterComponent` |
| `Notice` | `children` e `note` são texto. No iPhone o aviso é anunciado pela peça, quando aparece ou quando a frase muda. Um hífen opcional (`\u00AD`) diz onde uma palavra longa pode ser partida, também no Android. Lá, o texto que traz um pode ter outra palavra partida com hífen; os outros, não |
| `OtpInput` | Uma caixa de texto só por trás das casas. O código que chega por SMS é sugerido pelo teclado |
| `PersonPicker` | `onChange` recebe um `id` de texto. Com letra maior, cada pessoa fica mais larga e a fila rola antes |
| `PostCard` | O botão do link só aparece com `funcoes.copiar`. Um arquivo com `href` abre pelo sistema; sem ele, chama `onOpenFile`. A foto aberta fica por cima do app inteiro. A tela em volta precisa rolar o campo para cima do teclado: a `Tela` com `escreve` já faz isso |
| `QrCode` | Em um espaço mais estreito que ele, o código não encolhe sozinho: passe um `size` menor |
| `Receipt` | O botão de copiar só aparece com `funcoes.copiar`. Ao trocar a tela por ele, leve o foco do leitor de tela até o `ref`, que é o alto do papel. Não há `aria-label` |
| `ReorderList` | Arrasta-se pela alça. No leitor de tela, ela sobe e desce a linha, um lugar por vez |
| `RowActions` | Deslizar é com o dedo. No leitor de tela, as ações ficam no menu de ações da linha |
| `ScrollRuler` | Não há `target`: `useScrollRuler()` liga a lista à régua. Ponha `{...regua.list}` na lista (`FlatList`, `FlashList` ou `ScrollView`), `link={regua}` na régua e, em `onScrollTo`, a rolagem na hora. Se a tela já usa um desses avisos, chame o de `regua.list` dentro do seu. A régua não tem altura própria: dê `top` e `bottom`, ou uma altura. Com o leitor de tela, cada passo é um risco |
| `ScrollSelect` | Gira só com o dedo ou pelo leitor de tela, um passo por vez: não há roda do mouse nem setas. Só o botão serrilhado recebe o dedo, e o que começa nele não rola a tela; nos riscos em volta, ela rola. A sombra da borda serrilhada é a de um círculo. Não há `name`, `id` nem `ref` |
| `SegmentedControl` | Os três `size` têm a mesma altura, como na versão React em tela de toque. Não há `aria-labelledby`: use `aria-label` |
| `Select` | Abre por cima de tudo, inclusive da `TabBar`. O botão voltar do Android fecha. Não há `name`, `required`, `id` nem `ref` |
| `SendFlight` | Não há `data-flight`: o `AmountField` e o `PersonPicker` já são as pontas, e `FlightPoint` faz de qualquer conteúdo do app uma delas. Veja abaixo |
| `Separator` | É sempre decorativo: não há `decorative` |
| `StepDialog` | Na versão React é só CSS. Aqui é um componente: veja abaixo |
| `TabItem` | Fica dentro de `TabBar`, que na versão React é só CSS. Para a página deslizar de lado ao trocar de aba, use `Paginas` ou, com o `expo-router`, `useAbasDeLado`: veja abaixo |
| `TagInput` | `sameTag(a, b)` diz quando duas são a mesma. `onDraftChange(texto)` avisa o que está escrito e ainda não virou etiqueta: quem salva sem tirar o foco do campo precisa disso. A etiqueta tirada sai na hora, sem encolher, e a caixa cresce com elas, sem rolar por dentro |
| `TextArea` | Cresce até `maxRows` e depois rola. O botão de mais espaço é o mesmo. A pessoa não puxa o canto |
| `TextField` | No Android, sem foco, mostra o começo de um texto que não cabe. Os três `size` têm 50 de altura, como na versão React em tela de toque. `type="password"` volta a ocultar quando o campo perde o foco ou o app sai da tela |
| `ThemeSwitch` | Troca o tema sozinha e só depois chama `onChange`. Não há `egg` |
| `TimeRange` | Anda com o dedo ou pelo leitor de tela, um passo por vez: não há setas do teclado |
| `VoiceDial`, `VoiceBar` | As palavras entram uma a uma só com opacidade, sem o borrão. Quem ouve, fala e pede o microfone é o app; `level` como função é lida a cada quadro, sem refazer a tela |
| `WalletCard` | O cartão não se inclina com o mouse. `brand` é o desenho que o app der: a biblioteca não traz logotipo de bandeira |

**`SendFlight`**: o fio que liga o valor a quem o recebe

```tsx
<SendFlight active={enviado} onEnd={() => setTela('comprovante')} style={{ gap: 24 }}>
  <PersonPicker … />
  <AmountField … />
  <HoldButton onConfirm={async () => { await envia(); setEnviado(true); }}>Arrastar para enviar</HoldButton>
</SendFlight>
```

Só ponha `active` depois que o envio deu certo. Se no lugar das duas peças houver outra coisa, diga quais são as pontas:

```tsx
<FlightPoint side="to"><MeuContato /></FlightPoint>
<FlightPoint side="from"><Texto>R$ 260,00</Texto></FlightPoint>
```

Sem uma das pontas, ou com menos movimento, `onArrive` e `onEnd` são chamados na hora.

**`StepDialog`**

```tsx
{etapa !== 'fechada' && (
  <StepDialog aria-label="Convidar alguém" passo={passo} saindo={etapa === 'saindo'} onSaiu={() => setEtapa('fechada')}>
    …
  </StepDialog>
)}
```

`passo` é um texto que dá nome ao passo mostrado: quando ele muda, o teclado fecha e o diálogo volta ao começo.
Para fechar, ponha `saindo` e só o tire da tela em `onSaiu`: é o tempo de ele descer. Ele ocupa o espaço de quem o contém,
então deixe-o por último na tela. Tocar fora não fecha.

Em volta da tela de trás, ponha o `AtrasDoVeu`, com o mesmo `veu`. Ele borra a tela no Android, a esconde do leitor de tela e
impede que ela receba o que se digita em um teclado físico. No iPhone quem borra é o diálogo.

```tsx
const veu = useSharedValue(0); // do react-native-reanimated

<AtrasDoVeu veu={veu} coberta={aberto}>
  <MinhaTela />
</AtrasDoVeu>
{aberto && <StepDialog veu={veu} …>…</StepDialog>}
```

Um campo feito pelo app também precisa respeitar isso: `editable={useAoAlcance()}`.

**`Folha`**: a folha que sobe de baixo (`.ob-sheet`, na versão React)

```tsx
<Folha aberta={aberta} veu={veu} alto={<Titulo />} apoio={<Explicacao />} onFechar={fecha}>
  …
</Folha>
```

Fica sempre montada, por último na tela, com o `AtrasDoVeu` em volta do resto. `alto` fica parado e serve para arrastar, como a
barra: não ponha botões nele. `apoio` é um texto embaixo; a partir de 150% de letra ele rola com a lista. Os vãos do alto são do app.
Tocar no véu, arrastar e o voltar do Android chamam `onFechar`, e é o app que muda `aberta`. Passe sempre a mesma função, com
`useCallback`. Com um campo dentro, ela sobe com o teclado.

**`Tela`**: uma tela que rola, com o topo do celular (`.ob-topo`)

```tsx
<Tela titulo="Arquivos" vao={16} respiro={16} barra={<TabBar>…</TabBar>}>…</Tela>
<Tela titulo="Contrato" legenda="Editando" voltar={{ nome: 'Voltar', onClick: volta }} vao={24} escreve>…</Tela>
```

- Sem `voltar`, é uma primeira tela, com o título grande. O topo prende ao rolar, e o conteúdo passa por baixo.
- `escreve` é para telas com campos: o campo em uso, e o aviso dele, ficam sempre acima do teclado.
- `acoes` são os botões do fim do topo; diga a largura deles em `larguraDasAcoes`.
- `barra` recolhe sozinha ao rolar, se a tela estiver dentro de `Abas`.
- Para montar outra tela, as partes vêm soltas: `useTopo`, `Topo`, `TituloDoTopo` e `useCampoAVista`.

**`TabBar`**

```tsx
<Abas current={0}>
  <MinhaTela />
  <TabBar>
    <TabItem icon="bolt" label="Início" current onClick={…} />
    …
  </TabBar>
</Abas>
```

Ela flutua sobre a tela: no fim da rolagem, deixe `ALTURA_DA_BARRA` mais a margem de baixo do aparelho. `Abas` é opcional
e serve para recolher a barra ao rolar, com `useAbas()?.recua(true)`. A `Tela` já faz isso.

**`Paginas`**: ao trocar de aba, a página vai de lado

```tsx
<Abas current={aba}>
  <Paginas current={aba}>
    <Inicio />
    <Avisos />
    <Ajustes />
  </Paginas>
  <TabBar>…</TabBar>
</Abas>
```

- Uma página por aba, na mesma ordem. A nova entra pelo lado da aba tocada e a anterior sai pelo outro, no tempo e na curva
  do sulco. Tocar em outra aba no meio do caminho continua de onde a página está.
- A `TabBar` pode ficar fora, como acima, ou dentro de cada página, em `barra` da `Tela`: nos dois casos ela não sai do lugar.
- Só a página aberta fica montada, como na versão React. O que precisa durar entre uma visita e outra fica no app.
- Com "Reduzir movimento", a troca é na hora.

Com as abas do `expo-router`, quem guarda e troca as telas é ele. O mesmo movimento entra por `screenOptions`:

```tsx
import { Tabs } from 'expo-router/js-tabs';

<Abas current={atual}>
  <Tabs screenOptions={{ headerShown: false, ...useAbasDeLado() }} tabBar={() => <TabBar>…</TabBar>}>…</Tabs>
</Abas>
```

Ali a barra vai em `tabBar`, e não dentro de cada tela: dentro, ela andaria junto. E um toque em outra aba no meio do caminho
tira na hora a tela que ainda saía.

**`useTelasDeLado`**: abrir uma tela por cima e voltar

```tsx
import { Stack } from 'expo-router';

<Stack screenOptions={{ headerShown: false, ...useTelasDeLado() }} />
```

- A tela nova vem da direita e cobre a anterior, que recua um pouco; voltar faz o contrário. Quem anda é a pilha nativa, com a
  tela de baixo viva: ela volta na mesma posição da rolagem.
- No iPhone, o movimento e o gesto de voltar pela borda são os do sistema. No Android, o desenho é o mesmo.
- A `TabBar` que está dentro da tela de baixo é coberta junto com ela.
- Com "Reduzir movimento", a tela abre e volta na hora.

## Ver as peças

`exemplo/` é um app Expo com todas as peças e estados, e com a troca de tema, de idioma e de tamanho de letra.

```bash
cd exemplo && yarn install
```

```bash
yarn ios
```

```bash
yarn android
```

Ele usa a própria cópia, refeita a cada `yarn start`: assim também prova o script. Usa a porta 8097.
Um link abre o ponto que se quer conferir:

```bash
xcrun simctl openurl booted "blipenui://ver?tela=campos&tema=dark&idioma=de&letra=2&rola=600"
```

`tela` é `acoes`, `campos`, `escolhas`, `assistente`, `apps` ou `dados`, ou uma tela inteira, `lista` ou `ficha`; `letra` é `1`, `1.3` ou `2`; `etapa=1` abre o
`StepDialog`, e `folha=1`, a `Folha`. Trocar a letra com o app aberto é um truque do exemplo: no iPhone, um campo já usado pode ficar
com a letra antiga. Se isso acontecer, abra o app de novo.

## Mexer na biblioteca

| Comando | O que faz |
|---|---|
| `yarn gera` | Lê de novo cores, medidas, ícones, textos e fonte da Blipen UI |
| `yarn confere` | Diz se algo mudou na Blipen UI e ainda não veio para cá |
| `yarn verify` | Confere, e roda tipos, lint e testes |
| `yarn copia <app>` | Leva para um app |

- `src/base/tokens.ts`, `pecas.ts`, `icones.ts`, `qr.ts`, `src/idiomas/textos.ts` e `fonts/` são **gerados**. Não mexa neles: mude a
  Blipen UI e rode `yarn gera`. Se um nome sumir do CSS, o script para e diz qual.
- Cor e medida só entram por esses arquivos. O lint recusa uma cor escrita em uma peça.
- `src/pecas/` tem uma peça por arquivo. `src/interno/` tem o que elas dividem, como o relevo, o toque e a gaveta de erro.

## A situação de cada peça

**Pronta**: está aqui. **Falta**: ainda não foi feita em React Native.

| Peça | Situação | Peça | Situação |
|---|---|---|---|
| ActionButton | **Pronta** | NumberInput | Falta |
| AlertDialog | Falta | OtpInput | **Pronta** |
| AmountField | **Pronta** | PeriodPicker | Falta |
| ArcSlider | Falta | PermissionDial | Falta |
| AskBar | Falta | PermissionFlow | Falta |
| Avatar | **Pronta** | PermissionRow | Falta |
| AvatarGroup | Falta | PersonPicker | **Pronta** |
| Badge | **Pronta** | Popover | Falta |
| BlipenMark | **Pronta** | PostCard | **Pronta** |
| Breadcrumb | Falta | PricingTable | Falta |
| Button | **Pronta** | ProgressBar | **Pronta** |
| Calendar | **Pronta** | ProgressTracker | Falta |
| CallPanel | **Pronta** | QrCode | **Pronta** |
| Card | Falta | RankBars | Falta |
| CardContent | Falta | Receipt | **Pronta** |
| CardFooter | Falta | ReliefText | Falta |
| CardHeader | Falta | ReorderList | **Pronta** |
| Checkbox | **Pronta** | RowActions | **Pronta** |
| CodeBlock | Falta | ScrollArea | Falta |
| CodeScanner | **Pronta** | ScrollRuler | **Pronta** |
| ColorPicker | **Pronta** | ScrollSelect | **Pronta** |
| Conversation | **Pronta** | SegmentedControl | **Pronta** |
| DayList | **Pronta** | Select | **Pronta** |
| DayStrip | **Pronta** | SendFlight | **Pronta** |
| Dial | **Pronta** | Separator | **Pronta** |
| Dialog | Falta | ShareChart | **Pronta** |
| DockBar | **Pronta** | Skeleton | Falta |
| DropdownMenu | Falta | Spinner | **Pronta** |
| Dropzone | Falta | StageFunnel | Falta |
| EmptyState | **Pronta** | StatCard | Falta |
| FeatureGrid | **Pronta** | StepDialog | **Pronta** |
| FileItem | Falta | StepDots | Falta |
| FileUpload | Falta | Switch | **Pronta** |
| FlowChart | **Pronta** | TabItem | **Pronta** |
| FormField | **Pronta** | TagInput | **Pronta** |
| GoalGauge | Falta | TextArea | **Pronta** |
| HoldButton | **Pronta** | TextField | **Pronta** |
| Icon | **Pronta** | ThemeSwitch | **Pronta** |
| IconButton | **Pronta** | TimedRequest | **Pronta** |
| ItemMark | **Pronta** | TimeRange | **Pronta** |
| Kbd | Falta | ToggleGroup | Falta |
| Keypad | Falta | Tooltip | Falta |
| LitText | Falta | TreeView | Falta |
| Loading | Falta | TrendChart | Falta |
| LoadMore | **Pronta** | VoiceBar | **Pronta** |
| LocaleRoot | **Pronta** | VoiceDial | **Pronta** |
| NavItem | **Pronta** | WalletCard | **Pronta** |
| Notice | **Pronta** | WaterSurface | Falta |
| NotificationStack | Falta |  |  |
