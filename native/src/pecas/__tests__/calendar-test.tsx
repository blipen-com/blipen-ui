import { fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BlipenUI, Calendar, type CalendarProps } from '../../index';

const TELA = { frame: { x: 0, y: 0, width: 390, height: 800 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const arvore = (props: CalendarProps, locale: string) => (
  <SafeAreaProvider initialMetrics={TELA}>
    <BlipenUI locale={locale} preferencia="light"><Calendar {...props} /></BlipenUI>
  </SafeAreaProvider>
);
const monta = (props: CalendarProps, locale = 'pt-BR') => render(arvore(props, locale));
const toca = async (nome: string | RegExp) => {
  await fireEvent.press(screen.getByLabelText(nome));
};
const escolhido = () => screen.getAllByRole('button', { selected: true }).map((b) => b.props.accessibilityLabel);
const EVENTOS = [
  { date: '2026-12-18', title: 'Festa' }, { date: '2026-12-18', time: '20:00', title: 'Jantar' }, { date: '2026-12-18', time: '09:00', title: 'Entrega' }, { date: '2026-12-18', time: '22:00', title: 'Cinema' },
  { date: '2026-12-25', time: '18:00', title: 'Ceia', place: 'Casa' },
];

it('na semana, só os sete dias dela existem para o leitor de tela; no mês, todos', async () => {
  await monta({ defaultValue: '2026-12-25', events: EVENTOS });
  const dias = () => screen.getAllByRole('button').filter((b) => /de 202[67]/.test(b.props.accessibilityLabel));
  expect(dias()).toHaveLength(7);
  expect(escolhido()).toEqual(['sexta-feira, 25 de dezembro de 2026, 1 compromisso']);
  await toca('Mês');
  expect(dias()).toHaveLength(35);
});

it('o toque escolhe o dia, avisa uma vez e mostra a agenda dele, por hora e com o que sobra contado', async () => {
  const onChange = jest.fn();
  const onAdd = jest.fn();
  await monta({ defaultValue: '2026-12-15', events: EVENTOS, onChange, onAdd, addLabel: 'Novo' });
  await toca(/18 de dezembro/);
  expect(onChange.mock.calls).toEqual([['2026-12-18']]);
  expect(screen.getByText('Festa')).toBeTruthy();
  expect(screen.getByText('Entrega')).toBeTruthy();
  expect(screen.queryByText('Jantar')).toBeNull();
  expect(screen.getByText('mais 2')).toBeTruthy();
  await toca(/18 de dezembro.*compromissos/);
  expect(onChange).toHaveBeenCalledTimes(1);
  await toca('Novo');
  expect(onAdd.mock.calls).toEqual([['2026-12-18']]);
});

it('as setas andam uma semana ou um mês, conforme a vista', async () => {
  const onChange = jest.fn();
  await monta({ defaultValue: '2026-12-31', onChange });
  await toca('Próxima semana');
  await toca('Semana anterior');
  await toca('Mês');
  await toca('Próximo mês');
  await toca('Próximo mês');
  expect(onChange.mock.calls.flat()).toEqual(['2027-01-07', '2026-12-31', '2027-01-31', '2027-02-28']);
});

it('com `value` e `view`, quem manda é quem usa a peça', async () => {
  const onChange = jest.fn();
  const onViewChange = jest.fn();
  const props: CalendarProps = { value: '2026-12-25', view: 'week', onChange, onViewChange };
  const { rerender } = await monta(props);
  await toca(/24 de dezembro/);
  await toca('Mês');
  expect([onChange.mock.calls, onViewChange.mock.calls]).toEqual([[['2026-12-24']], [['month']]]);
  expect(escolhido()).toEqual(['sexta-feira, 25 de dezembro de 2026']);
  await rerender(arvore({ ...props, value: '2026-12-24' }, 'pt-BR'));
  expect(escolhido()).toEqual(['quinta-feira, 24 de dezembro de 2026']);
});

it('a semana começa no domingo em português e na segunda em alemão, e `weekStart` vence', async () => {
  const primeira = () => screen.getAllByRole('button').find((b) => /202[67]/.test(b.props.accessibilityLabel))!.props.accessibilityLabel;
  const { unmount } = await monta({ defaultValue: '2026-12-25' });
  expect(primeira()).toMatch(/^domingo, 20/);
  await unmount();
  const alemao = await monta({ defaultValue: '2026-12-25' }, 'de');
  expect(primeira()).toMatch(/^Montag, 21/);
  await alemao.unmount();
  await monta({ defaultValue: '2026-12-25', weekStart: 1 });
  expect(primeira()).toMatch(/^segunda-feira, 21/);
});
