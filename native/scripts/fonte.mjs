// Tira da Inter variável um arquivo por peso, que é o que o iOS e o Android carregam.
import subsetFont from 'subset-font';

/** Tabelas de um arquivo de fonte (sfnt): etiqueta e conteúdo. */
function abre(fonte) {
  const quantas = fonte.readUInt16BE(4);
  return Array.from({ length: quantas }, (_, i) => {
    const p = 12 + i * 16;
    const onde = fonte.readUInt32BE(p + 8);
    return [fonte.toString('latin1', p, p + 4), Buffer.from(fonte.subarray(onde, onde + fonte.readUInt32BE(p + 12)))];
  });
}

const enche = (b) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4)]);
function soma(b) {
  const cheio = enche(b);
  let total = 0;
  for (let i = 0; i < cheio.length; i += 4) total = (total + cheio.readUInt32BE(i)) >>> 0;
  return total;
}

function fecha(versao, tabelas) {
  const n = tabelas.length;
  const nivel = Math.floor(Math.log2(n));
  const alto = Buffer.alloc(12 + n * 16);
  alto.writeUInt32BE(versao, 0);
  alto.writeUInt16BE(n, 4);
  alto.writeUInt16BE(2 ** nivel * 16, 6);
  alto.writeUInt16BE(nivel, 8);
  alto.writeUInt16BE(n * 16 - 2 ** nivel * 16, 10);
  let onde = alto.length;
  tabelas.forEach(([nome, b], i) => {
    if (nome === 'head') b.writeUInt32BE(0, 8);
    const p = 12 + i * 16;
    alto.write(nome, p, 'latin1');
    alto.writeUInt32BE(soma(b), p + 4);
    alto.writeUInt32BE(onde, p + 8);
    alto.writeUInt32BE(b.length, p + 12);
    onde += enche(b).length;
  });
  const inteira = Buffer.concat([alto, ...tabelas.map(([, b]) => enche(b))]);
  const head = tabelas.findIndex(([nome]) => nome === 'head');
  inteira.writeUInt32BE((0xb1b0afba - soma(inteira)) >>> 0, inteira.readUInt32BE(12 + head * 16 + 8) + 8);
  return inteira;
}

/** Tabela de nomes: a mesma família em todos os pesos e um nome PostScript próprio em cada um. */
function nomes(familia, estilo) {
  const inteiro = `${familia} ${estilo}`;
  const ps = `${familia}-${estilo.replace(/ /g, '')}`;
  const lista = [[1, inteiro], [2, 'Regular'], [3, ps], [4, inteiro], [6, ps], [16, familia], [17, estilo]];
  const alto = Buffer.alloc(6 + lista.length * 12);
  alto.writeUInt16BE(lista.length, 2);
  alto.writeUInt16BE(alto.length, 4);
  const textos = [];
  let onde = 0;
  lista.forEach(([id, texto], i) => {
    const b = Buffer.from(texto, 'utf16le').swap16();
    [3, 1, 0x409, id, b.length, onde].forEach((v, j) => alto.writeUInt16BE(v, 6 + i * 12 + j * 2));
    textos.push(b);
    onde += b.length;
  });
  return Buffer.concat([alto, ...textos]);
}

export async function pesoDaFonte(variavel, familia, { peso, estilo }) {
  const fixa = await subsetFont(variavel, '', {
    targetFormat: 'truetype',
    keepAllGlyphs: true,
    variationAxes: { wght: peso },
  });
  const tabelas = abre(fixa)
    .filter(([nome]) => nome !== 'STAT')
    .map(([nome, b]) => [nome, nome === 'name' ? nomes(familia, estilo) : b]);
  tabelas.find(([nome]) => nome === 'OS/2')[1].writeUInt16BE(peso, 4);
  return fecha(fixa.readUInt32BE(0), tabelas);
}
