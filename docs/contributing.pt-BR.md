# Trabalhar na biblioteca

[English](contributing.md) · **Português**

`npm install` e depois `npm run build` montam `dist/`, que fica no git; `npm run check` confere se está em dia.

- `src/`: as peças. `itens/` são os itens da affectUI, sem edição; `pecas.jsx` os veste com o Relevo e acrescenta as peças da casa. `indicador.jsx`, `grafico.jsx`, `calendario.jsx`, `arquivos.jsx`, `preco.jsx`, `teclado.jsx`, `roda.jsx`, `regua.jsx`, `arco.jsx`, `meta.jsx`, `ranking.jsx`, `funil.jsx`, `pedido.jsx`, `periodo.jsx`, `voz.jsx`, `conversa.jsx`, `dia.jsx`, `acao.jsx`, `incluido.jsx`, `aviso.jsx`, `mais.jsx`, `segurar.jsx`, `valor.jsx`, `pessoa.jsx`, `recibo.jsx`, `viagem.jsx`, `agua.jsx`, `letras.jsx`, `acende.jsx`, `codigo.jsx`, `qr.js`, `doca.jsx`, `linhas.jsx`, `dias.jsx`, `chamada.jsx`, `prazo.jsx`, `horario.jsx`, `ordem.jsx`, `mural.jsx`, `leitor.jsx`, `carteira.jsx`, `partes.jsx`, `fluxo.jsx` e `cor.jsx` são peças escritas aqui, sem item da affectUI por baixo.
- `native/`: a versão React Native, para apps de iPhone e Android em Expo. Entra no app por cópia e não vai no pacote do npm: ver [`native/README.md`](../native/README.md).
- `css/`, `tokens/` e `fonts/`: o visual. `types/`: os tipos.
- `npm test`: tipos e desenho no servidor. Em `exemplos/next`, `npm install`, `npx playwright install chromium` e `npm run verify` instalam o pacote montado e conferem, no navegador, a hidratação, o visual, o tema, o idioma, a política de segurança e o peso.

## Documentação

- `README.md`, `docs/` e `rules/` têm uma página em inglês e outra em português, com `.pt-BR` no nome. O README em português fica em `docs/`: com dois na raiz, o npm pode mostrar o errado. Mudou uma, mude a outra: `npm test` compara as duas.
- As tabelas de `rules/` e as amostras de cor são geradas por `npm run build`. O valor e o texto em português vêm de `tokens/tokens.json`; o texto em inglês, de `tokens/usage.en.json`. Peça nova entra em um grupo em `build/regras.mjs`.
- As figuras de `rules/img/` são feitas com as peças de verdade. Refaça com `node build/imagens.mjs` quando o visual mudar; ele usa o Playwright de `exemplos/next`.
- A documentação de cada peça, a do React Native e o `CHANGELOG.md` estão só em português.

## Itens da affectUI

**Peça nova é escrita aqui, do zero.** Não parte de um item da affectUI, nem dos gratuitos, e nenhum item novo de lá entra na biblioteca.

As peças da tabela abaixo ainda usam um item gratuito da affectUI, na variante clean, e continuam assim. Uma delas só é refeita quando houver motivo: um defeito, um visual que não encaixa ou peso demais. Nesse caso:

- Escreva a partir de uma descrição do que a peça faz, sem consultar o código do item. Editar o código dele não basta: a peça continuaria sendo dele.
- Mantenha o nome, as propriedades, o teclado, o foco e o leitor de tela.
- Na mesma entrega, apague o arquivo de `src/itens/`, o nome dela na tabela e a linha dela em `THIRD_PARTY_NOTICES.md`.

A cor e o raio chegam nos itens pelos tokens `--aui-*`, que `blipen-ui.css` aponta para os tokens daqui; o relevo, pela seção "Relevo" do mesmo arquivo, que veste cada item dentro de um elemento `.ob`. Os textos fixos em inglês dos itens são trocados na montagem por `build/i18n-patch.mjs`.

| Para | Item affectUI |
| --- | --- |
| Botões | `button`, `icon-button` |
| Campos | `text-field`, `form-field`, `text-area`, `number-input`, `otp-input`, `tag-input` |
| Escolhas | `checkbox`, `switch`, `segmented-control`, `toggle-group` |
| Estado | `badge`, `skeleton`, `empty-state`, `notification-stack`, `progress-tracker` |
| Sobreposição | `dialog`, `dropdown-menu`, `popover`, `tooltip` |
| Estrutura | `card`, `separator`, `scroll-area`, `tree-view`, `breadcrumb`, `kbd`, `avatar`, `code-block` |

## Publicar uma versão

**Todo envio para `main` publica no npm.** O fluxo `publicar.yml` roda todos os testes e, se passarem, escolhe o número, escreve a entrada no `CHANGELOG.md`, cria a etiqueta e publica, sem chave guardada. Leva alguns minutos.

- **Número:** sobe o último dígito sozinho (0.1.0 → 0.1.1). Para outro número, como em uma mudança que quebra algo, rode antes `npm version <número> --no-git-tag-version` e envie junto.
- **Lista de mudanças:** usa os títulos dos commits. Para escrever à mão, ponha a entrada `## <número>` no `CHANGELOG.md` antes de enviar.
- **Enviar sem publicar:** ponha `[skip ci]` na mensagem do último commit do envio. Os testes também não rodam.
- **Depois de cada publicação,** rode `git pull`: o fluxo grava o número na `main`.
- **Um teste falhou:** nada é publicado. Corrija e envie de novo.



---

[Blipen UI](README.pt-BR.md)
