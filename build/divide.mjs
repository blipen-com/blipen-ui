// Divide a versão React em um arquivo por peça, para um projeto carregar só o que usa.
// A fonte continua em src/: cada declaração de src/pecas.jsx vira um módulo, com os imports que ela usa de verdade.
//
//   blipen-ui.mjs         só repassa os nomes. Sem "use client": uma página do servidor alcança cada peça sozinha
//   pecas/<Nome>.mjs      uma peça
//   servidor.mjs          idioma e tema do pedido, para página do servidor e proxy.ts
//   apoio.mjs             o traço, o anel e o movimento das peças, para quem faz uma peça de produto em cima da lib
//   itens/<item>.mjs      os itens affectUI, já com os textos trocados
//   interno/<parte>.mjs   idiomas, ícones, traço, ajudantes e os comportamentos da página (dica, foco, saída, folha, etapa, aba)
import fs from "node:fs"; import path from "node:path";
import { PATCHES, patchSource } from "./i18n-patch.mjs";

const COMPORTAMENTOS = ["movimento.js", "dica.js", "foco.js", "folha.js", "aba.js", "etapa.js"];
const INTERNOS = { ...Object.fromEntries(COMPORTAMENTOS.map((f) => [f, f.replace(".js", "")])), "traco.js": "traco", "pagina.js": "pagina", "icons.jsx": "icones", "i18n.jsx": "idiomas", "select.jsx": "select", "filtros.jsx": "filtros", "indicador.jsx": "indicador", "medida.js": "medida", "preco.jsx": "preco", "giro.js": "giro", "roda.jsx": "roda", "regua.jsx": "regua", "arco.jsx": "arco", "teclado.jsx": "teclado", "grafico.jsx": "grafico", "arquivos.jsx": "arquivos", "calendario.jsx": "calendario", "corre.js": "corre", "meta.jsx": "meta", "ranking.jsx": "ranking", "funil.jsx": "funil", "pedido.jsx": "pedido", "periodo.jsx": "periodo", "miudos.jsx": "miudos", "voz.jsx": "voz", "conversa.jsx": "conversa", "dia.jsx": "dia", "acao.jsx": "acao", "incluido.jsx": "incluido", "aviso.jsx": "aviso", "mais.jsx": "mais", "segurar.jsx": "segurar", "valor.jsx": "valor", "pessoa.jsx": "pessoa", "recibo.jsx": "recibo", "viagem.jsx": "viagem", "agua.jsx": "agua", "letras.jsx": "letras", "acende.jsx": "acende", "codigo.jsx": "codigo", "qr.js": "qr", "gesto.jsx": "gesto", "doca.jsx": "doca", "linhas.jsx": "linhas", "dias.jsx": "dias", "chamada.jsx": "chamada", "prazo.jsx": "prazo", "horario.jsx": "horario", "ordem.jsx": "ordem", "mural.jsx": "mural", "leitor.jsx": "leitor", "carteira.jsx": "carteira", "partes.jsx": "partes", "fluxo.jsx": "fluxo", "cor.jsx": "cor" };
const aviso = "// Gerado por `npm run build` na blipen-ui. Não edite aqui.\n";

