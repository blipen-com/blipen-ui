import { grade, paraNumero, paraTexto, somaMes } from '../contasDoCalendario';

const n = (texto: string) => paraNumero(texto)!;

it('só aceita um dia de verdade, escrito como 2026-12-25', () => {
  expect(paraTexto(n('2028-02-29'))).toBe('2028-02-29');
  for (const errado of ['2026-02-29', '2026-13-01', '25/12/2026', '2026-1-1', '', undefined, null]) expect(paraNumero(errado)).toBeNull();
});

it('o mês tem de quatro a seis semanas e começa no dia da semana pedido', () => {
  // Fevereiro de 2026 começa em um domingo e tem 28 dias.
  expect(grade(n('2026-02-10'), 0)).toMatchObject({ semanas: 4, linha: 1, coluna: 2 });
  expect(grade(n('2026-02-10'), 1).semanas).toBe(5);
  expect(grade(n('2026-08-31'), 0)).toMatchObject({ semanas: 6, linha: 5, coluna: 1 });
  expect(paraTexto(grade(n('2026-12-25'), 0).inicio)).toBe('2026-11-29');
  expect(paraTexto(grade(n('2026-12-25'), 1).inicio)).toBe('2026-11-30');
});

it('de um mês a outro, o dia que não existe vira o último', () => {
  expect(paraTexto(somaMes(n('2026-01-31'), 1))).toBe('2026-02-28');
  expect(paraTexto(somaMes(n('2026-12-31'), 1))).toBe('2027-01-31');
  expect(paraTexto(somaMes(n('2026-03-31'), -1))).toBe('2026-02-28');
});
