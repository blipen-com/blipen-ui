import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';
import { AccessibilityInfo, Dimensions, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BlipenUI, LoadMore, type LoadMoreProps } from '../../index';

const TELA = { frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const avisos = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
const foco = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
const ditos = () => avisos.mock.calls.map(([frase]) => frase);

/** Uma busca que o teste termina quando quer. */
let responde: { certo: () => void; falha: () => void };
const pedidos = jest.fn();
function Lista({ total, comConta = true, ...resto }: { total: number; comConta?: boolean } & Partial<LoadMoreProps>) {
  const [n, setN] = useState(50);
  const onMore = async () => {
    pedidos();
    await new Promise<void>((ok, nao) => {
      responde = { certo: ok, falha: () => nao(new Error('rede')) };
    });
    setN((x) => Math.min(total, x + 50));
  };
  return (
    <SafeAreaProvider initialMetrics={TELA}>
      <BlipenUI locale="pt-BR" preferencia="light">
        <LoadMore count={n} total={comConta ? total : undefined} hasMore={n < total} onMore={onMore} {...resto} />
      </BlipenUI>
    </SafeAreaProvider>
  );
}
const toca = (nome: string) => fireEvent.press(screen.getByRole('button', { name: nome }));
const termina = (como: 'certo' | 'falha') => act(async () => responde[como]());

beforeEach(() => {
  avisos.mockClear();
  foco.mockClear();
  pedidos.mockClear();
});

describe('LoadMore', () => {
  it('um pedido por vez: enquanto busca, o botão espera e a conta fica', async () => {
    await render(<Lista total={156} />);
    const onPress = screen.getByRole('button', { name: 'Ver mais' });
    await fireEvent.press(onPress);
    await fireEvent.press(onPress);
    expect(pedidos).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Ver mais', busy: true })).toBeTruthy();
    expect(screen.getByText('50 de 156')).toBeTruthy();
    await termina('certo');
    expect(screen.getByText('100 de 156')).toBeTruthy();
    expect(ditos()).toEqual(['50 linhas novas']);
    expect(foco).not.toHaveBeenCalled();
    await toca('Ver mais');
    expect(pedidos).toHaveBeenCalledTimes(2);
  });

  it('falhou: a frase no lugar da conta, dita uma vez a cada falha, e depois a conta volta', async () => {
    await render(<Lista total={156} />);
    await toca('Ver mais');
    await termina('falha');
    expect(screen.getByText('Não deu para buscar o resto.')).toBeTruthy();
    expect(screen.queryByText('50 de 156')).toBeNull();
    await toca('Tentar de novo');
    expect(ditos()).toHaveLength(1);
    await termina('falha');
    expect(ditos()).toEqual(['Não deu para buscar o resto.', 'Não deu para buscar o resto.']);
    await toca('Tentar de novo');
    await termina('certo');
    expect(screen.queryByText('Não deu para buscar o resto.')).toBeNull();
    expect(screen.getByText('100 de 156')).toBeTruthy();
    expect(ditos()).toHaveLength(3);
  });

  it('acabou: o botão some, o foco vai para o fim, e depois vem o aviso', async () => {
    await render(<Lista total={56} />);
    await toca('Ver mais');
    await termina('certo');
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('56 de 56')).toBeTruthy();
    expect(foco).toHaveBeenCalledTimes(1);
    expect(ditos()).toEqual(['6 linhas novas']);
    expect(foco.mock.invocationCallOrder[0]!).toBeLessThan(avisos.mock.invocationCallOrder[0]!);
  });

  it('sem total, ou com um que não combina, só o botão; no fim, um nome para o leitor de tela', async () => {
    await render(<Lista total={56} comConta={false} />);
    expect(screen.queryByText(/ de /)).toBeNull();
    await toca('Ver mais');
    await termina('certo');
    expect(screen.getByLabelText('Fim da lista')).toBeTruthy();
    await render(<Lista total={56} hasMore={false} />);
    expect(screen.queryByText(/ de /)).toBeNull();
    // Uma lista que já abre inteira não leva o foco.
    expect(foco).toHaveBeenCalledTimes(1);
  });

  it('os textos do app entram no lugar dos da peça', async () => {
    await render(<Lista total={56} label="Ver mais antigas" retryLabel="De novo" errorText={(e) => `Falhou: ${(e as Error).message}`} countText={(n, t) => `${n}/${t}`} addedText={(n) => `${n} registros`} />);
    expect(screen.getByText('50/56')).toBeTruthy();
    await toca('Ver mais antigas');
    await termina('falha');
    expect(screen.getByText('Falhou: rede')).toBeTruthy();
    await toca('De novo');
    await termina('certo');
    expect(ditos()).toEqual(['Falhou: rede', '6 registros']);
  });

  // Aqui não há medida de tela: o teste confere o pedido feito ao layout. O botão só desce quando a base da frase não cabe.
  it('falhou: a frase cede a largura até a palavra mais longa, que cresce com a letra, e o botão fica à direita', async () => {
    const deFabrica = Dimensions.get('window');
    const base = async (fontScale: number) => {
      Dimensions.set({ window: { ...deFabrica, fontScale } });
      const tela = await render(<Lista total={156} />);
      await toca('Ver mais');
      await termina('falha');
      const frase = StyleSheet.flatten(screen.getByLabelText('Não deu para buscar o resto.').props.style);
      expect(frase).toMatchObject({ flexGrow: 1, flexShrink: 1 });
      expect(StyleSheet.flatten(screen.getByRole('button', { name: 'Tentar de novo' }).props.style)).toMatchObject({ marginStart: 'auto' });
      await tela.unmount();
      // Com `flexBasis`, o Yoga ficaria com a largura da conta, que estava na mesma vista.
      expect(frase).not.toHaveProperty('flexBasis');
      return frase.width as number;
    };
    const comum = await base(1);
    // 320 de tela, 24 de margem de cada lado, 12 de vão e 134 do botão: a frase precisa caber no que sobra.
    expect(comum).toBeLessThanOrEqual(320 - 48 - 12 - 134);
    // Com a letra em 200%, o botão passa de 210, e ela não cabe mais ao lado.
    expect(await base(2)).toBeGreaterThan(320 - 48 - 12 - 210);
    Dimensions.set({ window: deFabrica });
  });
});