export function divide({ esbuild, ts, raiz }) {
  const le = (f) => fs.readFileSync(path.join(raiz, f), "utf8"), saida = new Map();
  const js = (fonte, loader) => esbuild.transformSync(fonte, { loader, jsx: "automatic", target: "es2020", define: { "process.env.NODE_ENV": '"production"' }, legalComments: "none", charset: "utf8" }).code;
  const arvore = (codigo) => ts.createSourceFile("x.js", codigo, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
  // para onde aponta um import da fonte, visto da pasta `de` (pecas, itens ou interno)
  const alvo = (spec) => {
    if (/^react(-dom)?(\/|$)/.test(spec)) return spec;
    if (spec.startsWith("@ui/")) return `../itens/${spec.slice(4).replace(/-clean$/, "")}.mjs`;
    const nome = INTERNOS[spec.replace(/^\.\//, "")];
    if (!nome) throw new Error(`divide: não sei para onde vai o import "${spec}". Acrescente em INTERNOS, em build/divide.mjs.`);
    return `../interno/${nome}.mjs`;
  };
  const troca = (codigo) => { // reescreve os endereços dos imports, de trás para a frente
    let s = codigo;
    for (const n of [...arvore(codigo).statements].reverse()) if (n.moduleSpecifier?.text === "./pecas.jsx") { // uma peça feita com outra da casa: cada nome vem do arquivo dele
      s = s.slice(0, n.getStart()) + n.importClause.namedBindings.elements.map((e) => `import { ${e.getText()} } from "../pecas/${(e.propertyName ?? e.name).text}.mjs";`).join("\n") + s.slice(n.end);
    } else if (n.moduleSpecifier) s = s.slice(0, n.moduleSpecifier.getStart()) + JSON.stringify(alvo(n.moduleSpecifier.text)) + s.slice(n.moduleSpecifier.end);
    return s;
  };
  const exportados = (codigo) => arvore(codigo).statements.flatMap((n) =>
    ts.isExportDeclaration(n) ? n.exportClause.elements.map((e) => e.name.text)
      : n.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) ? (n.declarationList ? n.declarationList.declarations.map((d) => d.name.text) : [n.name.text]) : []);
  const grava = (nome, codigo) => { if (saida.has(nome)) throw new Error("divide: dois arquivos " + nome); saida.set(nome, '"use client";\n' + aviso + codigo); };

  // 1. As partes internas e os itens: um arquivo cada
  for (const [f, nome] of Object.entries(INTERNOS)) grava(`interno/${nome}.mjs`, troca(js(le("src/" + f), "jsx")));
  grava("interno/comportamentos.mjs", COMPORTAMENTOS.map((f) => `import "./${INTERNOS[f]}.mjs";\n`).join(""));
  const deItem = new Map(); // nome público -> item
  for (const arq of fs.readdirSync(path.join(raiz, "src/itens")).sort()) {
    const slug = arq.replace(/-clean\.tsx$/, ""), cabeca = PATCHES[slug] ? `import { t as __t, getLocale as __loc, keyName as __k } from "./i18n.jsx";\n` : "";
    const codigo = troca(js(cabeca + patchSource(slug, le("src/itens/" + arq)).replace(/^\s*"use client";/, ""), "tsx"));
    grava(`itens/${slug}.mjs`, codigo);
    for (const n of exportados(codigo)) { if (deItem.has(n)) throw new Error(`divide: ${n} sai de dois itens`); deItem.set(n, slug); }
  }

  // 2. src/pecas.jsx, declaração por declaração
  const codigo = js(le("src/pecas.jsx"), "jsx"), decl = new Map(), importa = new Map(), repassa = new Map();
  for (const n of arvore(codigo).statements) {
    if (ts.isImportDeclaration(n)) { for (const e of n.importClause?.namedBindings?.elements ?? []) importa.set(e.name.text, { de: n.moduleSpecifier.text, nome: (e.propertyName ?? e.name).text }); continue; }
    if (ts.isExportDeclaration(n)) { for (const e of n.exportClause.elements) { const local = (e.propertyName ?? e.name).text; repassa.set(e.name.text, n.moduleSpecifier ? { de: n.moduleSpecifier.text, nome: local } : { local }); } continue; }
    const nomes = ts.isVariableStatement(n) ? n.declarationList.declarations.map((d) => d.name.text) : [n.name?.text];
    if (nomes.some((x) => !x)) throw new Error("divide: declaração sem nome em src/pecas.jsx: " + n.getText().slice(0, 80));
    if (ts.isVariableStatement(n) && !(n.declarationList.flags & ts.NodeFlags.Const)) throw new Error(`divide: "${nomes}" muda de valor no alto de src/pecas.jsx. Use const.`);
    const usa = new Set(), visita = (x) => {
      if (ts.isIdentifier(x) && !(ts.isPropertyAccessExpression(x.parent) && x.parent.name === x) && !(ts.isPropertyAssignment(x.parent) && x.parent.name === x)) usa.add(x.text);
      ts.forEachChild(x, visita);
    };
    visita(n);
    const d = { texto: n.getText(), usa, nomes };
    for (const x of nomes) decl.set(x, d);
  }
  const publico = (d) => d.texto.startsWith("export ") && /^[A-Z][a-z]/.test(d.nomes[0]), onde = (d) => (publico(d) ? "pecas/" : "interno/") + d.nomes[0] + ".mjs";
  for (const [nome, d] of decl) {
    if (d.nomes[0] !== nome) continue;
    const de = new Map(), pede = (arq, item) => de.set(arq, [...(de.get(arq) ?? []), item]);
    for (const u of [...d.usa].sort()) {
      if (d.nomes.includes(u)) continue;
      if (decl.has(u)) pede("../" + onde(decl.get(u)), u);
      else if (importa.has(u)) { const i = importa.get(u); pede(alvo(i.de), i.nome === u ? u : `${i.nome} as ${u}`); }
    }
    grava(onde(d), (publico(d) ? `import "../interno/comportamentos.mjs";\n` : "") + [...de].map(([arq, l]) => `import { ${l.join(", ")} } from ${JSON.stringify(arq)};\n`).join("") + d.texto.replace(/^export /, "") + `\nexport { ${d.nomes.join(", ")} };\n`);
  }

  // 3. Os nomes públicos, na ordem de src/index.ts: primeiro o que ele diz pelo nome, depois os itens
  const publicos = new Map();
  const indice = arvore(js(le("src/index.ts"), "ts"));
  for (const n of indice.statements) {
    if (!ts.isExportDeclaration(n) || !n.exportClause) continue;
    for (const e of n.exportClause.elements) {
      const nome = e.name.text, spec = n.moduleSpecifier.text;
      if (spec !== "./pecas.jsx") { publicos.set(nome, alvo(spec).slice(3)); continue; }
      const r = repassa.get(nome) ?? { local: nome };
      publicos.set(nome, r.de ? alvo(r.de).slice(3) : onde(decl.get(r.local)));
    }
  }
  for (const [nome, slug] of deItem) if (!publicos.has(nome)) publicos.set(nome, `itens/${slug}.mjs`);
  // Toda peça pública tem o seu arquivo em pecas/, com os comportamentos da página junto. A peça vira uma const daqui, em vez de
  // `export { X } from`: arquivo que só repassa é pulado pelo empacotador do Next, e os comportamentos se perdem com ele.
  // O LocaleRoot fica sem eles: não é peça de tela e vai em todas as páginas, também nas que não usam peça nenhuma.
  for (const [nome, arq] of publicos) if (/^[A-Z]/.test(nome) && !arq.startsWith("pecas/")) { grava(`pecas/${nome}.mjs`, nome === "LocaleRoot" ? `export { ${nome} } from "../${arq}";\n` : `import "../interno/comportamentos.mjs";\nimport { ${nome} as Peca } from "../${arq}";\nconst ${nome} = Peca;\nexport { ${nome} };\n`); publicos.set(nome, `pecas/${nome}.mjs`); }
  const porNome = [...publicos].sort(([a], [b]) => (a < b ? -1 : 1));
  saida.set("blipen-ui.mjs", aviso + porNome.map(([nome, arq]) => `export { ${nome} } from "./${arq}";\n`).join(""));
  // o que roda no servidor: sem "use client", com a lista de idiomas posta aqui
  const textos = arvore(le("src/i18n.jsx").replace(/\/\/ @fim-da-cabeca[\s\S]*?(?=const MESSAGES)/, "").split("\nconst KEYS")[0]);
  const idiomas = textos.statements.flatMap((n) => n.declarationList?.declarations ?? []).find((d) => d.name.text === "MESSAGES").initializer.properties.map((p) => p.name.text);
  saida.set("servidor.mjs", aviso + js(le("src/servidor.js").replace("__LOCALES__", JSON.stringify(idiomas)), "js"));
  saida.set("servidor.d.mts", le("types/servidor.d.ts"));
  // o que uma peça de produto usa por dentro para se mexer igual às daqui
  const APOIO = { Anel: "Anel", reta: "reta", useTraco: "useTraco", traco: "traco", quieto: "movimento", useEntraEmFoco: "movimento" };
  for (const arq of Object.values(APOIO)) if (!saida.has(`interno/${arq}.mjs`)) throw new Error(`divide: apoio.mjs pede interno/${arq}.mjs, que não existe mais`);
  saida.set("apoio.mjs", aviso + Object.entries(APOIO).map(([nome, arq]) => `export { ${nome} } from "./interno/${arq}.mjs";\n`).join(""));
  saida.set("apoio.d.mts", le("types/apoio.d.ts"));
  // os tipos ao lado de cada peça
  const tipos = le("types/index.d.ts");
  for (const [nome, arq] of porNome) if (arq === `pecas/${nome}.mjs`) {
    const props = new RegExp(`export type ${nome}Props\\b`).test(tipos) ? `, type ${nome}Props` : "";
    saida.set(`pecas/${nome}.d.mts`, aviso + `export { ${nome}${props} } from "../blipen-ui.mjs";\n`);
  }
  // sem isto o empacotador guarda tudo: só os comportamentos agem ao carregar
  saida.set("package.json", JSON.stringify({ type: "module", sideEffects: ["comportamentos", ...COMPORTAMENTOS.map((f) => INTERNOS[f])].map((f) => `./interno/${f}.mjs`).concat("./*.css", "./blipen-ui.js") }, null, 2) + "\n");
  return { saida, publicos };
}
