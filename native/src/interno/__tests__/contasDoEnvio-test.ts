import { caminhoDoFio, digitaNoFim, limpaValor, moedaNo } from '../contasDoEnvio';

const formata = (idioma: string) => (n: number, opcoes?: Intl.NumberFormatOptions) => new Intl.NumberFormat(idioma, opcoes).format(n);
const liso = (x: string) => x.replace(/\s/g, ' ');

describe('moedaNo', () => {
  it.each([
    ['pt-BR', 'BRL', 2, 'R$', true, '260,00', 'R$ 260,00', 'R$ 260'],
    ['en', 'USD', 2, '$', true, '260.00', '$260.00', '$260'],
    ['de', 'EUR', 2, '€', false, '260,00', '260,00 €', '260 €'],
    ['fr', 'EUR', 2, '€', false, '260,00', '260,00 €', '260 €'],
    ['en', 'JPY', 0, '¥', true, '26,000', '¥26,000', '¥26,000'],
    ['en', 'KWD', 3, 'KWD', true, '26.000', 'KWD 26.000', 'KWD 26'],
  ])('%s, %s: %d casas e o símbolo %s', (idioma, codigo, casas, simbolo, antes, numero, inteiro, curto) => {
    const m = moedaNo(codigo, formata(idioma));
    expect([m.casas, m.simbolo, m.antes]).toEqual([casas, simbolo, antes]);
    expect([m.numero(26000), m.inteiro(26000), m.curto(26000)].map(liso)).toEqual([numero, inteiro, curto]);
  });

  it('com centavos, o curto os mostra', () => {
    expect(liso(moedaNo('BRL', formata('pt-BR')).curto(1050))).toBe('R$ 10,50');
  });

  it('se o aparelho não souber escrever a moeda, o número ainda aparece', () => {
    const m = moedaNo('BRL', String);
    expect([m.casas, m.simbolo, m.numero(260)]).toEqual([0, '', '260']);
  });
});

it('limpaValor tira tudo o que não é algarismo e os zeros da frente, e lê os árabes', () => {
  expect(['R$ 1.260,05', '0,00', '0,005', '٢٦٠', 'abc'].map(limpaValor)).toEqual(['126005', '', '5', '260', '']);
});

it.each([
  ['no fim', '0,00', '0,005', '5'],
  ['duas de uma vez, no fim', '1,00', '1,0057', '10057'],
  ['com o cursor no começo', '100,00', '5100,00', '100005'],
  ['com o cursor no meio', '1.234,56', '1.2934,56', '1234569'],
  ['apagar no fim', '100,00', '100,0', '1000'],
  ['apagar no meio', '1.234,56', '1.34,56', '12345'],
  ['apagar a vírgula', '100,00', '10000', '1000'],
  ['escrever por cima de tudo', '1.234,56', '7', '7'],
  ['apagar tudo', '1.234,56', '', ''],
  ['um zero à frente do zero', '0,00', '00,00', ''],
])('digitaNoFim: %s', (_, antes, depois, fica) => {
  expect(digitaNoFim(antes, depois)).toBe(fica);
});

describe('caminhoDoFio', () => {
  const caixa = (left: number, top: number, width: number, height: number) => ({ left, top, width, height });
  it('sai do alto do valor e chega embaixo de quem recebe', () => {
    const { d, comprimento } = caminhoDoFio(caixa(100, 200, 100, 40), caixa(20, 0, 60, 80));
    expect(d).toBe('M150.0 194.0C150.0 140.0 50.0 140.0 50.0 86.0');
    expect(comprimento).toBeGreaterThan(Math.hypot(100, 108));
    expect(comprimento).toBeLessThan(100 + 108);
  });
  it('quem recebe está embaixo, ou ao lado', () => {
    expect(caminhoDoFio(caixa(0, 0, 100, 40), caixa(0, 100, 100, 40)).d).toBe('M50.0 46.0C50.0 70.0 50.0 70.0 50.0 94.0');
    expect(caminhoDoFio(caixa(0, 0, 100, 40), caixa(0, 100, 100, 40)).comprimento).toBeCloseTo(48, 3);
    expect(caminhoDoFio(caixa(0, 0, 100, 40), caixa(200, 0, 100, 40)).d).toBe('M106.0 20.0C150.0 20.0 150.0 20.0 194.0 20.0');
    expect(caminhoDoFio(caixa(200, 0, 100, 40), caixa(0, 0, 100, 40)).d).toBe('M194.0 20.0C150.0 20.0 150.0 20.0 106.0 20.0');
  });
});
