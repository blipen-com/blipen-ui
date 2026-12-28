// Arquivo gerado por scripts/tokens.mjs a partir de src/qr.js.
// Não edite: mude a biblioteca e rode `yarn tokens` em native/.

// @ts-nocheck
// O desenho de um código QR (ISO/IEC 18004): texto em UTF-8, correção M, a menor versão em que ele cabe. Escrito aqui, sem
// dependência. Serve às duas versões da biblioteca: native/scripts/tokens.mjs copia este arquivo para o React Native.

const CORRECAO = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, ...Array(19).fill(28)]; // bytes de correção por bloco, da versão 1 à 40
const BLOCOS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];
const MASCARAS = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];

function emBytes(texto) { // UTF-8, sem depender do TextEncoder. Metade solta de um par vira o sinal de desconhecido
  const b = [];
  for (const letra of texto) {
    let c = letra.codePointAt(0);
    if (c >= 0xd800 && c <= 0xdfff) c = 0xfffd;
    if (c < 0x80) b.push(c);
    else if (c < 0x800) b.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) b.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else b.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return b;
}

// Contas no corpo de 256 elementos que o padrão usa (polinômio 0x11d)
const EXP = [], LOG = [];
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x = x & 128 ? (x << 1) ^ 0x11d : x << 1; }
const vezes = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

function correcaoDe(dados, quantos) {
  let g = [1];
  for (let i = 0; i < quantos; i++) { const n = [...g, 0]; g.forEach((c, j) => { n[j + 1] ^= vezes(c, EXP[i]); }); g = n; }
  const resto = Array(quantos).fill(0);
  for (const d of dados) { const f = d ^ resto.shift(); resto.push(0); for (let i = 0; i < quantos; i++) resto[i] ^= vezes(g[i + 1], f); }
  return resto;
}

/** Quantos módulos sobram para os dados, em uma versão. */
function espaco(v) {
  const alinha = v > 1 ? Math.floor(v / 7) + 2 : 0;
  return (16 * v + 128) * v + 64 - (alinha ? (25 * alinha - 10) * alinha - 55 : 0) - (v > 6 ? 36 : 0);
}

function embaralha(bytes, v) { // cabeçalho, enchimento, blocos com a correção e a ordem em que eles se intercalam
  const total = espaco(v) >> 3, corr = CORRECAO[v - 1], n = BLOCOS[v - 1], cabem = total - corr * n, bits = [];
  const poe = (valor, quantos) => { for (let i = quantos - 1; i >= 0; i--) bits.push((valor >> i) & 1); };
  poe(4, 4); poe(bytes.length, v < 10 ? 8 : 16); for (const b of bytes) poe(b, 8);
  poe(0, Math.min(4, cabem * 8 - bits.length)); poe(0, (8 - (bits.length % 8)) % 8);
  const dados = [];
  for (let i = 0; i < bits.length; i += 8) dados.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let i = 0; dados.length < cabem; i++) dados.push(i % 2 ? 0x11 : 0xec);
  const curto = Math.floor(cabem / n), curtos = n - (cabem % n), blocos = [];
  for (let i = 0, k = 0; i < n; i++) { const t = curto + (i < curtos ? 0 : 1); blocos.push(dados.slice(k, k + t)); k += t; }
  const fim = blocos.map((b) => correcaoDe(b, corr)), saida = [];
  for (let i = 0; i <= curto; i++) for (const b of blocos) if (i < b.length) saida.push(b[i]);
  for (let i = 0; i < corr; i++) for (const b of fim) saida.push(b[i]);
  return saida;
}

/** O valor seguido da conferência dele, como o padrão pede para o formato e a versão. */
function confere(valor, polinomio, quantos) {
  let r = valor << quantos;
  for (let g = 31 - Math.clz32(polinomio), i = 31 - Math.clz32(r || 1); i >= g; i--) if ((r >> i) & 1) r ^= polinomio << (i - g);
  return (valor << quantos) | r;
}

