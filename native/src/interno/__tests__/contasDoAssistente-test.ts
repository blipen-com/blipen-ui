import { avancaVoz, barras, mostrador, nivelDe, RISCOS_PARADOS, vozParada, vozQuieta, type EstadoDaVoz, type Voz } from '../contasDaVoz';
import { duracao, emMinutos, emOrdem, escreveHora } from '../contasDoDia';
import { emLinhas } from '../contasDoIncluido';
import { contaLinhas, menorLargura } from '../Texto';

const anda = (e: Voz, estado: EstadoDaVoz, nivel: number, quadros: number) => {
  let vive = true;
  for (let i = 0; i < quadros && vive; i += 1) vive = avancaVoz(e, estado, nivel, 1 / 60);
  return vive;
};

describe('a voz', () => {
  it('parada, não tem cor nem som', () => {
    expect(mostrador(vozParada()).tons.join('')).toBe('');
    expect(new Set(barras(vozParada()))).toEqual(new Set([0.1]));
    expect(RISCOS_PARADOS.match(/M/g)).toHaveLength(64);
  });

  it('ouvindo, acende todos os riscos; ao parar, volta a zero e avisa que acabou', () => {
    const e = vozParada();
    expect(anda(e, 'listening', 0.8, 120)).toBe(true);
    expect(mostrador(e).tons.join('').match(/M/g)).toHaveLength(64);
    expect(Math.max(...barras(e))).toBeGreaterThan(0.6);
    expect(anda(e, 'idle', 0.8, 240)).toBe(false);
    expect(mostrador(e).tons.join('')).toBe('');
  });

  it('pensando, só uma cauda corre pelo anel', () => {
    const e = vozParada();
    anda(e, 'thinking', -1, 120);
    const acesos = mostrador(e).tons.join('').match(/M/g)!.length;
    expect(acesos).toBeGreaterThan(10);
    expect(acesos).toBeLessThan(26);
  });

  it('todo toque mexe a gota, também o de parar', () => {
    const [com, sem] = [vozParada(), vozParada()];
    avancaVoz(com, 'idle', -1, 1 / 60, true);
    expect(anda(com, 'idle', -1, 10)).toBe(true);
    anda(sem, 'idle', -1, 11);
    expect(mostrador(com).gota).not.toBe(mostrador({ ...com, toque: 0 }).gota);
    expect(anda(com, 'idle', -1, 60)).toBe(false);
  });

  it('com movimento reduzido, cada estado é uma figura', () => {
    expect(mostrador(vozQuieta('listening')).tons.join('')).not.toBe('');
    expect(barras(vozQuieta('speaking'))).not.toEqual(barras(vozQuieta('idle')));
  });

  it('sem volume, ou com um que não é número, vale o balanço calmo', () => {
    expect([undefined, NaN, -3, 0.4].map(nivelDe)).toEqual([-1, -1, 0, 0.4]);
  });
});

describe('o dia', () => {
  it('lê a hora e recusa o que não é hora', () => {
    expect(['07:30', '7:05', '24:00', '10:60', '', null].map(emMinutos)).toEqual([450, 425, null, null, null, null]);
  });

  it('de seis, mostra o que acabou de passar e os três seguintes', () => {
    const itens = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00'].map((time) => ({ time }));
    expect(emOrdem(itens, 8 * 60 + 30).map((x) => [x.time, x.passou, x.proximo])).toEqual([['08:00', true, false], ['09:00', false, true], ['10:00', false, false], ['11:00', false, false]]);
    expect(emOrdem(itens, 23 * 60).map((x) => x.time)).toEqual(['08:00', '09:00', '10:00', '11:00']);
    expect(emOrdem(itens, null).map((x) => x.time)).toEqual(['06:00', '07:00', '08:00', '09:00']);
  });

  it('escreve a hora e quanto falta em cada idioma', () => {
    expect(escreveHora(450, 'pt-BR')).toEqual({ relogio: '7:30', turno: undefined });
    expect(escreveHora(5, 'de').relogio).toBe('0:05');
    expect(escreveHora(18 * 60, 'en')).toEqual({ relogio: '6:00', turno: 'PM' });
    expect([50, 60, 95].map((n) => duracao(n, 'pt-BR'))).toEqual(['50 min', '1 h', '1 h 35 min']);
    expect([duracao(95, 'en'), duracao(95, 'de'), duracao(95, 'pt-PT'), duracao(95, 'ja')]).toEqual(['1 hr 35 min', '1 Std. 35 Min.', '1 h 35 min', '1 hr 35 min']);
  });
});

it('o que está incluído: nenhuma linha acaba com um buraco', () => {
  const linhas = (n: number, por: 2 | 3) => emLinhas(Array.from({ length: n }, (_, i) => i), por).map((l) => l.length);
  expect([1, 2, 3, 4, 5, 6, 7].map((n) => linhas(n, 3))).toEqual([[1], [2], [3], [2, 2], [3, 2], [3, 3], [3, 2, 2]]);
  expect([1, 2, 3, 4].map((n) => linhas(n, 2))).toEqual([[1], [2], [2, 1], [2, 2]]);
});

it('as linhas do que foi dito ficam parecidas, sem uma linha a mais', () => {
  const palavras = [40, 50, 60, 30, 40, 20].map((largura) => ({ largura, espaco: 4 }));
  const linhas = contaLinhas(palavras, 220);
  expect(linhas).toBe(2);
  const menor = menorLargura(palavras, linhas, 220);
  expect(menor).toBeLessThan(180);
  expect(contaLinhas(palavras, menor)).toBe(2);
});
