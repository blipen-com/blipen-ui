import { avancaRoda, escalaDe, rodaChegou, rodaParada } from '../contasDaRoda';

it('chega ao valor, acende o caminho e apaga o rastro', () => {
  let roda = rodaParada(0);
  roda = avancaRoda(roda, 1, 16, 45);
  const { indice } = roda;
  expect(indice).toBeGreaterThan(5);
  expect(roda.calor.slice(0, indice + 1).every((c) => c === 1)).toBe(true);
  let quadros = 1;
  while (!rodaChegou(roda, 1) && quadros < 200) {
    roda = avancaRoda(roda, 1, 16, 45);
    quadros += 1;
  }
  expect(quadros).toBeLessThan(80);
  expect(roda).toEqual(rodaParada(1));
});

it('parada, a roda já chegou', () => {
  for (const pos of [0, 0.3, 1]) expect(rodaChegou(rodaParada(pos), pos)).toBe(true);
});

it('o valor fica sempre em um passo', () => {
  const e = escalaDe(1, 10, 4);
  expect([0, 4, 8, 12].map(e.ajusta)).toEqual([1, 5, 9, 9]);
  expect(e.em(1)).toBe(9);
  expect(escalaDe(0, 1, 0.1).em(0.3)).toBe(0.3);
  expect(escalaDe(5, 5, 1).em(0.7)).toBe(5);
});
