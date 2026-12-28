import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { AccessibilityInfo } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  BlipenUI, CallPanel, CodeScanner, ColorPicker, DayList, DockBar, FlowChart, PostCard, ReorderList, RowActions, ShareChart, TimedRequest, TimeRange, WalletCard, type FuncoesDoApp,
} from '../../index';

const TELA = { frame: { x: 0, y: 0, width: 390, height: 800 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const casa = (peca: ReactElement, funcoes?: FuncoesDoApp) => (
  <SafeAreaProvider initialMetrics={TELA}>
    <BlipenUI locale="pt-BR" preferencia="light" funcoes={funcoes}>{peca}</BlipenUI>
  </SafeAreaProvider>
);
const monta = (peca: ReactElement, funcoes?: FuncoesDoApp) => render(casa(peca, funcoes));
const refaz = (peca: ReactElement) => screen.rerender(casa(peca));
const mede = (nome: string, width = 354, height = 300) => fireEvent(screen.getByLabelText(nome), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height } } });
/** Dá um tamanho a tudo o que se mede. Duas voltas: há o que só aparece depois da primeira medida. */
const medeTudo = async (width = 354, height = 40) => {
  for (let volta = 0; volta < 2; volta += 1)
    for (const v of screen.root?.queryAll((x) => typeof x.props.onLayout === 'function') ?? []) await fireEvent(v, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height } } });
};
const toca = (nome: string | RegExp) => fireEvent.press(screen.getByLabelText(nome));
const acao = (nome: string | RegExp, actionName: string) => fireEvent(screen.getByLabelText(nome), 'accessibilityAction', { nativeEvent: { actionName } });
const passa = (ms: number) => act(async () => void jest.advanceTimersByTime(ms));
const { gestos } = jest.requireMock<{ gestos: { pan: Record<string, (e: object) => void> } }>('react-native-gesture-handler');
const avisos = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => {});
beforeEach(() => {
  jest.useFakeTimers();
  avisos.mockClear();
});
afterEach(() => jest.useRealTimers());

describe('DockBar', () => {
  const ABAS = [{ id: 'a', icon: 'all', label: 'Início' }, { id: 'b', icon: 'bell', label: 'Avisos', badge: 2 }] as const;
  it('troca de aba e diz qual está aberta', async () => {
    const onChange = jest.fn();
    await monta(<DockBar items={ABAS} onChange={onChange} />);
    await toca('Avisos, 2');
    expect(onChange.mock.calls).toEqual([['b']]);
    expect(screen.getByLabelText('Avisos, 2').props.accessibilityState.selected).toBe(true);
    expect(screen.queryByLabelText('Criar')).toBeNull();
  });
  it('a opção marca o lugar, e só depois a barra se fecha e avisa, uma vez', async () => {
    const onSelect = jest.fn();
    await monta(<DockBar items={ABAS} actions={[{ id: 'n', label: 'Nova visita', onSelect }]} />);
    await toca('Criar');
    expect(screen.getByLabelText('Fechar').props.accessibilityState.expanded).toBe(true);
    await toca('Nova visita');
    await toca('Nova visita');
    expect(onSelect).not.toHaveBeenCalled();
    await passa(1000);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText('Criar')).toBeTruthy();
  });
});

it.each(['swipe', 'hold'] as const)('RowActions (%s): o leitor de tela chega às ações sem o gesto', async (variant) => {
  const onSelect = jest.fn();
  const onOpen = jest.fn();
  const ANA = { id: 1, title: 'Ana', detail: 'Hoje' };
  await monta(<RowActions variant={variant} items={[ANA]} onOpen={onOpen} actions={[{ id: 'repete', label: 'Repetir', icon: 'refresh', onSelect }]} />);
  // O nome da linha é o texto dela.
  const linha = screen.getByRole('button', { name: /^Ana/ });
  await fireEvent.press(linha);
  expect(onOpen).toHaveBeenCalledWith(ANA);
  expect(linha.props.accessibilityActions).toEqual(expect.arrayContaining([expect.objectContaining({ label: 'Repetir' })]));
  await fireEvent(linha, 'accessibilityAction', { nativeEvent: { actionName: 'repete' } });
  await passa(1000);
  expect(onSelect).toHaveBeenCalledWith(ANA);
});

