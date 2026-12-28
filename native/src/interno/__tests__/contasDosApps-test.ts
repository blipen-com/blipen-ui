import { blocos, bolhas, brilho, comeco, conversas, curta, curto, emFaixa, emHora, escreveCor, familia, gira, horaCheia, leCor, lugar, mistura, muda, pedeBranco, relogio, reparte, tinha, volta } from '../contasDosApps';

it('o relógio passa de minutos a horas', () => {
  expect([relogio(5), relogio(75), relogio(3615)]).toEqual(['00:05', '01:15', '1:00:15']);
  expect([curto(5), curto(75)]).toEqual(['0:05', '1:15']);
});

describe('horário', () => {
  it('dá a volta na meia-noite', () => {
    expect([gira(-30, 1440), volta(1500), curta(1430), curta(10)]).toEqual([1410, 60, -10, 10]);
    expect(emHora(1500)).toBe('01:00');
    expect(emFaixa({ start: '22:00', end: '07:00' })).toEqual({ a: 1320, n: 540 });
    expect(emFaixa({ start: '08:00', end: '08:00' }).n).toBe(1440);
  });
  it('a régua começa onde a faixa cabe inteira', () => {
    expect([comeco(480, 600), comeco(1320, 540), comeco(700, 1440)]).toEqual([0, 720, 660]);
  });
  it('os riscos brilham só dentro da faixa, mais perto das pontas', () => {
    expect([brilho(-1, 60), brilho(61, 60)]).toEqual([null, null]);
    expect(brilho(0, 600)!).toBeGreaterThan(brilho(300, 600)!);
  });
  it('a hora cheia segue o idioma', () => {
    expect(horaCheia(1080, 'pt-BR').hora).toBe(18);
    expect(horaCheia(1080, 'en-US')).toEqual({ hora: 6, turno: 'p' });
  });
});

it('a linha arrastada cai onde o meio dela passa do meio da outra', () => {
  const caixas = [[0, 50], [60, 50], [120, 50]] as const;
  expect([lugar(caixas, 0, 0), lugar(caixas, 0, 59), lugar(caixas, 0, 61), lugar(caixas, 0, 500), lugar(caixas, 2, -500)]).toEqual([0, 0, 1, 2, 0]);
  expect(muda(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a']);
});

describe('conversas', () => {
  it('a resposta a uma resposta fica na mesma conversa', () => {
    const l = conversas([{ id: 1 }, { id: 2, replyTo: 1 }, { id: 3 }, { id: 4, replyTo: 2 }]);
    expect(l.map((f) => [f.id, f.respostas.map((r) => r.id)])).toEqual([[1, [2, 4]], [3, []]]);
  });
  it('o apagado só fica se tiver respostas; sem o dono, a conversa continua', () => {
    expect(conversas([{ id: 1, deleted: true }])).toEqual([]);
    expect(conversas([{ id: 1, deleted: true }, { id: 2, replyTo: 1 }])).toHaveLength(1);
    expect(conversas([{ id: 2, replyTo: 9 }])[0]).toMatchObject({ id: 9, dono: undefined });
  });
  it('respostas em círculo não travam', () => expect(conversas([{ id: 1, replyTo: 2 }, { id: 2, replyTo: 1 }]).length).toBeGreaterThan(0));
});

it('a família do arquivo vem da terminação', () => {
  expect([familia('a.PDF'), familia('b.xlsx'), familia('c.png'), familia('pdf'), familia('d.qualquer')]).toEqual(['pdf', 'sheet', 'image', 'file', 'file']);
});

describe('partes', () => {
  const p = (value: number, i: number) => ({ id: `p${i}`, label: `P${i}`, value });
  it('da quinta em diante, somam-se em "Outros"', () => {
    const l = reparte([50, 20, 10, 8, 7, 5].map(p), 'Outros');
    expect(l).toHaveLength(5);
    expect(l[4]).toMatchObject({ id: 'outros', label: 'Outros', value: 12, cor: 'muted' });
    expect(new Set(l.map((x) => x.cor)).size).toBe(5);
  });
  it('um valor negativo ou inválido conta como zero', () => expect(reparte([-3, NaN, 4].map(p), 'Outros').map((x) => x.value)).toEqual([0, 0, 4]));
  it('os blocos têm a área da parte e cobrem tudo', () => {
    const v = [50, 20, 15, 10, 5];
    const areas = blocos(v).map(([, , w, h]) => w * h * 100);
    areas.forEach((a, i) => expect(a).toBeCloseTo(v[i]!));
    expect(blocos([0, 0])).toEqual([[0, 0, 0, 0], [0, 0, 0, 0]]);
  });
  it('as bolhas não se tocam e cabem na caixa', () => {
    for (const v of [[50, 20, 15, 10, 5], [25, 25, 25, 25], [97, 1, 1, 1], [1]]) {
      const l = bolhas(v);
      l.forEach((a, i) => {
        expect(a.x - a.r).toBeGreaterThanOrEqual(-0.01);
        expect(a.y + a.r).toBeLessThanOrEqual(256.01);
        l.slice(i + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(a.r + b.r));
      });
    }
  });
});

it('o que se tinha vem dos períodos anteriores, ou do que foi dado', () => {
  expect(tinha([{ in: 10, out: 4 }, { in: 1, out: 3 }, { in: 5, out: 0, opening: 100 }, { in: 0, out: 0 }], 20)).toEqual([20, 26, 100, 105]);
});

describe('cor', () => {
  it('a cor lida volta igual', () => {
    for (let h = 0; h < 360; h += 15) expect(Math.abs(curta(leCor(escreveCor(h, 55))!.h - h))).toBeLessThanOrEqual(1);
  });
  it('o que não é cor não é lido', () => expect([leCor('verde'), leCor('#12'), leCor(undefined)]).toEqual([null, null, null]));
  it('o ícone fica claro no escuro e escuro no claro', () => expect([pedeBranco('#1D2A6B'), pedeBranco('#FFE070')]).toEqual([true, false]));
  it('mistura', () => expect([mistura('#ffffff', '#000000', 0.5), mistura('#ff0000', '#00ff00', 1)]).toEqual(['#808080', '#ff0000']));
});
