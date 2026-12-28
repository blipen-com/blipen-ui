import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { AccessibilityInfo } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ActionButton, BlipenUI, Conversation, DayStrip, FeatureGrid, VoiceBar, VoiceDial, type ConversationMessage, type DayStripItem, type VoiceDialState } from '../../index';

const TELA = { frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const casa = (peca: ReactElement, locale = 'pt-BR') => (
  <SafeAreaProvider initialMetrics={TELA}>
    <BlipenUI locale={locale} preferencia="light">{peca}</BlipenUI>
  </SafeAreaProvider>
);
const monta = (peca: ReactElement, locale?: string) => render(casa(peca, locale));
const refaz = (peca: ReactElement) => screen.rerender(casa(peca));
/** Uma promessa que o teste resolve ou recusa na hora que quiser. */
const promessa = () => {
  let ok!: () => void;
  let falha!: (e: Error) => void;
  const p = new Promise<void>((a, b) => ((ok = a), (falha = b)));
  return { p, ok: () => act(async () => ok()), falha: (e = new Error('sem rede')) => act(async () => falha(e)) };
};
const avisos = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => {});
beforeEach(() => avisos.mockClear());

describe.each([['VoiceDial', VoiceDial], ['VoiceBar', VoiceBar]] as const)('%s', (_nome, Peca) => {
  it.each<[VoiceDialState, string, string]>([['idle', 'Pronto', 'Falar com o assistente'], ['listening', 'Ouvindo', 'Parar de ouvir'], ['thinking', 'Pensando', 'Cancelar'], ['speaking', 'Falando', 'Parar a resposta']])(
    'em %s mostra "%s", e o botão diz o que o toque faz',
    async (state, onde, acao) => {
      const onClick = jest.fn();
      await monta(<Peca state={state} onClick={onClick} />);
      expect(screen.getByText(onde)).toBeTruthy();
      await fireEvent.press(screen.getByRole('button', { name: acao }));
      expect(onClick).toHaveBeenCalledTimes(1);
    },
  );

  it('parado e sem texto, mostra a dica; com texto, as palavras, lidas como uma frase só', async () => {
    await monta(<Peca hint="Diga algo" />);
    expect(screen.getByText('Diga algo')).toBeTruthy();
    await refaz(<Peca state="listening" text="Bom dia a todos" hint="Diga algo" />);
    expect(screen.queryByText('Diga algo')).toBeNull();
    expect(screen.getByLabelText('Bom dia a todos')).toBeTruthy();
    expect(screen.getByText('todos')).toBeTruthy();
  });

  it('a mudança de estado é dita ao leitor de tela, a primeira não', async () => {
    await monta(<Peca />);
    expect(avisos).not.toHaveBeenCalled();
    await refaz(<Peca state="listening" />);
    expect(avisos.mock.calls).toEqual([['Ouvindo']]);
  });

  it('desligada, não responde', async () => {
    const onClick = jest.fn();
    await monta(<Peca disabled onClick={onClick} aria-label="Assistente" />);
    await fireEvent.press(screen.getByLabelText('Assistente'));
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('Conversation', () => {
  const OI: ConversationMessage[] = [{ id: 1, from: 'them', text: 'Oi' }];
  const campo = () => screen.getByLabelText('Mensagem');
  const envia = () => fireEvent.press(screen.getByLabelText('Enviar mensagem'));

  it('envia sem as sobras, limpa o campo e não envia vazio', async () => {
    const onSend = jest.fn();
    await monta(<Conversation messages={OI} onSend={onSend} />);
    await envia();
    await fireEvent.changeText(campo(), '  Bom dia ');
    await envia();
    expect(onSend.mock.calls).toEqual([['Bom dia']]);
    expect(campo().props.value).toBe('');
    await fireEvent.changeText(campo(), 'Pelo teclado');
    await fireEvent(campo(), 'submitEditing');
    expect(onSend).toHaveBeenLastCalledWith('Pelo teclado');
  });

  it('se falhar, o texto volta antes do que já foi escrito, com o aviso, que sai ao escrever', async () => {
    const envio = promessa();
    const onSend = jest.fn(() => envio.p);
    await monta(<Conversation messages={OI} onSend={onSend} />);
    await fireEvent.changeText(campo(), 'Primeira');
    await envia();
    await fireEvent.changeText(campo(), 'segunda');
    await envia();
    expect(onSend).toHaveBeenCalledTimes(1);
    await envio.falha();
    expect(campo().props.value).toBe('Primeira segunda');
    expect(screen.getByText('A mensagem não foi enviada. Tente de novo.')).toBeTruthy();
    await fireEvent.changeText(campo(), 'Outra');
    await envia();
    expect(onSend).toHaveBeenLastCalledWith('Outra');
  });

  it('com o campo vazio, dita; com texto, envia; ditando, para', async () => {
    const onDictate = jest.fn();
    await monta(<Conversation messages={OI} onSend={() => {}} onDictate={onDictate} />);
    await fireEvent.press(screen.getByLabelText('Ditar'));
    expect(onDictate).toHaveBeenCalledTimes(1);
    await fireEvent.changeText(campo(), 'Oi');
    expect(screen.queryByLabelText('Ditar')).toBeNull();
    await refaz(<Conversation messages={OI} onSend={() => {}} onDictate={onDictate} dictating />);
    expect(screen.getByLabelText('Parar de ditar')).toBeTruthy();
  });

  it('uma sugestão é enviada ao toque, e desligada, nada é enviado', async () => {
    const onSend = jest.fn();
    await monta(<Conversation messages={OI} onSend={onSend} suggestions={['Adiar']} />);
    await fireEvent.press(screen.getByLabelText('Adiar'));
    expect(onSend.mock.calls).toEqual([['Adiar']]);
    await refaz(<Conversation messages={OI} onSend={onSend} suggestions={['Adiar']} disabled />);
    await fireEvent.press(screen.getByLabelText('Adiar'));
    expect(onSend).toHaveBeenCalledTimes(1);
    expect(campo().props.editable).toBe(false);
  });

  it('diz quem falou, e só a resposta que chega é anunciada', async () => {
    const eu: ConversationMessage = { id: 2, from: 'me', text: 'Tudo bem?' };
    await monta(<Conversation messages={OI} onSend={() => {}} theirName="Ana" />);
    expect(screen.getByLabelText('Ana: Oi')).toBeTruthy();
    await refaz(<Conversation messages={[...OI, eu]} onSend={() => {}} theirName="Ana" />);
    expect(screen.getByLabelText('Você: Tudo bem?')).toBeTruthy();
    expect(avisos).not.toHaveBeenCalled();
    await refaz(<Conversation messages={[...OI, eu, { id: 3, from: 'them', text: 'Tudo' }]} onSend={() => {}} theirName="Ana" />);
    expect(avisos.mock.calls).toEqual([['Ana: Tudo']]);
  });
});

describe('DayStrip', () => {
  const DIA: DayStripItem[] = [{ time: '12:30', label: 'Almoço' }, { time: '07:30', label: 'Café' }, { time: '09:00', label: 'Reunião' }];
  const pe = () => JSON.stringify(screen.toJSON());

  it('põe em ordem, marca o que passou e diz quanto falta', async () => {
    await monta(<DayStrip items={DIA} now="08:10" />);
    expect(screen.getAllByRole('text').map((x) => x.props.accessibilityLabel).filter(Boolean)).toEqual(['7:30, Café, já passou', '9:00, Reunião', '12:30, Almoço']);
    expect(pe()).toContain('50 min');
  });

  it('a hora que mudou aparece na linha de baixo e é anunciada', async () => {
    await monta(<DayStrip items={DIA} now="08:10" />);
    await refaz(<DayStrip items={DIA.map((x) => (x.label === 'Reunião' ? { ...x, time: '09:30', was: '09:00' } : x))} now="08:10" />);
    expect(screen.getByText('9:00', { exact: true }).props.style.flat(9)).toContainEqual({ textDecorationLine: 'line-through' });
    expect(avisos).toHaveBeenCalledTimes(1);
    expect(avisos.mock.calls[0]![0]).toMatch(/Reunião.*9:00.*9:30/);
  });

  it('no fim do dia, diz que acabou; em inglês, AM e PM ficam à parte', async () => {
    await monta(<DayStrip items={DIA} now="21:00" doneText="Fim" />, 'en');
    expect(screen.getByText('Fim')).toBeTruthy();
    expect(screen.getByLabelText('12:30 PM, Almoço, already past')).toBeTruthy();
    expect(screen.getByText('PM')).toBeTruthy();
  });

  it('sem `now`, segue o relógio do aparelho', async () => {
    jest.useFakeTimers({ now: new Date(2026, 0, 5, 8, 59, 30) });
    await monta(<DayStrip items={DIA} />);
    expect(pe()).toContain('1 min');
    await act(async () => jest.advanceTimersByTimeAsync(40_000));
    expect(pe()).toContain('3 h 30 min');
    await screen.unmount();
    jest.useRealTimers();
  });
});

describe('ActionButton', () => {
  it('faz uma vez só, vira texto e abre o Desfazer, que volta ao começo', async () => {
    const [ida, volta] = [promessa(), promessa()];
    const onAction = jest.fn(() => ida.p);
    await monta(<ActionButton onAction={onAction} onUndo={() => volta.p} busyLabel="Adicionando" doneLabel="No calendário">Adicionar</ActionButton>);
    expect(screen.queryByRole('button', { name: 'Desfazer' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Adicionar' }));
    await fireEvent.press(screen.getByLabelText('Adicionando'));
    expect(onAction).toHaveBeenCalledTimes(1);
    await ida.ok();
    const feito = screen.getByLabelText('No calendário');
    expect(feito.props.accessibilityRole).toBe('text');
    expect(feito.props.accessibilityState?.disabled).toBeFalsy();
    expect(avisos.mock.calls).toEqual([['Adicionando'], ['No calendário']]);
    await fireEvent.press(screen.getByRole('button', { name: 'Desfazer' }));
    await volta.ok();
    expect(screen.getByRole('button', { name: 'Adicionar' })).toBeTruthy();
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('se falhar, avisa e deixa tentar de novo', async () => {
    const vezes = [promessa(), promessa()];
    const onAction = jest.fn<Promise<void>, []>().mockReturnValueOnce(vezes[0]!.p).mockReturnValueOnce(vezes[1]!.p);
    await monta(<ActionButton onAction={onAction} errorText={(e) => `Erro: ${(e as Error).message}`}>Enviar</ActionButton>);
    await fireEvent.press(screen.getByLabelText('Enviar'));
    await vezes[0]!.falha();
    expect(screen.getByText('Erro: sem rede')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));
    await vezes[1]!.ok();
    expect(screen.getByLabelText('Pronto')).toBeTruthy();
  });

  it('já feito, começa feito e não anuncia; desligado, não faz', async () => {
    const onAction = jest.fn();
    await monta(<><ActionButton defaultDone doneLabel="Feito" onAction={onAction}>Um</ActionButton><ActionButton disabled onAction={onAction}>Dois</ActionButton></>);
    await fireEvent.press(screen.getByLabelText('Feito'));
    await fireEvent.press(screen.getByLabelText('Dois'));
    expect(onAction).not.toHaveBeenCalled();
    expect(avisos).not.toHaveBeenCalled();
  });
});

it('FeatureGrid: os principais vêm antes, seja qual for a ordem', async () => {
  await monta(<FeatureGrid label="Incluído" items={[{ label: 'Pequeno' }, { label: 'Grande', main: true }, { label: 'Outro' }]} />);
  expect(screen.getAllByRole('text').map((x) => x.props.accessibilityLabel).filter(Boolean)).toEqual(['Grande', 'Pequeno', 'Outro']);
});
