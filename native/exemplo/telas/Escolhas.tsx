import { Calendar, SegmentedControl, type CalendarEvent } from '../src/blipen-ui';
import { Quadro } from './Quadro';

const FILTROS = [
  { value: 'todos', label: 'Todos', count: 1284 }, { value: 'fotos', label: 'Fotos', icon: 'eye', count: 312 }, { value: 'docs', label: 'Documentos', count: 98 },
  { value: 'novo', label: 'Resumos', badge: 'Novo' }, { value: 'video', label: 'Vídeos' }, { value: 'audio', label: 'Áudios', disabled: true }, { value: 'links', label: 'Links guardados' },
] as const;
const VISAO = [{ value: 'dia', label: 'Dia' }, { value: 'semana', label: 'Semana' }, { value: 'mes', label: 'Mês' }] as const;
// Datas fixas: a tela fica igual em qualquer dia em que for conferida.
const UM_NO_DIA: readonly [string, string][] = [
  ['01', 'Relatório'], ['03', 'Dentista'], ['07', 'Reunião'], ['07', 'Academia'], ['09', 'Aula'], ['11', 'Almoço'], ['14', 'Reunião'], ['14', 'Mercado'],
  ['16', 'Aula'], ['18', 'Festa'], ['18', 'Entrega'], ['18', 'Jantar'], ['18', 'Cinema'], ['21', 'Reunião'], ['22', 'Compras'], ['30', 'Mala'],
];
const AGENDA: readonly CalendarEvent[] = [
  ...UM_NO_DIA.map(([dia, title]) => ({ date: `2026-12-${dia}`, title })),
  { date: '2026-12-23', time: '09:40', title: 'Voo para Lisboa', place: 'GRU' }, { date: '2026-12-23', time: '22:15', title: 'Hotel', place: 'Baixa' },
  { date: '2026-12-25', time: '18:00', title: 'Ceia de Natal', place: 'Casa' }, { date: '2026-12-26', time: '13:00', title: 'Almoço', place: 'Avó' },
  { date: '2026-12-31', time: '23:30', title: 'Ano-novo', place: 'Terraço' }, { date: '2027-01-04', time: '08:00', title: 'Volta ao trabalho, com a reunião de planejamento do ano', place: 'Escritório' },
];

export function Escolhas() {
  return (
    <>
      <Quadro nome="SegmentedControl: buttons, rola de lado">
        <SegmentedControl options={FILTROS} aria-label="Filtro" />
      </Quadro>
      <Quadro nome="buttons, cabem todos">
        <SegmentedControl options={VISAO} aria-label="Visão" />
      </Quadro>
      <Quadro nome="buttons, largura toda">
        <SegmentedControl options={VISAO} fullWidth aria-label="Visão" defaultValue="semana" />
      </Quadro>
      <Quadro nome="tray">
        <SegmentedControl options={VISAO} variant="tray" aria-label="Visão" />
        <SegmentedControl options={VISAO} variant="tray" fullWidth aria-label="Visão" />
        <SegmentedControl options={FILTROS} variant="tray" aria-label="Filtro" />
      </Quadro>
      <Quadro nome="underline, como abas">
        <SegmentedControl options={VISAO} variant="underline" kind="tabs" aria-label="Visão" />
        <SegmentedControl options={VISAO} variant="underline" kind="tabs" fullWidth aria-label="Visão" />
      </Quadro>
      <Quadro nome="desligado">
        <SegmentedControl options={VISAO} disabled aria-label="Visão" />
      </Quadro>
      <Quadro nome="Calendar: semana">
        <Calendar defaultValue="2026-12-25" today="2026-12-22" events={AGENDA} onAdd={() => {}} />
      </Quadro>
      <Quadro nome="Calendar: mês">
        <Calendar defaultValue="2026-12-23" defaultView="month" today="2026-12-22" events={AGENDA} onAdd={() => {}} />
      </Quadro>
      <Quadro nome="Calendar: hoje, sem compromissos nem botão">
        <Calendar />
      </Quadro>
    </>
  );
}
