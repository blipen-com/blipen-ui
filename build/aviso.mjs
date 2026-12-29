// O aviso de licença no alto de cada arquivo de dist/. Começa com /*! para o empacotador de quem instala poder guardá-lo.
const casa = "Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE";
const terceiros = "Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md";
const marca = "The Blipen name and symbol are not covered by the license: see TRADEMARKS.md";
export function avisoDe(arquivo) {
  if (!/\.(m?js|css|ts|mts)$/.test(arquivo)) return null;
  const linhas = [casa];
  if (arquivo.startsWith("itens/") || ["blipen-ui.js", "index.d.ts", "blipen-ui.d.mts"].includes(arquivo)) linhas.push(terceiros);
  if (["pecas/BlipenMark.mjs", "pecas/BlipenUiMark.mjs", "blipen-ui.js"].includes(arquivo)) linhas.push(marca);
  return linhas.length === 1 ? `/*! ${casa} */\n` : `/*!\n${linhas.map((l) => " * " + l).join("\n")}\n */\n`;
}
export function comAviso(arquivo, conteudo) {
  const aviso = avisoDe(arquivo);
  if (!aviso) return conteudo;
  const s = conteudo.toString(), diretiva = /^"use client";\n/.exec(s)?.[0] ?? ""; // "use client" continua na primeira linha
  return diretiva + aviso + s.slice(diretiva.length);
}