it('DayList: vazia, diz que não há nada; cheia, lê a linha inteira', async () => {
  await monta(<DayList days={[]} emptyText="Nada por aqui" />);
  expect(screen.getByText('Nada por aqui')).toBeTruthy();
  await refaz(<DayList days={[{ label: 'Hoje', items: [{ time: '09:05', title: 'Entrada', detail: 'Marina', value: 'Liberada', tone: 'good' }] }]} />);
  expect(screen.getByLabelText(/Entrada.*Marina.*Liberada/)).toBeTruthy();
});

describe('CallPanel', () => {
  it('tocando, atende ou recusa', async () => {
    const [atende, recusa] = [jest.fn(), jest.fn()];
    await monta(<CallPanel state="ringing" name="Marina" onAnswer={atende} onDecline={recusa} />);
    await toca('Atender');
    expect(atende).toHaveBeenCalledTimes(1);
    expect(recusa).not.toHaveBeenCalled();
  });
  it('em chamada, conta o tempo e desliga o microfone', async () => {
    const onMutedChange = jest.fn();
    jest.setSystemTime(new Date(2026, 0, 1, 12, 1, 15));
    await monta(<CallPanel state="talking" name="Marina" startedAt={new Date(2026, 0, 1, 12, 0, 0)} onMutedChange={onMutedChange} />);
    await passa(1);
    expect(screen.getByText(/01:15/)).toBeTruthy();
    await passa(1000);
    expect(screen.getByText(/01:16/)).toBeTruthy();
    await toca('Desligar o microfone');
    expect(onMutedChange).toHaveBeenCalledWith(true);
  });
});

describe('TimedRequest', () => {
  it('no fim do prazo, avisa uma vez e tira os botões', async () => {
    const onExpire = jest.fn();
    await monta(<TimedRequest title="Liberar?" seconds={3} onExpire={onExpire} actions={[{ id: 'sim', label: 'Sim', main: true }]} />);
    expect(screen.getByLabelText('Sim')).toBeTruthy();
    await passa(5000);
    expect(onExpire).toHaveBeenCalledTimes(1);
    expect(screen.getByText('O prazo acabou')).toBeTruthy();
    expect(screen.queryByLabelText('Sim')).toBeNull();
  });
  it('se a resposta falhar, diz por quê e deixa tentar de novo; se der certo, mostra o fim', async () => {
    let falha = true;
    const onSelect = jest.fn(async () => {
      if (falha) throw new Error('sem rede');
    });
    await monta(<TimedRequest title="Liberar?" seconds={60} errorText="Sem rede" actions={[{ id: 'sim', label: 'Sim', main: true, doneTitle: 'Liberado', onSelect }]} />);
    await toca('Sim');
    expect(screen.getByText('Sem rede')).toBeTruthy();
    falha = false;
    await toca('Sim');
    await passa(500);
    expect(onSelect).toHaveBeenCalledTimes(2);
    expect(screen.getByText('Liberado')).toBeTruthy();
  });
});

it.each(['ruler', 'clock'] as const)('TimeRange (%s): cada ponta anda sozinha, um passo por vez', async (variant) => {
  const onChange = jest.fn();
  await monta(<TimeRange variant={variant} label="Silêncio" step={15} onChange={onChange} />);
  await medeTudo();
  await acao(/^Começa/, 'increment');
  expect(onChange).toHaveBeenLastCalledWith({ start: '22:15', end: '07:00' });
  await acao(/^Termina/, 'decrement');
  expect(onChange).toHaveBeenLastCalledWith({ start: '22:15', end: '06:45' });
});

