import { pecas } from '../pecas';
import { avanca, bezier, caminho, tracoParado, vai, type Destino, type Opcoes, type Traco } from '../traco';

const OPCOES: Opcoes = { prende: false, chapado: false, ritmo: [1, 1, 1] };
const roda = (e: Traco, segundos: number, opcoes = OPCOES, quieto = false) => {
  for (let t = 0; t < segundos * 60; t += 1) avanca(e, 1 / 60, opcoes, quieto);
};
const leva = (e: Traco, destino: Destino, segundos: number, opcoes = OPCOES, quieto = false) => {
  vai(e, destino, opcoes, quieto);
  roda(e, segundos, opcoes, quieto);
};

describe('traço laranja', () => {
  it('parado, cobre o arco de repouso e anda devagar, com o degradê aceso', () => {
    const e = tracoParado();
    leva(e, 'repouso', 1);
    expect(e.comp).toBeCloseTo(pecas.traco.repouso.comp);
    expect(e.brilho).toBe(1);
    const antes = e.ini;
    roda(e, 1);
    expect(e.ini - antes).toBeCloseTo(pecas.traco.repouso.giro);
  });

  it('esperando, dá uma volta no tempo do design system', () => {
    const e = tracoParado();
    leva(e, 'espera', 1);
    const antes = e.ini;
    roda(e, pecas.traco.espera.volta);
    expect(e.ini - antes).toBeCloseTo(1);
  });

  it('cheio, fecha o círculo no alto, para e volta ao laranja liso', () => {
    const e = tracoParado();
    leva(e, 'espera', 0.9);
    leva(e, 'cheio', 2);
    expect(e).toMatchObject({ comp: 1, ini: 0, giro: 0, brilho: 0 });
  });

  it('nada, some sem voltar ao alto', () => {
    const e = tracoParado();
    const preso = { ...OPCOES, prende: true, chapado: true };
    leva(e, 'espera', 0.77, preso);
    leva(e, 'nada', 1, preso);
    expect(e.comp).toBe(0);
    expect(e.brilho).toBe(0);
  });

  it('não dá salto entre um quadro e outro ao trocar de destino', () => {
    const e = tracoParado();
    leva(e, 'espera', 0.5);
    vai(e, 'cheio', OPCOES, false);
    let maior = 0;
    for (let i = 0; i < 60; i += 1) {
      const antes = e.comp;
      avanca(e, 1 / 60, OPCOES, false);
      maior = Math.max(maior, Math.abs(e.comp - antes));
    }
    expect(maior).toBeLessThan(0.1);
  });

  it('com movimento reduzido, chega na hora e não anda', () => {
    const e = tracoParado();
    leva(e, 'repouso', 1, OPCOES, true);
    expect(e).toMatchObject({ comp: pecas.traco.repouso.comp, giro: 0, ini: 0, brilho: 0 });
  });

  it('a curva é a do CSS', () => {
    expect(bezier([0.25, 0.1, 0.25, 1], 0.5)).toBeCloseTo(0.8024, 3);
    expect(bezier([0, 0, 1, 1], 0.3)).toBeCloseTo(0.3, 3);
  });

  it('o caminho começa no alto, e fechado dá a volta inteira', () => {
    expect(caminho(0, 0.25, 92, 80)).toMatch(/^M92\.00 12\.00A.* 172\.00 92\.00$/);
    expect(caminho(0, 1, 92, 80)).toMatch(/92\.00 12\.00Z$/);
    expect(caminho(0.3, 0, 92, 80)).toBe('M0 0');
  });
});
