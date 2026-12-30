import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const mockBatidas: string[] = [];
const mockPrepara = jest.fn();
jest.mock('expo', () => ({
  ...jest.requireActual('expo'),
  requireOptionalNativeModule: (nome: string) =>
    nome === 'BlipenToque' ? { toca: (qual: string) => void mockBatidas.push(qual), prepara: () => mockPrepara() } : null,
}));

const { ActionButton, BlipenUI, Button, Checkbox, HoldButton, IconButton, NavItem, PersonPicker, ScrollRuler, SegmentedControl, Switch, TabBar, TabItem, useScrollRuler } =
  require('../../index') as typeof import('../../index');

const TELA = { frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const poe = (peca: ReactNode, retornoTatil?: boolean) =>
  render(
    <SafeAreaProvider initialMetrics={TELA}>
      <BlipenUI locale="pt-BR" preferencia="light" retornoTatil={retornoTatil}>
        {peca}
      </BlipenUI>
    </SafeAreaProvider>,
  );
const espera = (ms: number) => act(async () => void jest.advanceTimersByTime(ms));
const dedo = (pageX: number, pageY: number) => ({ nativeEvent: { pageX, pageY } });
type Alvo = ReturnType<typeof screen.getByRole>;
/** O dedo desce, fica `ms` e solta em cima da peça. */
async function aperta(alvo: Alvo, ms = 90) {
  await fireEvent(alvo, 'touchStart', dedo(10, 10));
  await fireEvent(alvo, 'pressIn');
  await espera(ms);
  await fireEvent.press(alvo);
  await fireEvent(alvo, 'pressOut');
}

// O relógio só anda para a frente: dois passos muito juntos são um só, também entre um teste e o outro.
let relogio = Date.now();
beforeEach(() => {
  jest.useFakeTimers({ now: (relogio += 60_000) });
  mockBatidas.length = 0;
  mockPrepara.mockClear();
});
afterEach(() => jest.useRealTimers());

describe('retorno tátil', () => {
  it('o botão é uma tecla: bate ao descer e ao subir', async () => {
    await poe(<Button variant="secondary">Cancelar</Button>);
    const botao = screen.getByRole('button');
    await fireEvent(botao, 'pressIn');
    expect(mockPrepara).toHaveBeenCalledTimes(1);
    expect(mockBatidas).toEqual([]);
    await espera(40);
    expect(mockBatidas).toEqual(['afunda']);
    await espera(60);
    await fireEvent.press(botao);
    await fireEvent(botao, 'pressOut');
    expect(mockBatidas).toEqual(['afunda', 'sobe']);
  });

  it.each([['primary'], ['destructive']] as const)('%s desce com firmeza', async (variant) => {
    await poe(<Button variant={variant}>Salvar</Button>);
    await aperta(screen.getByRole('button'));
    expect(mockBatidas).toEqual(['afundaFirme', 'sobe']);
  });

  it('o que fica selecionado bate uma vez só', async () => {
    const pecas: [ReactNode, Parameters<typeof screen.getByRole>][] = [
      [<Button key="b" aria-pressed={false}>Fixar</Button>, ['togglebutton']],
      [<IconButton key="i" icon="star" label="Favorito" pressed={false} />, ['togglebutton']],
      [<Switch key="s" label="Avisos" />, ['switch']],
      [<Checkbox key="c" label="Aceito" />, ['checkbox']],
      [<SegmentedControl key="g" aria-label="Período" options={[{ value: 'dia' }, { value: 'mes' }]} defaultValue="dia" />, ['radio', { name: 'mes' }]],
      [<PersonPicker key="p" people={[{ id: 'a', name: 'Ana' }, { id: 'b', name: 'Bia' }]} />, ['radio', { name: 'Bia' }]],
      [<ActionButton key="a" onAction={() => {}}>Adicionar</ActionButton>, ['button']],
    ];
    for (const [peca, busca] of pecas) {
      mockBatidas.length = 0;
      const { unmount } = await poe(peca);
      await aperta(screen.getByRole(...busca));
      expect([busca[0], mockBatidas]).toEqual([busca[0], ['escolhe']]);
      await unmount();
    }
  });

  it('linha e aba batem uma vez, de leve, ao soltar', async () => {
    await poe(<NavItem icon="key">Senhas</NavItem>);
    await aperta(screen.getByRole('button'));
    expect(mockBatidas).toEqual(['linha']);
    await screen.unmount();
    mockBatidas.length = 0;
    await poe(<TabBar><TabItem icon="key" label="Cofre" /><TabItem icon="star" label="Favoritos" /></TabBar>);
    await fireEvent.press(screen.getByRole('tab', { name: 'Favoritos' }));
    expect(mockBatidas).toEqual(['linha']);
  });

  it('rolar a tela com o dedo em um botão não bate', async () => {
    await poe(<Button>Salvar</Button>);
    const botao = screen.getByRole('button');
    await fireEvent(botao, 'touchStart', dedo(10, 100));
    await fireEvent(botao, 'pressIn');
    await espera(20);
    await fireEvent(botao, 'touchMove', dedo(10, 92));
    await espera(110);
    await fireEvent(botao, 'pressOut');
    expect(mockBatidas).toEqual([]);
  });

  it('um toque curto demais bate uma vez, e não duas juntas', async () => {
    await poe(<Button>Salvar</Button>);
    await aperta(screen.getByRole('button'), 10);
    expect(mockBatidas).toEqual(['afundaFirme']);
  });

  it('o leitor de tela aciona sem o dedo e também bate, todas as vezes', async () => {
    await poe(<Button>Salvar</Button>);
    const botao = screen.getByRole('button');
    await fireEvent.press(botao);
    await fireEvent.press(botao);
    expect(mockBatidas).toEqual(['afundaFirme', 'afundaFirme']);
    // Um dedo depois dele, e ele depois do dedo.
    mockBatidas.length = 0;
    await aperta(botao);
    await fireEvent.press(botao);
    expect(mockBatidas).toEqual(['afundaFirme', 'sobe', 'afundaFirme']);
  });

  it('desligado ou ocupado, nada bate', async () => {
    await poe(<Button disabled>Salvar</Button>);
    await aperta(screen.getByRole('button'));
    await screen.unmount();
    await poe(<Button loading>Salvar</Button>);
    await aperta(screen.getByRole('button'));
    expect(mockBatidas).toEqual([]);
  });

  it('a ação que falha dá a batida do erro', async () => {
    await poe(<ActionButton onAction={() => Promise.reject(new Error('rede'))}>Adicionar</ActionButton>);
    await aperta(screen.getByRole('button'));
    await espera(0);
    expect(mockBatidas).toEqual(['escolhe', 'erro']);
  });

  it('arrastar até o fim: cresce no caminho e termina com o certo', async () => {
    const { gestos } = require('react-native-gesture-handler') as { gestos: { pan: Record<'onBegin' | 'onUpdate', (e: { x: number; absoluteX: number }) => void> } };
    await poe(<HoldButton onConfirm={() => {}}>Arrastar para enviar</HoldButton>);
    await fireEvent(screen.getByRole('button'), 'layout', { nativeEvent: { layout: { width: 320, height: 64 } } });
    await act(async () => gestos.pan.onBegin({ x: 32, absoluteX: 32 }));
    for (let x = 32; x <= 288; x += 8) await act(async () => gestos.pan.onUpdate({ x, absoluteX: x }));
    expect(mockBatidas).toEqual(['afundaFirme', ...Array(7).fill('segura'), 'certo']);
  });

  it('`retornoTatil={false}` desliga tudo', async () => {
    await poe(<><Button>Salvar</Button><Switch label="Avisos" /></>, false);
    await aperta(screen.getByRole('button'));
    await aperta(screen.getByRole('switch'));
    expect(mockBatidas).toEqual([]);
    expect(mockPrepara).not.toHaveBeenCalled();
  });
});

describe('a fileira do SegmentedControl', () => {
  const { gestos } = jest.requireMock('react-native-gesture-handler') as { gestos: { pan: Record<'onActivate' | 'onUpdate' | 'onDeactivate', (e: object) => void> } };
  const NOMES = ['Todos', 'Favoritos', 'Contas', 'Cartões', 'Notas', 'Identidades', 'Viagens', 'Documentos'];
  const fileira = async () => {
    await poe(<SegmentedControl aria-label="Filtro" options={NOMES.map((nome) => ({ value: nome }))} defaultValue="Todos" />);
    await fireEvent(screen.getByLabelText('Filtro').parent!, 'layout', { nativeEvent: { layout: { width: 354 } } });
  };
  const comeca = () => act(async () => gestos.pan.onActivate({ absoluteX: 300 }));
  const leva = (...xs: number[]) => act(async () => xs.forEach((absoluteX) => gestos.pan.onUpdate({ absoluteX })));
  const solta = (velocityX: number) => act(async () => gestos.pan.onDeactivate({ canceled: false, velocityX }));

  it('bate um passo a cada opção que avança com o dedo, na ida e na volta', async () => {
    await fileira();
    await comeca();
    await leva(290);
    expect(mockBatidas).toEqual([]);
    await leva(200);
    expect(mockBatidas).toEqual(['passo']);
    await espera(100);
    await leva(300);
    expect(mockBatidas).toEqual(['passo', 'passo']);
  });

  it('bate também no embalo, depois de soltar', async () => {
    await fileira();
    await comeca();
    await leva(290);
    await solta(-500);
    expect(mockBatidas).toEqual(['passo']);
  });

  it('puxar além da ponta não bate', async () => {
    await fileira();
    await comeca();
    await leva(500, 700);
    await solta(500);
    expect(mockBatidas).toEqual([]);
  });

  it('andando sozinha, depois de um toque na bolinha, só o toque bate', async () => {
    await fileira();
    // Uma rolagem antes: o que ela deixou não pode contar para o toque.
    await comeca();
    await leva(200);
    await solta(0);
    expect(mockBatidas).toEqual(['passo']);
    mockBatidas.length = 0;
    await espera(100);
    await aperta(screen.getByRole('radio', { name: 'Identidades' }));
    expect(mockBatidas).toEqual(['escolhe']);
  });
});

describe('a régua e a lista dela', () => {
  const { gestos } = jest.requireMock<{ gestos: { pan: { enabled: boolean; onBegin: (e: object) => void; onUpdate: (e: object) => void; onFinalize: () => void } } }>('react-native-gesture-handler');
  // 45 riscos: 28 de folga e 44 vãos de 11.
  const ALTO = 28 + 44 * 11;
  let regua: ReturnType<typeof useScrollRuler>;
  const foi = jest.fn();
  function Tela() {
    regua = useScrollRuler();
    return <ScrollRuler link={regua} label="Rolar a lista" tip={(p) => 'ABCDE'[Math.round(p * 4)]!} onScrollTo={foi} />;
  }
  const faz = (passo: () => void) => act(async () => passo());
  /** A lista tem 5.400 de conteúdo e 1.000 de janela: rola 4.400, cem por risco. */
  const rola = (y: number, altura = 5400) => faz(() => regua.list.onScroll({ nativeEvent: { contentOffset: { x: 0, y }, contentSize: { width: 390, height: altura }, layoutMeasurement: { width: 390, height: 1000 } } } as never));
  const abre = async () => {
    foi.mockClear();
    await poe(<Tela />);
    await fireEvent(screen.getByLabelText('Rolar a lista', { includeHiddenElements: true }), 'layout', { nativeEvent: { layout: { height: ALTO } } });
    await rola(0);
  };
  const diz = () => screen.getByLabelText('Rolar a lista').props.accessibilityValue.text;

  it('rolar a lista com o dedo bate a cada risco, também no embalo', async () => {
    await abre();
    await faz(() => regua.list.onScrollBeginDrag());
    await rola(40);
    expect(mockBatidas).toEqual([]);
    await rola(100);
    await espera(50);
    await rola(200);
    expect(mockBatidas).toEqual(['passo', 'passo']);
    await faz(() => regua.list.onScrollEndDrag());
    await faz(() => regua.list.onMomentumScrollBegin());
    await espera(300);
    await rola(300);
    expect(mockBatidas).toHaveLength(3);
    await faz(() => regua.list.onMomentumScrollEnd());
    await espera(50);
    await rola(0);
    expect(mockBatidas).toHaveLength(3);
  });

  it('a lista que anda sozinha, a que passa da ponta e a curta não batem', async () => {
    await abre();
    await rola(2000);
    await faz(() => regua.list.onScrollBeginDrag());
    await espera(50);
    await rola(4400);
    mockBatidas.length = 0;
    await espera(50);
    await rola(4600);
    expect(mockBatidas).toEqual([]);
    await rola(500, 1900);
    expect(mockBatidas).toEqual([]);
    expect(screen.queryByLabelText('Rolar a lista')).toBeNull();
    expect(gestos.pan.enabled).toBe(false);
  });

  it('parou o dedo sem embalo: o que rolar depois não bate', async () => {
    await abre();
    await faz(() => regua.list.onScrollBeginDrag());
    await faz(() => regua.list.onScrollEndDrag());
    await espera(200);
    await rola(1000);
    expect(mockBatidas).toEqual([]);
  });

  it('arrastar a régua leva a lista e bate uma vez por risco, sem contar em dobro o que a lista rola', async () => {
    await abre();
    await faz(() => gestos.pan.onBegin({ y: 14 }));
    expect(mockBatidas).toEqual([]);
    await faz(() => gestos.pan.onUpdate({ y: 14 + 22 * 11 }));
    expect(foi).toHaveBeenLastCalledWith(2200);
    expect(diz()).toBe('C');
    await espera(50);
    await rola(2200);
    expect(mockBatidas).toEqual(['passo']);
    await faz(() => gestos.pan.onUpdate({ y: 9999 }));
    expect(foi).toHaveBeenLastCalledWith(4400);
    await rola(4400);
    await faz(() => gestos.pan.onFinalize());
    expect(diz()).toBe('E');
    expect(mockBatidas).toHaveLength(2);
  });

  it('o leitor de tela anda um risco por vez', async () => {
    await abre();
    const acao = (actionName: string) => fireEvent(screen.getByLabelText('Rolar a lista'), 'accessibilityAction', { nativeEvent: { actionName } });
    await acao('increment');
    expect(foi).toHaveBeenLastCalledWith(100);
    await rola(100);
    await acao('decrement');
    expect(foi).toHaveBeenLastCalledWith(0);
  });
});