function pena(m) { // quanto o desenho atrapalha a leitura: fileiras longas, quadrados cheios, cantos falsos e excesso de escuro
  const lado = m.length, fila = Array.from({ length: lado }, (_, i) => i);
  let p = 0, escuros = 0;
  for (const linha of [...m, ...fila.map((x) => m.map((l) => l[x]))]) {
    const s = linha.map(Number).join("");
    for (const [f] of s.matchAll(/0{5,}|1{5,}/g)) p += f.length - 2;
    for (let i = 0; i + 11 <= lado; i++) { const t = s.slice(i, i + 11); if (t === "10111010000" || t === "00001011101") p += 40; }
  }
  for (let y = 0; y < lado; y++) for (let x = 0; x < lado; x++) { escuros += m[y][x] ? 1 : 0; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3; }
  return p + 10 * Math.floor(Math.abs((escuros * 100) / (lado * lado) - 50) / 5);
}

function monta(dados, v) {
  const lado = 17 + 4 * v, m = Array.from({ length: lado }, () => Array(lado).fill(false)), fixo = m.map((l) => [...l]);
  const poe = (x, y, escuro) => { m[y][x] = Boolean(escuro); fixo[y][x] = true; };
  for (let i = 0; i < lado; i++) { poe(6, i, i % 2 === 0); poe(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [lado - 4, 3], [3, lado - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
    if (x >= 0 && y >= 0 && x < lado && y < lado) poe(x, y, d !== 2 && d !== 4);
  }
  if (v > 1) {
    const n = Math.floor(v / 7) + 2, passo = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2, onde = [6];
    for (let i = n - 2; i >= 0; i--) onde.push(lado - 7 - i * passo);
    for (const cy of onde) for (const cx of onde) if (!((cx === 6 && cy === 6) || (cx === 6 && cy === lado - 7) || (cx === lado - 7 && cy === 6)))
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) poe(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }
  const formato = (mascara) => { // a correção M é o 00 do padrão, então o formato é só a máscara
    const f = confere(mascara, 0x537, 10) ^ 0x5412, bit = (i) => (f >> i) & 1;
    for (let i = 0; i < 15; i++) {
      poe(8, i < 6 ? i : i < 8 ? i + 1 : lado - 15 + i, bit(i));
      poe(i < 8 ? lado - 1 - i : i === 8 ? 7 : 14 - i, 8, bit(i));
    }
    poe(8, lado - 8, true);
  };
  formato(0);
  if (v > 6) { const f = confere(v, 0x1f25, 12); for (let i = 0; i < 18; i++) { const a = lado - 11 + (i % 3), b = Math.floor(i / 3); poe(a, b, (f >> i) & 1); poe(b, a, (f >> i) & 1); } }
  // os dados sobem e descem em colunas de dois, da direita para a esquerda, pulando a coluna 6
  let i = 0;
  for (let direita = lado - 1, sobe = true; direita > 0; direita -= 2, sobe = !sobe) {
    if (direita === 6) direita = 5;
    for (let k = 0; k < lado; k++) for (const x of [direita, direita - 1]) {
      const y = sobe ? lado - 1 - k : k;
      if (!fixo[y][x]) { m[y][x] = i < dados.length * 8 && ((dados[i >> 3] >> (7 - (i & 7))) & 1) === 1; i++; }
    }
  }
  const mascara = (n) => { for (let y = 0; y < lado; y++) for (let x = 0; x < lado; x++) if (!fixo[y][x] && MASCARAS[n](x, y) === 0) m[y][x] = !m[y][x]; };
  let melhor = 0, menor = Infinity;
  for (let n = 0; n < 8; n++) { mascara(n); formato(n); const p = pena(m); if (p < menor) { menor = p; melhor = n; } mascara(n); }
  mascara(melhor); formato(melhor);
  return m;
}

/** O código de um texto: quantos módulos tem de lado e os escuros, como um caminho de SVG com um módulo por unidade. */
export function desenhaQr(texto: string): { lado: number; d: string } {
  const bytes = emBytes(texto);
  let v = 1;
  while (v <= 40 && bytes.length > (espaco(v) >> 3) - CORRECAO[v - 1] * BLOCOS[v - 1] - (v < 10 ? 2 : 3)) v++;
  if (v > 40) throw new RangeError(`QrCode: o texto tem ${bytes.length} bytes, e o máximo é 2331.`); // o texto em si não entra na mensagem: pode ser um segredo
  const m = monta(embaralha(bytes, v), v);
  let d = "";
  m.forEach((linha, y) => { for (let x = 0; x < linha.length; x++) { let n = 0; while (linha[x + n]) n++; if (n) { d += `M${x} ${y}h${n}v1h-${n}z`; x += n; } } });
  return { lado: m.length, d };
}
