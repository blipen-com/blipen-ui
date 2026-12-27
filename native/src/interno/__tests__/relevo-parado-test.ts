import { tokens } from '../../base/tokens';

import { emTrechos } from '../RelevoParado';

it('leva a sombra do CSS ao lado nativo, uma parte por sombra', () => {
  expect(emTrechos('3px 4px 7px rgba(0, 0, 0, 0.5), inset -1px 0px 2px rgba(255, 254, 253, 1)').trechos).toBe('0,3,4,7,0,0,0,0.5;1,-1,0,2,255,254,253,1');
});
it('lê todas as sombras que as linhas usam, nos dois temas', () => {
  for (const tema of ['light', 'dark'] as const) for (const nome of ['raisedSm', 'insetSm', 'inset'] as const) expect(emTrechos(tokens.sombra[tema][nome]).trechos.split(';').every((parte) => parte.split(',').length === 8)).toBe(true);
});
it('não inventa: uma sombra em outro formato é erro', () => expect(() => emTrechos('0 0 4px red')).toThrow());
it('a margem cabe a sombra de fora, e a de dentro não pede nenhuma', () => {
  expect(emTrechos('3px 4px 7px rgba(0, 0, 0, 0.5)').margem).toBe(11);
  expect(emTrechos('inset 3px 4px 7px rgba(0, 0, 0, 0.5)').margem).toBe(1);
});
