import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type ReactElement } from 'react';
import { AccessibilityInfo, AppState, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AmountField, BlipenUI, FlightPoint, HoldButton, PersonPicker, ProgressBar, Receipt, SendFlight, type AmountFieldProps, type FuncoesDoApp } from '../../index';
import { caixaDe } from '../../interno/viagem';

jest.mock('../../interno/viagem', () => ({ ...jest.requireActual<object>('../../interno/viagem'), caixaDe: jest.fn(() => null) }));
const { gestos } = jest.requireMock<{ gestos: { pan: { enabled: boolean; onBegin: () => void; onFinalize: () => void } } }>('react-native-gesture-handler');
const { quadros } = jest.requireMock<{ quadros: { passa: (ms: number) => void; ligado: boolean } }>('react-native-reanimated');

const TELA = { frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const casa = (peca: ReactElement, locale = 'pt-BR', funcoes?: FuncoesDoApp) => (
  <SafeAreaProvider initialMetrics={TELA}>
    <BlipenUI locale={locale} preferencia="light" funcoes={funcoes}>{peca}</BlipenUI>
  </SafeAreaProvider>
);
const monta = (peca: ReactElement, locale?: string, funcoes?: FuncoesDoApp) => render(casa(peca, locale, funcoes));
const liso = (x: string) => x.replace(/\s/g, ' ');
const ditos: string[] = [];
jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation((x) => void ditos.push(x));
jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation((x) => void ditos.push(x));
beforeEach(() => {
  jest.useFakeTimers();
  ditos.length = 0;
  quadros.ligado = false;
});
afterEach(() => jest.useRealTimers());
const passa = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));

