import { digita, limpaCodigo, relogio } from '../OtpInput';

it('aceita só o que é do código', () => {
  expect(limpaCodigo(' 482-913 ', true)).toBe('482913');
  expect(limpaCodigo('٤٨٢۹۱۳', true)).toBe('482913');
  expect(limpaCodigo('ａb-12', false)).toBe('AB12');
});

// `antes`, a casa em uso, o que o campo passou a ter.
it.each([
  ['digita na próxima casa', '12', 2, '123', '123', 3],
  ['troca a casa em uso', '123456', 2, '129456', '129456', 3],
  ['troca pelo mesmo caractere', '123', 1, '123', '123', 2],
  ['apaga a casa em uso', '123456', 2, '12456', '12456', 2],
  ['apaga a última pela casa vazia', '123', 3, '12', '12', 2],
  ['cola o código inteiro no meio', '12', 1, '1482 913', '482913', 5],
  ['cola uma parte', '12', 2, '12345', '12345', 5],
  ['o sistema preenche tudo', '12', 2, '482913', '482913', 5],
  ['uma letra não entra', '12', 2, '12a', '12', 2],
  ['apaga tudo', '1', 0, '', '', 0],
])('%s', (_caso, antes, casa, cru, codigo, fim) => expect(digita(antes, casa, cru, 6, true)).toEqual({ codigo, casa: fim }));

// O iPhone deixa o cursor no começo ou no fim do campo: vale a casa em uso.
it.each([
  ['cursor no fim', '1234', 1, '12349', '1934', 2],
  ['cursor no começo', '123497', 0, '8123497', '823497', 1],
  ['cursor no fim, com todas cheias', '123456', 2, '1234567', '127456', 3],
  ['apaga com o cursor no fim', '1234', 1, '123', '134', 1],
  ['código inteiro que termina como o de antes', '12', 1, '1482912', '482912', 5],
])('%s', (_caso, antes, casa, cru, codigo, fim) => expect(digita(antes, casa, cru, 6, true)).toEqual({ codigo, casa: fim }));

it('duas letras antes de o campo receber a primeira', () => {
  expect(digita('1934', 2, '123498', 6, true, '12349')).toEqual({ codigo: '1984', casa: 3 });
});

it.each([[0, '0:00'], [24, '0:24'], [90, '1:30'], [3900, '1:05:00'], [90000, '1d 1h']])('relógio de %d', (s, texto) => expect(relogio(s)).toBe(texto));