describe('ReorderList', () => {
  const L = [{ id: 'a', label: 'Ana' }, { id: 'b', label: 'Bia' }, { id: 'c', label: 'Caio' }];
  it('o leitor de tela sobe e desce a linha e ouve o lugar novo', async () => {
    const onChange = jest.fn();
    await monta(<ReorderList label="Ordem" items={L} onChange={onChange} />);
    await acao(/^Bia: 2/, 'increment');
    expect(onChange.mock.calls).toEqual([[['b', 'a', 'c']]]);
    expect(avisos).toHaveBeenCalledWith('Bia: 1º de 3');
    await acao(/^Ana: 1/, 'increment');
    expect(onChange).toHaveBeenCalledTimes(1);
  });
  it('vale o arrasto solto antes de a tela ser refeita', async () => {
    const onChange = jest.fn();
    await monta(<ReorderList label="Ordem" items={L} onChange={onChange} />);
    // O último gesto montado é o de Caio.
    const pan = gestos.pan;
    await act(async () => {
      pan.onBegin!({ absoluteY: 500 });
      pan.onUpdate!({ absoluteY: 0 });
      pan.onFinalize!({ canceled: false });
    });
    expect(onChange.mock.calls).toEqual([[['c', 'a', 'b']]]);
  });
});

describe('PostCard', () => {
  const C = [{ id: 1, author: 'Ana', text: 'Oi' }, { id: 2, author: 'Rui', text: 'Resposta escondida', replyTo: 1, mine: true }];
  it('as respostas começam ocultas', async () => {
    await monta(<PostCard author="Portaria" title="Aviso" comments={C} defaultOpen onComment={() => {}} />);
    expect(screen.queryByText('Resposta escondida')).toBeNull();
    await fireEvent.press(screen.getByText(/^Ver .*resposta/));
    expect(screen.getByText('Resposta escondida')).toBeTruthy();
  });
  it('responde ao comentário escolhido; se falhar, o texto fica', async () => {
    let falha = true;
    const onComment = jest.fn(async (_texto: string, _aQuem?: string | number) => {
      if (falha) throw new Error('sem rede');
    });
    await monta(<PostCard author="Portaria" title="Aviso" comments={C} defaultOpen onComment={onComment} />);
    await toca('Responder a Ana');
    const campo = () => screen.getByPlaceholderText('Escreva sua resposta');
    await fireEvent.changeText(campo(), ' Certo ');
    await toca('Enviar resposta');
    expect(onComment).toHaveBeenLastCalledWith('Certo', 1);
    expect(screen.getByText('O comentário não foi enviado. Tente de novo.')).toBeTruthy();
    expect(campo().props.value.trim()).toBe('Certo');
    falha = false;
    await toca('Enviar resposta');
    expect(screen.getByPlaceholderText('Escreva um comentário').props.value).toBe('');
  });
  it('curte e descurte, com a conta junto', async () => {
    const onLike = jest.fn();
    await monta(<PostCard author="Portaria" title="Aviso" likes={2} onLike={onLike} />);
    await toca(/^Curtir/);
    expect(onLike).toHaveBeenCalledWith(true);
    expect(screen.getByText('3')).toBeTruthy();
  });
  it('só mostra o botão do link se o app souber copiar', async () => {
    const copiar = jest.fn();
    await monta(<PostCard author="Portaria" title="Aviso" link="https://exemplo.com" />);
    expect(screen.queryByLabelText('Copiar o link')).toBeNull();
    await screen.unmount();
    await monta(<PostCard author="Portaria" title="Aviso" link="https://exemplo.com" />, { copiar });
    await toca('Copiar o link');
    expect(copiar.mock.calls[0]![0]).toBe('https://exemplo.com');
  });
});

it('CodeScanner: sem câmera, leva aos ajustes ou a digitar', async () => {
  const [onSettings, onType] = [jest.fn(), jest.fn()];
  await monta(<CodeScanner state="blocked" onSettings={onSettings} onType={onType} />);
  await toca('Abrir ajustes');
  await toca('Digitar o código');
  expect([onSettings.mock.calls.length, onType.mock.calls.length]).toEqual([1, 1]);
});