describe('HoldButton', () => {
  const desce = () => act(async () => gestos.pan.onBegin());
  const sobe = () => act(async () => gestos.pan.onFinalize());
  /** Segura por `ms`, em quadros de 50. */
  const segura = async (ms: number) => {
    for (let i = 0; i < ms; i += 50) {
      await passa(50);
      await act(async () => quadros.passa(50));
    }
  };
  const botao = () => screen.getByRole('button');

  it('só faz se segurar até o fim, e uma vez só', async () => {
    const onConfirm = jest.fn();
    await monta(<HoldButton onConfirm={onConfirm} doneLabel="Enviado">Segurar para enviar</HoldButton>);
    await desce();
    await segura(1250);
    expect(onConfirm).not.toHaveBeenCalled();
    await segura(100);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Enviado')).toBeTruthy();
    await sobe();
    await desce();
    await segura(1500);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(ditos).toEqual(['Enviado']);
  });

  it('soltar antes volta tudo; um toque curto explica o gesto', async () => {
    const onConfirm = jest.fn();
    await monta(<HoldButton onConfirm={onConfirm}>Segurar para enviar</HoldButton>);
    await desce();
    await segura(1000);
    await sobe();
    await segura(2000);
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByText('Segurar para enviar')).toBeTruthy();
    // Recomeça do zero.
    await desce();
    await segura(1000);
    expect(onConfirm).not.toHaveBeenCalled();
    await sobe();
    await desce();
    await segura(100);
    await sobe();
    expect(screen.getByText('Segure até o fim')).toBeTruthy();
    await passa(1900);
    expect(screen.getByText('Segurar para enviar')).toBeTruthy();
  });

  it('a tela que travou não leva o tempo sozinho ao fim', async () => {
    const onConfirm = jest.fn();
    await monta(<HoldButton onConfirm={onConfirm}>Segurar para enviar</HoldButton>);
    await desce();
    await act(async () => quadros.passa(5000));
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('o app que vai para trás de outro solta o botão', async () => {
    const escuta = jest.mocked(AppState.addEventListener);
    const onConfirm = jest.fn();
    await monta(<HoldButton onConfirm={onConfirm}>Segurar para enviar</HoldButton>);
    const muda = escuta.mock.calls.filter(([nome]) => nome === 'change').at(-1)![1] as (estado: string) => void;
    await desce();
    await segura(1000);
    await act(async () => muda('inactive'));
    await segura(1000);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('com o leitor de tela, o primeiro toque pergunta e o segundo faz', async () => {
    const onConfirm = jest.fn();
    await monta(<HoldButton onConfirm={onConfirm} againLabel="Toque de novo para enviar">Segurar para enviar</HoldButton>);
    const toca = () => fireEvent(botao(), 'accessibilityTap');
    await toca();
    expect(ditos).toEqual(['Toque de novo para enviar']);
    // O mesmo toque, repetido pelo sistema.
    await passa(100);
    await toca();
    expect(onConfirm).not.toHaveBeenCalled();
    await passa(500);
    await toca();
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('sem o segundo toque, a pergunta some', async () => {
    const onConfirm = jest.fn();
    await monta(<HoldButton onConfirm={onConfirm}>Segurar para enviar</HoldButton>);
    await fireEvent(botao(), 'accessibilityTap');
    await passa(6100);
    expect(screen.getByText('Segurar para enviar')).toBeTruthy();
    await fireEvent(botao(), 'accessibilityTap');
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('se falhar, avisa e deixa segurar de novo', async () => {
    const onConfirm = jest.fn().mockRejectedValueOnce(new Error('rede')).mockResolvedValue(undefined);
    await monta(<HoldButton onConfirm={onConfirm} errorText={(e) => `Falhou: ${(e as Error).message}`}>Segurar para enviar</HoldButton>);
    await desce();
    await segura(1400);
    await sobe();
    expect(screen.getByText('Falhou: rede')).toBeTruthy();
    expect(screen.getByText('Segurar e tentar de novo')).toBeTruthy();
    await desce();
    await segura(1400);
    expect(onConfirm).toHaveBeenCalledTimes(2);
    expect(screen.getByText('Pronto')).toBeTruthy();
  });

  it('desligado, não responde ao dedo nem ao leitor; o tempo mínimo é 600 ms', async () => {
    const onConfirm = jest.fn();
    const { rerender } = await monta(<HoldButton disabled onConfirm={onConfirm}>Segurar para enviar</HoldButton>);
    expect(gestos.pan.enabled).toBe(false);
    await desce();
    await segura(1500);
    await fireEvent(botao(), 'accessibilityTap');
    expect(onConfirm).not.toHaveBeenCalled();
    expect(ditos).toEqual([]);
    await rerender(casa(<HoldButton duration={50} onConfirm={onConfirm}>Segurar para enviar</HoldButton>));
    await desce();
    await segura(500);
    expect(onConfirm).not.toHaveBeenCalled();
    await segura(150);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});

describe('AmountField', () => {
  const mudou = jest.fn();
  beforeEach(() => mudou.mockClear());
  function Campo({ comeco = '', ...resto }: { comeco?: string } & Partial<AmountFieldProps>) {
    const [v, setV] = useState(comeco);
    return <AmountField currency="BRL" balance={428000} steps={[5000, 10000]} value={v} onChange={(x) => { mudou(x); setV(x); }} {...resto} />;
  }
  const campo = () => screen.getByLabelText('Valor');

  it('os dígitos entram pelos centavos, e o que se apaga sai por eles', async () => {
    await monta(<Campo />);
    expect(campo().props.value).toBe('0,00');
    await fireEvent.changeText(campo(), '0,005');
    await fireEvent.changeText(campo(), '0,053');
    expect(campo().props.value).toBe('0,53');
    await fireEvent.changeText(campo(), '0,5');
    await fireEvent.changeText(campo(), '0,0');
    expect(mudou.mock.calls.flat()).toEqual(['5', '53', '5', '']);
  });

  it('com o cursor fora do lugar, o dígito entra pelos centavos assim mesmo', async () => {
    await monta(<Campo comeco="10000" />);
    await fireEvent.changeText(campo(), '5100,00');
    expect(campo().props.value).toBe('1.000,05');
  });

  it('os atalhos somam, "Tudo" usa o saldo, e o que sobra acompanha', async () => {
    await monta(<Campo comeco="26000" />);
    expect(liso(campo().props.accessibilityHint)).toBe('Sobram R$ 4.020,00. Saldo R$ 4.280,00');
    await fireEvent.press(screen.getByLabelText(/^Somar R\$\s50$/));
    expect(campo().props.value).toBe('310,00');
    await fireEvent.press(screen.getByLabelText('Usar todo o saldo'));
    expect(campo().props.value).toBe('4.280,00');
    expect(liso(campo().props.accessibilityHint)).toBe('Sobram R$ 0,00. Saldo R$ 4.280,00');
  });

  it('acima do saldo, avisa e diz quanto falta', async () => {
    await monta(<Campo comeco="512000" />);
    expect(liso(ditos.join())).toBe('Seu saldo é R$ 4.280,00. Diminua o valor.');
    expect(liso(campo().props.accessibilityHint)).toBe('Faltam R$ 840,00. Saldo R$ 4.280,00');
  });

  it('passa de nove dígitos: o último não entra', async () => {
    await monta(<Campo comeco="123456789" />);
    await fireEvent.changeText(campo(), '1.234.567,890');
    expect(mudou).not.toHaveBeenCalled();
  });

  it('desligado, nada muda; em outro idioma, a moeda vai para o outro lado', async () => {
    const { rerender } = await monta(<Campo comeco="26000" disabled />);
    await fireEvent.press(screen.getByLabelText('Usar todo o saldo'));
    expect(mudou).not.toHaveBeenCalled();
    expect(campo().props.editable).toBe(false);
    await rerender(casa(<Campo comeco="26000" currency="EUR" />, 'de'));
    expect(liso(screen.getByLabelText('Betrag').props.accessibilityHint)).toContain('4.020,00 €');
  });
});

describe('PersonPicker', () => {
  const PESSOAS = [{ id: 'nina', name: 'Nina Prado' }, { id: 'caio', name: 'Caio Lemos', shortName: 'Cacá' }];

  it('mostra o primeiro nome, diz o nome inteiro e escolhe uma só', async () => {
    const onChange = jest.fn();
    await monta(<PersonPicker people={PESSOAS} defaultValue="nina" onChange={onChange} />);
    expect(screen.getByText('Nina')).toBeTruthy();
    expect(screen.getByText('Cacá')).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'Nina Prado', checked: true })).toBeTruthy();
    await fireEvent.press(screen.getByRole('radio', { name: 'Caio Lemos', checked: false }));
    expect(onChange.mock.calls).toEqual([['caio']]);
    expect(screen.getByRole('radio', { name: 'Caio Lemos', checked: true })).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'Nina Prado', checked: false })).toBeTruthy();
  });

  it('"Outra" só aparece com quem a abra; desligada, a fila não responde', async () => {
    const onOther = jest.fn();
    const onChange = jest.fn();
    const { rerender } = await monta(<PersonPicker people={PESSOAS} />);
    expect(screen.queryByLabelText('Outra pessoa')).toBeNull();
    await rerender(casa(<PersonPicker people={PESSOAS} onOther={onOther} />));
    await fireEvent.press(screen.getByLabelText('Outra pessoa'));
    expect(onOther).toHaveBeenCalledTimes(1);
    await rerender(casa(<PersonPicker disabled people={PESSOAS} onOther={onOther} onChange={onChange} />));
    await fireEvent.press(screen.getByLabelText('Outra pessoa'));
    await fireEvent.press(screen.getByLabelText('Nina Prado'));
    expect([onOther.mock.calls.length, onChange.mock.calls.length]).toEqual([1, 0]);
  });
});

describe('Receipt', () => {
  const DADOS = [{ label: 'Data', value: 'Hoje, 09:41' }, { label: 'Código', value: '7K2Q-0941' }];

  it('copia o comprovante inteiro pela função do app, e sem ela não há botão', async () => {
    const copiar = jest.fn();
    const { rerender } = await monta(<Receipt title="R$ 260,00" detail="para Nina Prado" rows={DADOS} />, 'pt-BR', { copiar });
    expect(screen.getByLabelText('Comprovante. Enviado: R$ 260,00. para Nina Prado')).toBeTruthy();
    expect(screen.getByLabelText('Código: 7K2Q-0941')).toBeTruthy();
    await fireEvent.press(screen.getByText('Copiar comprovante'));
    expect(copiar).toHaveBeenCalledWith('Enviado: R$ 260,00\npara Nina Prado\nData: Hoje, 09:41\nCódigo: 7K2Q-0941');
    expect(screen.getByText('Copiado')).toBeTruthy();
    expect(ditos).toEqual(['Copiado']);
    await passa(1900);
    expect(screen.getByText('Copiar comprovante')).toBeTruthy();
    await rerender(casa(<Receipt title="R$ 260,00" />));
    expect(screen.queryByText('Copiar comprovante')).toBeNull();
  });

  it('se não der para copiar, diz', async () => {
    await monta(<Receipt title="R$ 260,00" />, 'pt-BR', { copiar: () => Promise.reject(new Error('x')) });
    await fireEvent.press(screen.getByText('Copiar comprovante'));
    expect(screen.getByText('Não deu para copiar')).toBeTruthy();
  });

  it('o que falhou se tenta de novo, um pedido por vez, e o estado novo é dito', async () => {
    let ok!: () => void;
    const onRetry = jest.fn(() => new Promise<void>((r) => (ok = r)));
    const { rerender } = await monta(<Receipt status="failed" title="R$ 260,00" onRetry={onRetry} />, 'pt-BR', { copiar: () => {} });
    expect(screen.queryByText('Copiar comprovante')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    await rerender(casa(<Receipt status="done" title="R$ 260,00" onRetry={onRetry} />));
    await act(async () => ok());
    expect(ditos).toEqual(['Enviado: R$ 260,00']);
    expect(screen.queryByText('Tentar de novo')).toBeNull();
  });
});

describe('SendFlight', () => {
  // No Jest nada tem medida: cada ponta recebe a sua.
  const comMedida = (sim: boolean) => jest.mocked(caixaDe).mockReturnValue(sim ? ({ left: 0, top: 0, width: 100, height: 40 } as ReturnType<typeof caixaDe>) : null);
  afterEach(() => comMedida(false));
  const onArrive = jest.fn();
  const onEnd = jest.fn();
  beforeEach(() => [onArrive, onEnd].forEach((f) => f.mockClear()));
  const tela = (active: boolean, comPontas = true) => (
    <SendFlight active={active} onArrive={onArrive} onEnd={onEnd}>
      {comPontas ? <FlightPoint side="to"><Text>Nina</Text></FlightPoint> : null}
      <FlightPoint side="from"><Text>R$ 260,00</Text></FlightPoint>
    </SendFlight>
  );

  it('sem uma das pontas, avisa na hora, uma vez só', async () => {
    const { rerender } = await monta(tela(false, false));
    await rerender(casa(tela(true, false)));
    await rerender(casa(tela(true, false)));
    expect([onArrive.mock.calls.length, onEnd.mock.calls.length]).toEqual([1, 1]);
  });

  it('a tela que já abre com o valor entregue não avisa', async () => {
    await monta(tela(true));
    await passa(2000);
    expect(onArrive).not.toHaveBeenCalled();
    expect(onEnd).not.toHaveBeenCalled();
  });

  it('com as pontas, avisa ao chegar e ao se recolher; desfeito no caminho, não avisa', async () => {
    comMedida(true);
    const { rerender } = await monta(tela(false));
    await rerender(casa(tela(true)));
    await passa(400);
    expect(onArrive).not.toHaveBeenCalled();
    await passa(50);
    expect(onArrive).toHaveBeenCalledTimes(1);
    expect(onEnd).not.toHaveBeenCalled();
    await passa(400);
    expect(onEnd).toHaveBeenCalledTimes(1);
    await rerender(casa(tela(false)));
    await rerender(casa(tela(true)));
    await passa(100);
    await rerender(casa(tela(false)));
    await passa(2000);
    expect([onArrive.mock.calls.length, onEnd.mock.calls.length]).toEqual([1, 1]);
  });
});

describe('a barra', () => {
  it('só para de se mexer quando chega ao valor, mesmo em um aparelho lento', async () => {
    await monta(<ProgressBar label="Envio" value={80} />);
    await passa(5000);
    await act(async () => quadros.passa(100));
    expect(quadros.ligado).toBe(true);
    for (let i = 0; i < 40; i += 1) await act(async () => quadros.passa(100));
    expect(quadros.ligado).toBe(false);
  });
});
