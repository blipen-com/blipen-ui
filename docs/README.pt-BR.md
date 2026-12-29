# Blipen UI

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/logo-light.svg">
  <img src="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/logo-dark.svg" width="220" alt="Logo da Blipen UI">
</picture>

[English](../README.md) · **Português**

Os componentes React e as regras visuais de todos os produtos do Blipen. O visual se chama **Relevo**: tudo é da cor do fundo e se separa por luz e sombra, com um laranja como única cor de marca.

**[ui.blipen.com](https://ui.blipen.com)** tem uma página para cada peça, com prévia que funciona, código e propriedades.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/relief-light.pt-BR.png">
  <img src="https://raw.githubusercontent.com/blipen-com/blipen-ui/main/rules/img/relief-dark.pt-BR.png" alt="O que se toca sobe, o que guarda um valor afunda, o que cobre a tela flutua, e o laranja aparece só em detalhes">
</picture>

- Tema escuro e tema claro, com contraste de pelo menos 4,5:1 no texto.
- Textos das peças em português, inglês, espanhol, francês, alemão e italiano.
- Next.js 16 com App Router e React 19: hidratação sem aviso, componentes de servidor e política de segurança com número por pedido.
- Cada página carrega só as peças que usa. Nenhuma dependência além do React.

## Instalar

```bash
npm install --save-exact @blipen-com/ui
```

```tsx
import "@blipen-com/ui/tokens.css";
import "@blipen-com/ui/blipen-ui.css";
import { Button } from "@blipen-com/ui";
```

Ponha a classe `ob` na raiz e pinte o fundo da página com `var(--color-page)`. O tema vem de `data-theme` (`dark` ou `light`) e o idioma, de `lang`, os dois no `<html>`. Precisa de um empacotador e do React 18 ou mais novo; no Next.js, React 19, com o passo a passo em [`docs/nextjs.pt-BR.md`](nextjs.pt-BR.md).

> Antes da 1.0.0, uma versão nova pode quebrar algo. Instale com o número exato e leia o [CHANGELOG](../CHANGELOG.md) antes de subir.

| Endereço | O que é |
| --- | --- |
| `@blipen-com/ui` | Todas as peças, os idiomas e os tipos |
| `@blipen-com/ui/pecas/<Peça>.mjs` | Uma peça só |
| `@blipen-com/ui/servidor.mjs` | Idioma e tema do pedido, para página do servidor |
| `@blipen-com/ui/apoio.mjs` | O traço, o anel e o movimento das peças daqui, para fazer a sua em cima delas |
| `@blipen-com/ui/tokens.css`, `@blipen-com/ui/blipen-ui.css` | O visual |
| `@blipen-com/ui/tokens.json` | Os mesmos tokens, para outras ferramentas |
| `@blipen-com/ui/fonts/*` | A fonte Inter |

Para apps de iPhone e Android em Expo, há uma versão React Native em [`native/`](../native/README.md).

## As regras

| Assunto | Em uma frase |
| --- | --- |
| [Cores](../rules/colors.pt-BR.md) | A base é uma cor só. O laranja marca um detalhe, nunca preenche um botão. |
| [Tipografia](../rules/typography.pt-BR.md) | Inter em tudo. A ênfase vem do peso; o título é grande e apertado. |
| [Espaçamento](../rules/spacing.pt-BR.md) | O relevo precisa de ar: 12px entre botões, 22px entre painéis. |
| [Raio dos cantos](../rules/radius.pt-BR.md) | O que se toca é redondo. Cartão tem 24px; painel e diálogo, 36px. |
| [Sombras](../rules/shadows.pt-BR.md) | O que se toca sobe, o que guarda um valor afunda, o que cobre a tela flutua. |
| [Tamanhos](../rules/sizes.pt-BR.md) | Controles de 30, 36 e 44px. No celular, nada que se toca tem menos de 44px. |
| [Duração e curvas](../rules/motion.pt-BR.md) | Apertar é afundar. O que entra animado também sai animado. |
| [Ícones](../rules/icons.pt-BR.md) | Linha de 1,9px em grade de 24, na cor do texto. |
| [Textos e idiomas](../rules/writing.pt-BR.md) | Frase curta, verbo no botão, seis idiomas. |
| [Componentes](../rules/components.pt-BR.md) | As 96 peças. O foco, o erro e o progresso são iguais em todas. |

Cada página traz a regra e, junto, a tabela com os valores. As tabelas são geradas de [`tokens/tokens.json`](../tokens/tokens.json).

## Princípios

1. **Uma superfície só.** Página, painel, cartão e botão têm a mesma cor; o que muda é a sombra. O que se toca sobe, o que se preenche ou está ligado afunda.
2. **Uma cor de marca; o resto é estado.** O laranja marca a ação principal, o que está ligado e o que está escolhido, sempre num detalhe (rótulo, ícone, ponto, barra), nunca no botão inteiro. As outras cores dizem um estado, sempre com a palavra junto.
3. **Um sistema, todas as superfícies.** A mesma peça no computador, no navegador e no celular. Muda a densidade, não o desenho.
4. **Nenhuma exceção sem o ok de quem cuida da biblioteca.** Efeito, movimento, canto, cor, sombra ou tamanho que não esteja nestas regras não entra, nem quando a referência tem. Da referência vem a ideia; o visual é o daqui. Se parecer que falta algo, pergunte antes, com propostas.

## Como um produto segue estas regras

1. **O que está aqui vale em todos.** O design system do produto aponta para cá: não reescreve a regra nem digita o valor.
2. **O produto acrescenta, nunca contraria.** São dele a marca, os textos, as telas e as peças que só ele tem. Se os dois disserem coisas diferentes, vale o daqui.
3. **Regra nova entra aqui** quando serve a mais de um produto. Se fala de algo que só um tem, fica nele.
4. **Falta algo, ou precisa ser diferente?** Primeiro a proposta e o ok, depois a mudança aqui, e só então o produto.

## Mexer na biblioteca

Montar, testar e publicar: [`docs/contributing.pt-BR.md`](contributing.pt-BR.md). Mudanças de cada versão: [`CHANGELOG.md`](../CHANGELOG.md).

## Licença

[MIT com a Commons Clause](../LICENSE): use em projetos seus ou de clientes, inclusive pagos; não venda a biblioteca. O nome e o símbolo do Blipen não entram na permissão. O que pode, como dar crédito e os avisos de terceiros estão em [`docs/license.pt-BR.md`](license.pt-BR.md).