describe('WalletCard', () => {
  const CARTOES = [{ id: 'a', name: 'Casa', last4: '1111', bill: { amount: 25, limit: 100 } }, { id: 'b', name: 'Viagem', last4: '2222', bill: { amount: 900, limit: 1000 } }];
  it.each(['queue', 'stack'] as const)('em %s, o toque traz o cartão e a fatura dele', async (variant) => {
    const onChange = jest.fn();
    await monta(<WalletCard variant={variant} cards={CARTOES} currency="BRL" onChange={onChange} />);
    await mede('Cartões');
    expect(screen.getByText('25% do limite')).toBeTruthy();
    await toca('Viagem, final 2222');
    expect(onChange.mock.calls).toEqual([['b']]);
    expect(screen.getByLabelText('Viagem, final 2222').props.accessibilityState.selected).toBe(true);
    expect(screen.getByText('90% do limite')).toBeTruthy();
  });
  it('a fila para em um cartão, sem passar do último', async () => {
    const onChange = jest.fn();
    await monta(<WalletCard cards={CARTOES} currency="BRL" onChange={onChange} />);
    await mede('Cartões');
    await act(async () => {
      gestos.pan.onActivate!({ translationX: -10 });
      gestos.pan.onUpdate!({ translationX: -900 });
      gestos.pan.onDeactivate!({ velocityX: -2000 });
    });
    expect(onChange.mock.calls).toEqual([['b']]);
  });
});

describe('ShareChart', () => {
  const PARTES = [40, 25, 15, 10, 6, 4].map((value, i) => ({ id: `p${i}`, label: `Parte ${i}`, value }));
  it.each(['ring', 'blocks', 'bubbles'] as const)('em %s, tocar em uma parte a destaca', async (variant) => {
    const onChange = jest.fn();
    await monta(<ShareChart variant={variant} parts={PARTES} label="Gastos" onChange={onChange} />);
    await medeTudo();
    const outros = screen.getByLabelText(/^Outros, .*10/);
    await fireEvent.press(outros);
    expect(onChange.mock.calls).toEqual([['outros']]);
    expect(screen.getByLabelText(/^Outros, .*10/).props.accessibilityState.selected).toBe(true);
  });
});

describe('FlowChart', () => {
  const MESES = [{ label: 'Nov', name: 'novembro', in: 100, out: 120 }, { label: 'Dez', name: 'dezembro', in: 200, out: 120 }];
  it.each(['pairs', 'mirror'] as const)('em %s, começa no último e diz o que sobrou ou faltou', async (variant) => {
    await monta(<FlowChart variant={variant} periods={MESES} label="Contas" />);
    expect(screen.getByText('Sobrou em dezembro')).toBeTruthy();
    await toca(/^novembro/);
    expect(screen.getByText('Faltou em novembro')).toBeTruthy();
    expect(screen.getByText('Saiu 20% a mais do que entrou')).toBeTruthy();
  });
  it('na ponte, o começo vem do mês anterior', async () => {
    await monta(<FlowChart variant="bridge" periods={MESES} opening={50} label="Contas" />);
    expect(screen.getByLabelText('dezembro: Tinha 30, Entrou 200, Saiu 120, Ficou 110')).toBeTruthy();
    await toca('Período anterior');
    expect(screen.getByLabelText('novembro: Tinha 50, Entrou 100, Saiu 120, Ficou 30')).toBeTruthy();
  });
});

describe('ColorPicker', () => {
  it('o leitor de tela muda o tom e a claridade', async () => {
    const onChange = jest.fn();
    await monta(<ColorPicker label="Cor da pasta" onChange={onChange} />);
    await mede('Cor da pasta');
    await acao('Tom', 'increment');
    await acao('Claridade', 'decrement');
    expect(onChange).toHaveBeenCalledTimes(2);
    for (const [cor] of onChange.mock.calls) expect(cor).toMatch(/^#[0-9A-F]{6}$/);
  });
  it('desligado, não muda', async () => {
    const onChange = jest.fn();
    await monta(<ColorPicker disabled label="Cor da pasta" onChange={onChange} />);
    await mede('Cor da pasta');
    await acao('Tom', 'increment');
    expect(onChange).not.toHaveBeenCalled();
  });
});
