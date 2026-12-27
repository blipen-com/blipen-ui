import { cabem, lugar, paradas, paraMostrar, proximas } from '../contasDaFileira';

const W = 354;
const MUITOS = [40, 70, 50, 55, 80, 60, 90, 50, 130];

it('quando tudo cabe, há uma parada só e ninguém é bolinha', () => {
  const textos = [40, 50, 60];
  expect(cabem(textos, W)).toBe(true);
  const todas = paradas(textos, W);
  expect(todas).toHaveLength(1);
  expect(textos.map((_, j) => lugar(todas[0]!, j, textos, W).w)).toEqual([72, 82, 92]);
});
it('em cada parada, os botões fecham a largura exata, com bolinha onde há mais', () => {
  const todas = paradas(MUITOS, W);
  for (const [k, parada] of todas.entries()) {
    const ultimo = lugar(parada, parada.i + parada.n - 1, MUITOS, W);
    const temMais = parada.i + parada.n < MUITOS.length;
    expect(ultimo.x + ultimo.w).toBeCloseTo(temMais ? W - 22 : W);
    expect(parada.sobra).toBeGreaterThanOrEqual(0);
    if (temMais) expect(lugar(parada, parada.i + parada.n, MUITOS, W)).toEqual({ x: W - 12, w: 12, h: 12, s: 1 });
    if (k > 0) expect(lugar(parada, parada.i - 1, MUITOS, W)).toEqual({ x: 0, w: 12, h: 12, s: 1 });
  }
  expect(todas.at(-1)!.i + todas.at(-1)!.n).toBe(MUITOS.length);
});
it('uma opção maior que a fileira ainda aparece', () => expect(paradas([400, 40, 40], 200)[0]!.n).toBe(1));
it('toda opção escolhida fica inteira na tela, de qualquer lugar', () => {
  const todas = paradas(MUITOS, W);
  for (let de = 0; de < todas.length; de += 1) {
    for (let j = 0; j < MUITOS.length; j += 1) {
      const { i, n } = todas[paraMostrar(j, de, todas)]!;
      expect(j >= i && j < i + n).toBe(true);
    }
  }
});
it('tocar na bolinha anda, e da ponta não passa', () => {
  const todas = paradas(MUITOS, W);
  const { i, n } = todas[0]!;
  expect(proximas(i + n, 0, todas)).toBeGreaterThan(0);
  expect(proximas(0, 1, todas)).toBe(0);
  expect(proximas(MUITOS.length - 1, todas.length - 1, todas)).toBe(todas.length - 1);
});
it('a vizinha não vem junto se a escolhida não couber inteira com ela', () => {
  const textos = [60, 300, 60];
  const todas = paradas(textos, W);
  expect(todas[paraMostrar(1, 0, todas)]!.i).toBe(1);
});
