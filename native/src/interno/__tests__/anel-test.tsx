import { act, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { AccessibilityInfo } from 'react-native';

import { BlipenUI } from '../../base/BlipenUI';
import { caminho, type Destino } from '../../base/traco';
import { Anel } from '../Anel';

const reanimated = jest.requireMock<{ useAnimatedProps: (faz: () => { d: string }) => { d: string }; quadros: { passa: (ms: number) => void; ligado: boolean } }>('react-native-reanimated');
const { quadros } = reanimated;

const casa = (peca: ReactElement) => <BlipenUI locale="pt-BR" preferencia="light">{peca}</BlipenUI>;
const anel = (destino: Destino) => casa(<Anel destino={destino} size={184} raio={80} grosso={8} />);
const relogio = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));
const quadro = async (vezes: number) => {
  for (let i = 0; i < vezes; i += 1) await act(async () => quadros.passa(100));
};

beforeEach(() => {
  jest.useFakeTimers();
  quadros.ligado = false;
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('o anel', () => {
  it.each<[string, Destino, number]>([['até o valor', 0.62, 0.62], ['até fechar', 'cheio', 1]])('vai %s e só então para de pedir quadros, mesmo em um aparelho lento', async (_nome, destino, comp) => {
    await render(anel(destino));
    await relogio(5000);
    await quadro(1);
    expect(quadros.ligado).toBe(true);
    await quadro(40);
    expect(quadros.ligado).toBe(false);
    // No Jest o desenho só é refeito com a peça: refaz e lê os dois traços, o do degradê e o liso.
    const desenha = jest.spyOn(reanimated, 'useAnimatedProps');
    await screen.rerender(anel(destino));
    expect(desenha.mock.results.map((x) => (x.value as { d: string }).d)).toEqual(Array(2).fill(caminho(0, comp, 92, 80)));
  });

  it.each<Destino>(['repouso', 'espera'])('em %s, anda sem parar', async (destino) => {
    await render(anel(destino));
    await relogio(5000);
    await quadro(100);
    expect(quadros.ligado).toBe(true);
  });

  it('volta a andar quando o destino muda depois de parado', async () => {
    await render(anel('cheio'));
    await quadro(40);
    expect(quadros.ligado).toBe(false);
    await screen.rerender(anel('espera'));
    await relogio(5000);
    await quadro(40);
    expect(quadros.ligado).toBe(true);
  });

  it.each<Destino>(['repouso', 'espera', 'cheio'])('com movimento reduzido, em %s para no primeiro quadro', async (destino) => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    await render(anel(destino));
    await quadro(1);
    expect(quadros.ligado).toBe(false);
  });
});
