import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Appearance, Text } from 'react-native';

import { tokens } from '../tokens';
import { comoTroca, type Origem } from '../trocaTema';

const ORIGEM: Origem = { x: 340, y: 80 };

const mockNativo = {
  segura: jest.fn<Promise<boolean>, [number]>(async () => true),
  abre: jest.fn(),
  solta: jest.fn(),
};
const mockQuieto = { ligado: false };
const mockAparelho = { tema: 'dark' };
const mockAnima = jest.fn((fim: number, _movimento: unknown, _quieto: boolean) => fim);

// O módulo é pedido quando o arquivo carrega, antes de `mockNativo` existir: por isso cada função só o procura ao ser chamada.
jest.mock('expo', () => ({
  requireOptionalNativeModule: () => ({
    segura: (vez: number) => mockNativo.segura(vez),
    abre: (...args: unknown[]) => mockNativo.abre(...args),
    solta: (vez: number) => mockNativo.solta(vez),
  }),
}));
jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({ __esModule: true, default: () => mockAparelho.tema }));
jest.mock('../movimento', () => ({
  useQuieto: () => mockQuieto.ligado,
  anima: (fim: number, movimento: unknown, quieto: boolean) => mockAnima(fim, movimento, quieto),
}));

const { TemaProvider, useTema } = require('../tema') as typeof import('../tema');

function Tela() {
  const { tema, claro, troca } = useTema();
  return (
    <Text testID="tela" accessibilityHint={String(claro.get())} onPress={() => troca(ORIGEM)}>
      {tema}
    </Text>
  );
}
const app = () => (
  <TemaProvider>
    <Tela />
  </TemaProvider>
);
const abreApp = async () => {
  const tela = await render(app());
  mockAnima.mockClear();
  return tela;
};
const toca = () => act(async () => void fireEvent.press(screen.getByTestId('tela')));
const tema = () => screen.getByTestId('tela').props.children;
const vezes = () => mockNativo.segura.mock.calls.map(([vez]) => vez);

let doSistema: jest.SpyInstance;
beforeEach(() => {
  jest.clearAllMocks();
  mockNativo.segura.mockImplementation(async () => true);
  mockQuieto.ligado = false;
  mockAparelho.tema = 'dark';
  doSistema = jest.spyOn(Appearance, 'setColorScheme').mockImplementation(() => {});
});

describe('a escolha da passagem', () => {
  test.each([
    ['a pessoa tocou na chave', { muda: true, origem: ORIGEM, quieto: false }, 'circulo'],
    ['o aparelho trocou', { muda: true, origem: null, quieto: false }, 'funde'],
    ['a pessoa tocou, com menos movimento', { muda: true, origem: ORIGEM, quieto: true }, 'direta'],
    ['o aparelho trocou, com menos movimento', { muda: true, origem: null, quieto: true }, 'direta'],
    ['a escolha não muda a tela', { muda: false, origem: ORIGEM, quieto: false }, 'nada'],
  ])('%s', (_caso, pedido, passagem) => {
    expect(comoTroca(pedido)).toBe(passagem);
  });
});

describe('no app', () => {
  test('o toque troca o tema na hora e abre o círculo do centro do controle, com os tokens', async () => {
    await abreApp();
    await toca();
    expect(tema()).toBe('light');
    expect(doSistema).toHaveBeenCalledWith('light');
    // As cores trocam sem fundir: quem mostra a passagem é o círculo.
    expect(mockAnima).not.toHaveBeenCalled();
    expect(mockNativo.abre).toHaveBeenCalledTimes(1);
    expect(mockNativo.abre).toHaveBeenCalledWith(vezes()[0], ORIGEM.x, ORIGEM.y, tokens.duracao.theme, [...tokens.curva.theme]);
  });

  test('tocar de novo começa outro círculo e volta ao tema de antes', async () => {
    await abreApp();
    await toca();
    await toca();
    expect(tema()).toBe('dark');
    expect(mockNativo.abre.mock.calls.map(([vez]) => vez)).toEqual(vezes());
    expect(new Set(vezes()).size).toBe(2);
  });

  test('dois toques antes de a tela mudar: vale o último, que volta ao começo', async () => {
    await abreApp();
    await act(async () => {
      const { onPress } = screen.getByTestId('tela').props;
      onPress();
      onPress();
    });
    expect(doSistema.mock.calls).toEqual([['dark']]);
    expect(tema()).toBe('dark');
  });

  test('com "reduzir movimento", troca direto e nem tira a imagem', async () => {
    mockQuieto.ligado = true;
    await abreApp();
    await toca();
    expect(tema()).toBe('light');
    expect(mockNativo.segura).not.toHaveBeenCalled();
    expect(mockAnima).not.toHaveBeenCalled();
  });

  test('quando o aparelho troca, os dois temas se fundem em 340 ms', async () => {
    const tela = await abreApp();
    mockAparelho.tema = 'light';
    await tela.rerender(app());
    expect(tema()).toBe('light');
    expect(mockNativo.segura).not.toHaveBeenCalled();
    expect(mockAnima).toHaveBeenCalledWith(1, expect.objectContaining({ duracao: 340 }), false);
  });

  test.each([
    ['falha', async () => false],
    ['dá erro', async () => Promise.reject(new Error('x'))],
    ['não responde', () => new Promise<boolean>(() => {})],
  ])('se a imagem da tela %s, o tema troca mesmo assim, fundindo', async (_caso, segura) => {
    jest.useFakeTimers();
    mockNativo.segura.mockImplementation(segura);
    await abreApp();
    await toca();
    await act(async () => jest.advanceTimersByTimeAsync(200));
    jest.useRealTimers();
    expect(tema()).toBe('light');
    expect(mockNativo.abre).not.toHaveBeenCalled();
    // A imagem que chegar atrasada não pode mais aparecer.
    expect(mockNativo.solta).toHaveBeenCalledWith(vezes()[0]);
    expect(mockAnima).toHaveBeenCalledWith(1, expect.objectContaining({ duracao: 340 }), false);
  });
});
