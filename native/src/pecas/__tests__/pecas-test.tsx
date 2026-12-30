import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  Acoes, ActionButton, AtrasDoVeu, Avatar, Badge, BlipenMark, BlipenUI, Button, Calendar, CallPanel, Checkbox, CodeScanner, ColorPicker, Conversation, DayList, DayStrip, Dial, DockBar, EmptyState, FeatureGrid, FlowChart, FormField, Icon, IconButton, ItemMark, NavItem, OtpInput, PostCard, ProgressBar, ReorderList, RowActions, ScrollSelect, SegmentedControl, Select, Separator, ShareChart, Spinner, StepDialog, Switch, TabBar, TabItem, TagInput, Tela, TextArea, TextField, ThemeSwitch, TimedRequest, TimeRange, tokens, VoiceBar, VoiceDial, WalletCard, type FuncoesDoApp, type Tema,
} from '../../index';

const TELA = { frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const monta = (peca: ReactElement, { locale = 'pt-BR', tema = 'light', funcoes }: { locale?: string; tema?: Tema; funcoes?: FuncoesDoApp } = {}) =>
  render(
    <SafeAreaProvider initialMetrics={TELA}>
      <BlipenUI locale={locale} preferencia={tema} funcoes={funcoes}>{peca}</BlipenUI>
    </SafeAreaProvider>,
  );
const toca = async (no: Parameters<typeof fireEvent.press>[0]) => {
  await fireEvent.press(no);
};

const OPCOES = [{ value: 'a', label: 'Um' }, { value: 'b', label: 'Dois', description: 'O segundo' }, { value: 'c', label: 'Três', disabled: true }] as const;
const MESES = [{ label: 'Nov', name: 'novembro', in: 100, out: 120 }, { label: 'Dez', name: 'dezembro', in: 200, out: 120 }];
const PARTES = [{ id: 'a', label: 'Casa', value: 60 }, { id: 'b', label: 'Rua', value: 40, icon: 'pin' }] as const;
const TODAS: [string, ReactElement][] = [
  ['ActionButton', <ActionButton key="x" onAction={() => {}}>Salvar</ActionButton>],
  ['ActionButton feito', <ActionButton key="x" defaultDone onAction={() => {}} onUndo={() => {}}>Salvar</ActionButton>],
  ['Avatar', <Avatar key="x" name="Marina Costa" status="online" />],
  ['Avatar de agente', <Avatar key="x" kind="agent" seed="blip" working />],
  ['Badge', <Badge key="x" tone="success" dot live>Ativo</Badge>],
  ['BlipenMark', <BlipenMark key="x" />],
  ['Button', <Button key="x" loading>Salvar</Button>],
  ['Calendar', <Calendar key="x" defaultValue="2026-12-25" events={[{ date: '2026-12-25', time: '18:00', title: 'Ceia', place: 'Casa' }]} onAdd={() => {}} />],
  ['Calendar de mês, vazio', <Calendar key="x" defaultValue="2026-12-25" defaultView="month" />],
  ['Checkbox', <Checkbox key="x" label="Aceito" error="Falta marcar" variant="card" />],
  ['Conversation', <Conversation key="x" messages={[{ id: 1, from: 'them', text: 'Oi' }, { id: 2, from: 'me', text: 'Bom dia' }]} waiting onSend={() => {}} suggestions={['Sim']} onDictate={() => {}} />],
  ['DayStrip', <DayStrip key="x" now="08:10" items={[{ time: '07:30', label: 'Café' }, { time: '09:30', was: '09:00', label: 'Reunião', icon: 'people' }]} />],
  ['DayStrip sem mudança', <DayStrip key="x" now="08:10" items={[{ time: '09:45', label: 'Reunião' }]} />],
  ['DayStrip vazio', <DayStrip key="x" />],
  ['DayStrip carregando', <DayStrip key="x" loading />],
  ['Dial', <Dial key="x" value={62} caption="de 100" />],
  ['EmptyState', <EmptyState key="x" title="Nada aqui" text="Ainda." />],
  ['FeatureGrid', <FeatureGrid key="x" label="Incluído" items={[{ label: 'Um', icon: 'check', main: true }, { label: 'Dois' }]} />],
  ['FormField', <FormField key="x" label="Modo" required error="Escolha um" counter="1/3"><SegmentedControl options={OPCOES} /></FormField>],
  ['Icon', <Icon key="x" name="check" />],
  ['IconButton', <IconButton key="x" icon="x" label="Fechar" />],
  ['ItemMark', <ItemMark key="x" initial="B" />],
  ['ItemMark com placa', <ItemMark key="x" src="https://exemplo.com/icone.png" srcTone="light" />],
  ['ItemMark com a imagem da pessoa', <ItemMark key="x" picture="https://exemplo.com/praia.jpg" size="lg" />],
  ['NavItem', <Acoes key="x"><NavItem icon="check" label="Tudo" count={1284} current /><NavItem icon="x">Outra</NavItem></Acoes>],
  ['OtpInput', <OtpInput key="x" separator onResend={() => {}} />],
  ['ProgressBar', <ProgressBar key="x" value={40} label="Envio" />],
  ['ScrollSelect', <ScrollSelect key="x" label="Volume" defaultValue={0.5} max={1} step={0.05} />],
  ['ScrollSelect desligado', <ScrollSelect key="x" size="sm" aria-label="Minutos" min={1} max={60} disabled />],
  ['SegmentedControl', <SegmentedControl key="x" options={OPCOES} aria-label="Modo" />],
  ['SegmentedControl tray', <SegmentedControl key="x" options={OPCOES} variant="tray" fullWidth aria-label="Modo" />],
  ['SegmentedControl underline', <SegmentedControl key="x" options={OPCOES} variant="underline" kind="tabs" aria-label="Modo" />],
  ['Select', <Select key="x" options={OPCOES} label="Plano" error="Escolha um" optional />],
  ['Separator', <Separator key="x" label="ou" />],
  ['Spinner', <Spinner key="x" label="Carregando" />],
  ['StepDialog', <StepDialog key="x" aria-label="Etapa"><Button>Continuar</Button></StepDialog>],
  ['Switch', <Switch key="x" label="Avisos" description="Por e-mail" />],
  ['TabBar', <TabBar key="x"><TabItem icon="check" label="Início" current badge={3} /><TabItem icon="x" label="Fim" /></TabBar>],
  ['TagInput', <TagInput key="x" label="Etiquetas" defaultValue={['casa', 'rua']} max={3} avatar optional hint="Até três" />],
  ['Tela', <Tela key="x" titulo="Itens" legenda="Pasta" voltar={{ nome: 'Voltar', onClick: () => {} }} vao={16} escreve><TextField label="Nome" /></Tela>],
  ['TextArea', <TextArea key="x" label="Nota" optional counter maxLength={1200} expandable error="Muito curta" />],
  ['TextField', <TextField key="x" label="Nome" type="password" optional error="Falta o nome" />],
  ['ThemeSwitch', <ThemeSwitch key="x" label="Tema escuro" />],
  ['CallPanel', <CallPanel key="x" state="ringing" name="Marina" detail="Entrada" />],
  ['CallPanel em chamada', <CallPanel key="x" state="talking" name="Marina" muted onMutedChange={() => {}} speaker onSpeakerChange={() => {}} />],
  ['CodeScanner', <CodeScanner key="x" onType={() => {}} />],
  ['CodeScanner sem câmera', <CodeScanner key="x" state="blocked" onType={() => {}} onSettings={() => {}} />],
  ['ColorPicker', <ColorPicker key="x" icon="tag" />],
  ['DayList', <DayList key="x" days={[{ label: 'Hoje', items: [{ time: '09:05', title: 'Entrada', value: 'Liberada', tone: 'good' }] }]} />],
  ['DayList vazia', <DayList key="x" days={[]} />],
  ['DockBar', <DockBar key="x" defaultOpen items={[{ id: 'a', icon: 'all', label: 'Início' }, { id: 'b', icon: 'bell', label: 'Avisos', badge: 2 }]} actions={[{ id: 'c', label: 'Nova', description: 'Rápida', icon: 'plus' }]} />],
  ['FlowChart', <FlowChart key="x" label="Mês" periods={MESES} />],
  ['FlowChart espelho', <FlowChart key="x" variant="mirror" label="Mês" periods={MESES} />],
  ['FlowChart ponte', <FlowChart key="x" variant="bridge" label="Mês" periods={MESES} />],
  ['FlowChart vazio', <FlowChart key="x" label="Mês" periods={[]} />],
  ['PostCard', <PostCard key="x" author="Portaria" title="Aviso" pinned likes={2} onLike={() => {}} link="https://exemplo.com" defaultOpen comments={[{ id: 1, author: 'Ana', text: 'Oi' }, { id: 2, author: 'Rui', text: 'Olá', replyTo: 1, mine: true }]} onComment={() => {}} onDeleteComment={() => {}} files={[{ name: 'a.pdf', href: 'https://exemplo.com/a.pdf' }]} photos={[{ src: 'https://exemplo.com/a.png', alt: 'Pátio' }]} />],
  ['ReorderList', <ReorderList key="x" label="Ordem" items={[{ id: 1, label: 'Ana' }, { id: 2, label: 'Rui', detail: 'Celular' }]} />],
  ['RowActions', <RowActions key="x" items={[{ id: 1, title: 'Ana' }]} actions={[{ id: 'x', label: 'Apagar', icon: 'trash', danger: true }]} />],
  ['RowActions de segurar', <RowActions key="x" variant="hold" items={[{ id: 1, title: 'Ana' }]} actions={[{ id: 'x', label: 'Apagar', icon: 'trash', danger: true }]} />],
  ['ShareChart', <ShareChart key="x" label="Gastos" parts={PARTES} />],
  ['ShareChart blocos', <ShareChart key="x" variant="blocks" label="Gastos" parts={PARTES} />],
  ['ShareChart bolhas', <ShareChart key="x" variant="bubbles" label="Gastos" parts={PARTES} />],
  ['ShareChart vazio', <ShareChart key="x" label="Gastos" parts={[]} />],
  ['TimedRequest', <TimedRequest key="x" title="Liberar?" seconds={30} actions={[{ id: 'a', label: 'Sim', main: true }]} />],
  ['TimedRequest no fim', <TimedRequest key="x" title="Liberar?" seconds={30} left={0} actions={[]} />],
  ['TimeRange', <TimeRange key="x" label="Silêncio" />],
  ['TimeRange mostrador', <TimeRange key="x" variant="clock" label="Silêncio" disabled />],
  ['WalletCard', <WalletCard key="x" currency="BRL" cards={[{ id: 'a', name: 'Casa', last4: '1234', bill: { amount: 10, limit: 20 } }]} />],
  ['VoiceBar', <VoiceBar key="x" state="listening" level={0.5} text="Boa tarde" />],
  ['VoiceBar desligada', <VoiceBar key="x" disabled />],
  ['VoiceDial', <VoiceDial key="x" />],
  ['VoiceDial pensando', <VoiceDial key="x" state="thinking" />],
  ['VoiceDial falando', <VoiceDial key="x" state="speaking" level={() => 0.4} text="Pronto" />],
];

describe.each(['light', 'dark'] as const)('no tema %s', (tema) => {
  test.each(TODAS)('%s aparece, sem texto por traduzir', async (_nome, peca) => {
    for (const locale of ['pt-BR', 'en', 'es', 'fr', 'de', 'it']) {
      const { toJSON, unmount } = await monta(peca, { locale, tema });
      const tudo = JSON.stringify(toJSON());
      expect(tudo).not.toMatch(/aui\.|\{(count|n|nome|label)\}|NaN/);
      await unmount();
    }
  });
});

it('Select: abre no lugar do campo, escolhe, avisa e fecha', async () => {
  jest.useFakeTimers();
  const { default: metodos } = jest.requireActual<{ default: { measureInWindow: jest.Mock } }>('@react-native/jest-preset/jest/MockNativeMethods');
  metodos.measureInWindow.mockImplementation((diz: (...v: number[]) => void) => diz(16, 100, 288, 38));
  const onChange = jest.fn();
  await monta(<Select options={OPCOES} label="Plano" onChange={onChange} />);
  const valor = () => screen.getByLabelText('Plano').props.accessibilityValue.text;
  expect(valor()).toBe('Escolha…');
  await toca(screen.getByLabelText('Plano'));
  await toca(screen.getByLabelText('Três'));
  expect(onChange).not.toHaveBeenCalled();
  await toca(screen.getByLabelText('Dois. O segundo'));
  expect(onChange.mock.calls).toEqual([['b', OPCOES[1]]]);
  await act(async () => jest.runAllTimersAsync());
  jest.useRealTimers();
  expect(screen.queryByLabelText('Um')).toBeNull();
  expect(valor()).toBe('Dois');
});

it('SegmentedControl: começa na primeira livre e troca ao toque; a desligada não troca', async () => {
  const onChange = jest.fn();
  await monta(<SegmentedControl options={[{ value: 'x', label: 'Zero', disabled: true }, ...OPCOES]} variant="tray" onChange={onChange} aria-label="Modo" />);
  expect(screen.getByLabelText('Um').props.accessibilityState.checked).toBe(true);
  await toca(screen.getByLabelText('Dois'));
  await toca(screen.getByLabelText('Três'));
  expect(onChange.mock.calls).toEqual([['b']]);
  expect(screen.getByLabelText('Dois').props.accessibilityState.checked).toBe(true);
});

describe('ScrollSelect', () => {
  const { gestos } = jest.requireMock<{ gestos: { pan: { enabled: boolean; onBegin: (e: object) => void; onUpdate: (e: object) => void; onFinalize: () => void } } }>('react-native-gesture-handler');
  /** Um ponto da peça `md` pelo ângulo, a partir do alto, e pela distância do meio. */
  const em = (graus: number, longe: number) => ({ x: 140 + 140 * longe * Math.sin((graus * Math.PI) / 180), y: 140 - 140 * longe * Math.cos((graus * Math.PI) / 180), numberOfPointers: 1 });
  const diz = () => screen.getByLabelText('Volume').props.accessibilityValue.text;
  const faz = (passo: () => void) => act(async () => passo());

  it('gira a partir de onde está, sem saltar, e não perde o lugar da mão na ponta', async () => {
    const onChange = jest.fn();
    await monta(<ScrollSelect label="Volume" defaultValue={50} onChange={onChange} />);
    await faz(() => gestos.pan.onBegin(em(90, 0.5)));
    expect(onChange).not.toHaveBeenCalled();
    await faz(() => gestos.pan.onUpdate(em(90, 0.5)));
    await faz(() => gestos.pan.onUpdate(em(117, 0.5)));
    expect(diz()).toBe('60');
    // Pelo alto do círculo, onde o ângulo passa de 180 para -180.
    for (const g of [170, -170, -100]) await faz(() => gestos.pan.onUpdate(em(g, 0.5)));
    expect(diz()).toBe('100');
    // A mão passou 36 graus do fim. Voltando 30, a marca ainda espera por ela.
    await faz(() => gestos.pan.onUpdate(em(-130, 0.5)));
    expect(diz()).toBe('100');
    await faz(() => gestos.pan.onUpdate(em(-170, 0.5)));
    expect(diz()).toBe('87');
    for (const g of [170, 90]) await faz(() => gestos.pan.onUpdate(em(g, 0.5)));
    expect(diz()).toBe('50');
    await faz(() => gestos.pan.onFinalize());
    await faz(() => gestos.pan.onUpdate(em(0, 0.5)));
    expect(diz()).toBe('50');
  });

  it('os riscos em volta não recebem o dedo: nem o toque nem o arrasto mudam o valor', async () => {
    const onChange = jest.fn();
    await monta(<ScrollSelect label="Volume" defaultValue={50} onChange={onChange} />);
    for (const longe of [0.7, 0.93]) {
      await faz(() => gestos.pan.onBegin(em(90, longe)));
      await faz(() => gestos.pan.onUpdate(em(90, longe)));
      await faz(() => gestos.pan.onUpdate(em(117, longe)));
      await faz(() => gestos.pan.onFinalize());
    }
    expect(onChange).not.toHaveBeenCalled();
    // O arrasto que começou no botão vale também quando o dedo passa pelos riscos.
    await faz(() => gestos.pan.onBegin(em(90, 0.66)));
    await faz(() => gestos.pan.onUpdate(em(90, 0.93)));
    await faz(() => gestos.pan.onUpdate(em(117, 0.93)));
    expect(diz()).toBe('60');
  });

  it('perto do meio e com dois dedos, nada muda', async () => {
    await monta(<ScrollSelect label="Volume" defaultValue={50} />);
    await faz(() => gestos.pan.onBegin(em(0, 0.5)));
    await faz(() => gestos.pan.onUpdate(em(90, 0.05)));
    await faz(() => gestos.pan.onUpdate(em(90, 0.5)));
    await faz(() => gestos.pan.onUpdate({ ...em(130, 0.5), numberOfPointers: 2 }));
    await faz(() => gestos.pan.onUpdate(em(130, 0.5)));
    expect(diz()).toBe('50');
  });

  it('prende ao passo, com as casas dele; controlada, só avisa', async () => {
    const onChange = jest.fn();
    await monta(<ScrollSelect label="Volume" value={0.32} max={1} step={0.05} onChange={onChange} />);
    expect(diz()).toBe('0,30');
    await fireEvent(screen.getByLabelText('Volume'), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    expect(onChange.mock.calls).toEqual([[0.35]]);
    expect(diz()).toBe('0,30');
  });

  it('desligada, não muda', async () => {
    const onChange = jest.fn();
    await monta(<ScrollSelect label="Volume" disabled onChange={onChange} />);
    expect(gestos.pan.enabled).toBe(false);
    await fireEvent(screen.getByLabelText('Volume'), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    expect(onChange).not.toHaveBeenCalled();
  });
});

it('OtpInput: limpa o que chega, completa uma vez e trava ao conferir', async () => {
  const onChange = jest.fn();
  const onComplete = jest.fn();
  const peca = (status: 'idle' | 'verifying') => <OtpInput onChange={onChange} onComplete={onComplete} status={status} />;
  const tela = await monta(peca('idle'));
  const campo = () => screen.getByLabelText(/6 dígitos/);
  await fireEvent.changeText(campo(), '482 913');
  expect(onChange.mock.calls).toEqual([['482913']]);
  expect(onComplete.mock.calls).toEqual([['482913']]);
  await tela.rerender(
    <SafeAreaProvider initialMetrics={TELA}><BlipenUI locale="pt-BR" preferencia="light">{peca('verifying')}</BlipenUI></SafeAreaProvider>,
  );
  await fireEvent.changeText(campo(), '4');
  expect(onChange).toHaveBeenCalledTimes(1);
});

it('OtpInput: depois do erro, o código sai sozinho', async () => {
  jest.useFakeTimers();
  const onChange = jest.fn();
  const peca = (status: 'idle' | 'error') => (
    <SafeAreaProvider initialMetrics={TELA}><BlipenUI locale="pt-BR" preferencia="light"><OtpInput defaultValue="482913" status={status} onChange={onChange} /></BlipenUI></SafeAreaProvider>
  );
  const { rerender } = await render(peca('idle'));
  await rerender(peca('error'));
  await act(async () => jest.advanceTimersByTimeAsync(1000));
  jest.useRealTimers();
  expect(onChange.mock.calls).toEqual([['']]);
});

it('os toques avisam o app, e o botão de copiar só existe com a função dele', async () => {
  const funcoes = { aoUsar: jest.fn(), copiar: jest.fn() };
  const { unmount } = await monta(<TextField label="Código" value="abc" copyable />);
  expect(screen.queryByLabelText(/Copiar/)).toBeNull();
  await unmount();
  await monta(<TextField label="Código" value="abc" copyable />, { funcoes });
  await toca(screen.getByLabelText(/Copiar/));
  expect(funcoes.copiar).toHaveBeenCalledWith('abc');
  expect(funcoes.aoUsar).toHaveBeenCalled();
});

it('Switch e Checkbox: sozinhos guardam o valor; controlados, só avisam', async () => {
  const onChange = jest.fn();
  await monta(<><Switch label="Avisos" onChange={onChange} /><Checkbox label="Fixo" checked={false} onChange={onChange} /></>);
  await toca(screen.getByLabelText('Avisos'));
  await toca(screen.getByLabelText('Fixo'));
  expect(onChange.mock.calls).toEqual([[true], [true]]);
  expect(screen.getByLabelText('Avisos').props.accessibilityState.checked).toBe(true);
  expect(screen.getByLabelText('Fixo').props.accessibilityState.checked).toBe(false);
});

const digita = (campo: Parameters<typeof fireEvent.changeText>[0], texto: string) => fireEvent.changeText(campo, texto);
const tecla = (campo: Parameters<typeof fireEvent>[0], key: string) => fireEvent(campo, 'keyPress', { nativeEvent: { key } });

it('TagInput: a vírgula e o botão do teclado põem; a repetida e a vazia não entram', async () => {
  const onChange = jest.fn();
  await monta(<TagInput label="Etiquetas" onChange={onChange} />);
  const campo = () => screen.getByLabelText('Etiquetas');
  await digita(campo(), 'casa, rua, casa');
  expect(onChange.mock.calls).toEqual([[['casa', 'rua']]]);
  expect(campo().props.value).toBe(' casa');
  await fireEvent(campo(), 'submitEditing', { nativeEvent: { text: ' casa' } });
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(campo().props.value).toBe('');
  expect(campo().props.placeholder).toBe('Adicionar mais…');
});

it('TagInput: o que não passa fica no campo, com o aviso, e some ao escrever de novo', async () => {
  const onChange = jest.fn();
  await monta(<TagInput label="Convidar" splitOnSpace onChange={onChange} validate={(e) => /@.+\./.test(e) || `Complete ${e}`} />);
  const campo = () => screen.getByLabelText('Convidar');
  await digita(campo(), 'a@b.com ana@ rui@c.com ');
  expect(onChange.mock.calls).toEqual([[['a@b.com', 'rui@c.com']]]);
  expect(campo().props.value).toBe('ana@');
  expect(screen.getByText('Complete ana@')).toBeOnTheScreen();
  const onDraft = campo().props.value;
  await digita(campo(), `${onDraft}x`);
  expect(campo().props.value).toBe('ana@x');
});

it('TagInput: apagar com o campo vazio marca a última e, na segunda vez, tira', async () => {
  const onChange = jest.fn();
  await monta(<TagInput label="Etiquetas" defaultValue={['casa', 'rua']} onChange={onChange} />);
  const campo = () => screen.getByLabelText('Etiquetas');
  await tecla(campo(), 'Backspace');
  expect(onChange).not.toHaveBeenCalled();
  await tecla(campo(), 'Backspace');
  expect(onChange.mock.calls).toEqual([[['casa']]]);
  await toca(screen.getByLabelText('Remover: casa'));
  expect(onChange.mock.calls.at(-1)).toEqual([[]]);
});

it('TagInput: no limite, o campo para; quem salva sabe o que ainda não virou ficha; o app diz o que é igual', async () => {
  const onChange = jest.fn();
  const onDraftChange = jest.fn();
  await monta(<TagInput label="Etiquetas" defaultValue={['Casa']} max={2} onChange={onChange} onDraftChange={onDraftChange} sameTag={(a, b) => a.toLowerCase() === b.toLowerCase()} />);
  const campo = () => screen.getByLabelText('Etiquetas');
  await digita(campo(), 'casa,');
  expect(onChange).not.toHaveBeenCalled();
  await digita(campo(), 'rua');
  expect(onDraftChange.mock.calls.at(-1)).toEqual(['rua']);
  await fireEvent(campo(), 'blur', {});
  expect(onChange.mock.calls).toEqual([[['Casa', 'rua']]]);
  expect(onDraftChange.mock.calls.at(-1)).toEqual(['']);
  expect(campo().props.editable).toBe(false);
  expect(screen.getByText('2/2')).toBeOnTheScreen();
});

it('TextArea: conta no formato do idioma, e o botão dá e tira espaço', async () => {
  const onExpandedChange = jest.fn();
  await monta(<TextArea label="Nota" defaultValue="Oi" counter maxLength={1200} expandable onExpandedChange={onExpandedChange} />);
  expect(screen.getByText('2/1.200')).toBeOnTheScreen();
  await toca(screen.getByLabelText('Mais espaço'));
  await toca(screen.getByLabelText('Menos espaço'));
  expect(onExpandedChange.mock.calls).toEqual([[true], [false]]);
});

it('FormField: o controle recebe o nome e o desligado; um grupo os recebe na função', async () => {
  const onChange = jest.fn();
  const { unmount } = await monta(<FormField label="Plano" disabled><Select options={OPCOES} onChange={onChange} /></FormField>);
  expect(screen.getByLabelText('Plano').props.accessibilityState.disabled).toBe(true);
  await unmount();
  await monta(<FormField label="Modo">{(controle) => <SegmentedControl options={OPCOES} {...controle} />}</FormField>);
  expect(screen.getAllByLabelText('Modo').length).toBeGreaterThan(0);
  expect(screen.getByText('Modo')).toBeOnTheScreen();
});

it('NavItem: diz o nome com a conta e se é o lugar aberto', async () => {
  const onClick = jest.fn();
  await monta(<NavItem icon="check" label="Tudo" count={1284} current onClick={onClick} />);
  const linha = screen.getByLabelText('Tudo, 1.284');
  expect(linha.props.accessibilityState.selected).toBe(true);
  await toca(linha);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('ItemMark: a placa só aparece no tema em que o ícone some', async () => {
  const fundo = async (srcTone: 'dark' | 'light' | undefined, tema: Tema) => {
    const { toJSON, unmount } = await monta(<ItemMark src="https://exemplo.com/icone.png" srcTone={srcTone} />, { tema });
    const tem = JSON.stringify(toJSON()).includes(`"backgroundColor":"${tokens.cor[tema].ink}"`);
    await unmount();
    return tem;
  };
  expect([await fundo('dark', 'dark'), await fundo('dark', 'light'), await fundo('light', 'light'), await fundo('light', 'dark'), await fundo(undefined, 'dark')]).toEqual([true, false, true, false, false]);
});

it('ItemMark: a imagem da pessoa vale mais que o ícone do site e enche o círculo', async () => {
  for (const [size, lado] of [['sm', 24], ['md', 28], ['lg', 72]] as const) {
    const { toJSON, unmount } = await monta(<ItemMark size={size} src="https://exemplo.com/icone.png" srcTone="dark" picture="https://exemplo.com/praia.jpg" />, { tema: 'dark' });
    const arvore = JSON.stringify(toJSON());
    expect(arvore).toContain('praia.jpg');
    expect(arvore).not.toContain('icone.png');
    expect(arvore).toContain(`"width":${lado},"height":${lado},"borderRadius":${lado / 2}`);
    await unmount();
  }
});

it('Button: diz se está aberto o que ele abre', async () => {
  await monta(<Button aria-expanded={false}>Mais opções</Button>);
  expect(screen.getByLabelText('Mais opções').props.accessibilityState.expanded).toBe(false);
});

it('atrás de uma folha, nenhum campo recebe o que se digita', async () => {
  const veu = { get: () => 0, set: () => {} } as unknown as SharedValue<number>;
  const campos = (coberta: boolean) => (
    <SafeAreaProvider initialMetrics={TELA}><BlipenUI locale="pt-BR" preferencia="light">
      <AtrasDoVeu veu={veu} coberta={coberta}><TextField label="A" /><TextArea label="B" /><TagInput label="C" /><OtpInput label="D" /></AtrasDoVeu>
    </BlipenUI></SafeAreaProvider>
  );
  const abertos = () => [/^A/, /^B/, /^C/, /^D/].map((nome) => screen.getByLabelText(nome, { includeHiddenElements: true }).props.editable);
  const { rerender } = await render(campos(false));
  expect(abertos()).toEqual([true, true, true, true]);
  await rerender(campos(true));
  expect(abertos()).toEqual([false, false, false, false]);
});

it('fora do BlipenUI, a peça diz o que falta', async () => {
  const mudo = jest.spyOn(console, 'error').mockImplementation(() => {});
  await expect(render(<Badge>Oi</Badge>)).rejects.toThrow(/BlipenUI/);
  mudo.mockRestore();
});
