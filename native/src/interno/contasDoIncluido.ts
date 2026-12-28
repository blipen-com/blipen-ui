// A conta do FeatureGrid, a mesma da versão React (src/incluido.jsx).

/** Quantas das seis colunas cada um ocupa, para nenhuma linha acabar com um buraco. */
export function vao(i: number, total: number, porLinha: 2 | 3): number {
  const sobra = total % porLinha;
  // 4 ou 7 grandes: os últimos quatro vão dois a dois.
  const solto = porLinha === 3 && sobra === 1 && total > 1 ? 4 : sobra;
  return i < total - solto ? 6 / porLinha : solto === 1 ? 6 : 3;
}

/** Os itens em linhas de seis colunas. Em cada linha todos têm a mesma largura. */
export function emLinhas<T>(itens: readonly T[], porLinha: 2 | 3): T[][] {
  const linhas: T[][] = [];
  let cheia = 6;
  itens.forEach((item, i) => {
    if (cheia >= 6) {
      linhas.push([]);
      cheia = 0;
    }
    linhas.at(-1)!.push(item);
    cheia += vao(i, itens.length, porLinha);
  });
  return linhas;
}
