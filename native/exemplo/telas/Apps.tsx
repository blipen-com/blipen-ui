import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button, CallPanel, CodeScanner, ColorPicker, DayList, DockBar, FlowChart, PostCard, ReorderList, RowActions, SegmentedControl, ShareChart, TimedRequest, TimeRange, WalletCard, type CallPanelProps, type CodeScannerProps, type PostCardComment,
} from '../src/blipen-ui';
import { Envio } from './Envio';
import { Quadro } from './Quadro';

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));
const reais = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const curto = (n: number) => `${(n / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mil`;

type Parte = 'apps' | 'dados' | 'envio';
export function Apps({ parte, onParte }: { parte: string; onParte: (parte: Parte) => void }) {
  return (
    <>
      <SegmentedControl aria-label="Parte" variant="tray" fullWidth value={parte as Parte} onChange={onParte} options={[{ value: 'apps', label: 'Dia a dia' }, { value: 'dados', label: 'Números' }, { value: 'envio', label: 'Envio' }]} />
      {parte === 'dados' ? <Dados /> : parte === 'envio' ? <Envio /> : <DiaADia />}
    </>
  );
}

/* ---------- Dia a dia ---------- */
const ABAS = [
  { id: 'inicio', icon: 'all', label: 'Início' }, { id: 'agenda', icon: 'clock', label: 'Agenda', badge: 2 }, { id: 'conta', icon: 'person', label: 'Conta' },
] as const;
const CRIAR = [
  { id: 'visita', label: 'Autorizar visita', description: 'Nome e horário', icon: 'people' }, { id: 'aviso', label: 'Escrever um aviso', description: 'Todos recebem', icon: 'note' }, { id: 'reserva', label: 'Reservar o salão', icon: 'clock' },
] as const;
const CORRIDAS = [
  { id: 1, title: 'Rua das Flores, 120', detail: 'Hoje, 18:40', icon: 'pin' }, { id: 2, title: 'Aeroporto', detail: 'Ontem, 06:15', icon: 'pin' }, { id: 3, title: 'Mercado Central', detail: '12 de dezembro', icon: 'pin' },
] as const;
const DIAS = [
  { label: 'Hoje', items: [{ time: '09:05', title: 'Entrada principal', detail: 'Marina Alves', value: 'Liberada', tone: 'good' }, { time: '08:12', title: 'Garagem', detail: 'Visitante', value: 'Recusada', tone: 'bad' }] },
  { label: 'Ontem', items: [{ time: '19:30', title: 'Encomenda na portaria', detail: 'Caixa pequena' }, { time: '14:02', title: 'Entrada de serviço', value: 'Liberada', tone: 'good' }] },
] as const;
const ORDEM = [{ id: 'a', label: 'Marina Alves', detail: 'Celular' }, { id: 'b', label: 'Pedro Lima', detail: 'Celular e interfone' }, { id: 'c', label: 'Portaria' }, { id: 'd', label: 'Helena Costa', detail: 'Só à noite' }];
const COMENTARIOS: PostCardComment[] = [
  { id: 1, author: 'Pedro Lima', detail: 'Hoje, 11:20', text: 'A água volta antes do almoço?' },
  { id: 2, author: 'Administração', detail: 'Hoje, 11:42', text: 'Volta às 11h, se tudo correr bem.', replyTo: 1 },
  { id: 3, author: 'Marina Alves', detail: 'Hoje, 11:50', text: 'Obrigada! Vou guardar um pouco de água.', replyTo: 2, mine: true },
  { id: 4, author: 'Helena Costa', detail: 'Hoje, 12:10', text: 'Bom saber. Vou avisar meus pais.' },
];
const FOTOS = [
  { src: require('./fotos/foto-1.png') as number, alt: 'O pátio no fim da tarde' }, { src: require('./fotos/foto-2.png') as number, alt: 'O jardim da entrada' }, { src: require('./fotos/foto-3.png') as number, alt: 'A caixa de água nova' },
  { src: require('./fotos/foto-4.png') as number, alt: 'O portão lateral' }, { src: require('./fotos/foto-5.png') as number, alt: 'A área da piscina' },
];

function DiaADia() {
  const [corridas, setCorridas] = useState<readonly (typeof CORRIDAS)[number][]>(CORRIDAS);
  const [chamada, setChamada] = useState<CallPanelProps['state']>('ringing');
  const [mudo, setMudo] = useState(false);
  const [alto, setAlto] = useState(false);
  const [pedido, setPedido] = useState(0);
  const [ordem, setOrdem] = useState(ORDEM);
  const [comentarios, setComentarios] = useState(COMENTARIOS);
  const [leitor, setLeitor] = useState<CodeScannerProps['state']>('scanning');
  const acoes = [
    { id: 'repetir', label: 'Repetir', icon: 'refresh', onSelect: () => {} },
    { id: 'apagar', label: 'Apagar', icon: 'trash', danger: true, doneLabel: 'Corrida apagada', onSelect: (x: { id: number }) => setCorridas((l) => l.filter((y) => y.id !== x.id)) },
  ] as const;
  return (
    <>
      <Quadro nome="DockBar">
        <View style={estilos.doca}>
          <DockBar items={ABAS} actions={CRIAR} label="Principal" />
        </View>
      </Quadro>
      <Quadro nome="RowActions: deslizar">
        <RowActions items={corridas} actions={acoes} label="Corridas" />
      </Quadro>
      <Quadro nome="RowActions: segurar">
        <RowActions variant="hold" items={corridas} actions={acoes} label="Corridas" />
      </Quadro>
      <Quadro nome="DayList">
        <DayList days={DIAS} label="Acessos" />
      </Quadro>
      <Quadro nome="CallPanel">
        <CallPanel
          state={chamada} name="Marina Alves" detail="Entrada principal" muted={mudo} onMutedChange={setMudo} speaker={alto} onSpeakerChange={setAlto}
          onAnswer={async () => { await espera(600); setChamada('talking'); }} onDecline={() => setChamada('declined')} onHangUp={() => setChamada('ended')}
          footer={<Button variant="secondary" onClick={() => setChamada('ringing')}>Tocar de novo</Button>}
        />
      </Quadro>
      <Quadro nome="TimedRequest: recusar falha">
        <TimedRequest
          key={pedido} title="Liberar a entrada?" text="Pedro Lima está na entrada principal." seconds={45}
          actions={[
            { id: 'sim', label: 'Liberar', icon: 'check', main: true, doneTitle: 'Entrada liberada', doneText: 'Pedro Lima pode entrar.', onSelect: async () => { await espera(900); } },
            { id: 'nao', label: 'Recusar', danger: true, onSelect: async () => { await espera(700); throw new Error('sem rede'); } },
          ]}
        />
        <Button size="sm" variant="secondary" onClick={() => setPedido(pedido + 1)}>Começar de novo</Button>
        <TimedRequest title="Confirmar a visita?" seconds={5} left={0} expiredText="Peça para tentar de novo." actions={[{ id: 'sim', label: 'Confirmar', main: true }]} />
      </Quadro>
      <Quadro nome="TimeRange: régua, mostrador e desligado">
        <TimeRange label="Horário de silêncio" />
        <TimeRange variant="clock" label="Horário de silêncio" />
        <TimeRange disabled label="Horário de silêncio" defaultValue={{ start: '08:00', end: '18:00' }} />
      </Quadro>
      <Quadro nome="ReorderList">
        <ReorderList items={ordem} label="Ordem da chamada" onChange={(ids) => setOrdem(ids.map((id) => ORDEM.find((x) => x.id === id)!))} />
      </Quadro>
      <Quadro nome="PostCard">
        <PostCard
          author="Administração" date="Hoje, 10:30" pinned title="Falta de água na quinta-feira" when={{ title: 'Quinta, 18 de dezembro', detail: 'Das 8h às 11h' }}
          text="A caixa de água será limpa. Guarde água para a manhã." photos={FOTOS} files={[{ name: 'Comunicado.pdf', detail: '2 páginas, 180 KB' }, { name: 'Horários.xlsx', detail: '24 KB' }]}
          likes={12} onLike={() => {}} link="https://exemplo.com/aviso" comments={comentarios}
          onComment={async (text, replyTo) => { await espera(500); if (text.toLowerCase() === 'falha') throw new Error('sem rede'); setComentarios((l) => [...l, { id: Date.now(), author: 'Marina Alves', detail: 'Agora', text, replyTo, mine: true }]); }}
          onDeleteComment={(id) => setComentarios((l) => l.filter((c) => c.id !== id))}
        />
        <PostCard author="Manutenção" icon="settings" date="Ontem, 16:00" title="Elevador parado na sexta" text="Use o elevador de serviço das 9h às 11h." likes={4} defaultLiked onLike={() => {}} comments={[]} onComment={() => {}} />
      </Quadro>
      <Quadro nome="CodeScanner">
        <CodeScanner state={leitor} onType={() => {}} onSettings={() => {}}>
          <View style={estilos.camera} />
        </CodeScanner>
        <SegmentedControl aria-label="Estado do leitor" value={leitor!} onChange={setLeitor} options={[{ value: 'scanning', label: 'Lendo' }, { value: 'found', label: 'Leu' }, { value: 'blocked', label: 'Sem câmera' }]} />
      </Quadro>
    </>
  );
}

/* ---------- Números ---------- */
const CARTOES = [
  { id: 'a', name: 'Cartão do dia a dia', last4: '4821', kind: 'Crédito', holder: 'MARINA ALVES', expires: '08/29', color: 'blue', brand: 'marca', bill: { amount: 1284.5, limit: 5000, note: 'Fecha em 3 de janeiro' } },
  { id: 'b', name: 'Viagens', last4: '0937', kind: 'Crédito', holder: 'MARINA ALVES', expires: '11/30', color: 'copper', brand: 'marca', bill: { amount: 3920, limit: 8000, note: 'Fecha em 10 de janeiro' } },
  { id: 'c', name: 'Compras na internet', last4: '6610', kind: 'Virtual', color: 'purple', chip: false, bill: { amount: 214.9, limit: 1000 } },
  { id: 'd', name: 'Conta da casa', last4: '2275', kind: 'Débito', holder: 'MARINA ALVES', expires: '02/28', color: 'green', brand: 'marca', bill: { amount: 6410.33, label: 'Saldo' } },
  { id: 'e', name: 'Reserva', last4: '1180', kind: 'Crédito', holder: 'MARINA ALVES', expires: '05/31', color: 'graphite', brand: 'marca', bill: { amount: 0, limit: 12000 } },
] as const;
const GASTOS = [
  { id: 'casa', label: 'Casa', value: 2150, icon: 'key' }, { id: 'mercado', label: 'Mercado', value: 1280, icon: 'tag' }, { id: 'transporte', label: 'Transporte', value: 640, icon: 'pin' },
  { id: 'saude', label: 'Saúde', value: 410, icon: 'heart' }, { id: 'lazer', label: 'Lazer', value: 260, icon: 'star' }, { id: 'resto', label: 'Resto', value: 120, icon: 'more' },
] as const;
const MESES = [
  { label: 'Set', name: 'setembro', in: 5200, out: 4800 }, { label: 'Out', name: 'outubro', in: 5200, out: 5900 }, { label: 'Nov', name: 'novembro', in: 6100, out: 4700 }, { label: 'Dez', name: 'dezembro', in: 7400, out: 5100 },
];

function Dados() {
  return (
    <>
      <Quadro nome="WalletCard: fila">
        <WalletCard cards={CARTOES} currency="BRL" />
      </Quadro>
      <Quadro nome="WalletCard: pilha">
        <WalletCard variant="stack" cards={CARTOES.slice(0, 4)} currency="BRL" />
      </Quadro>
      <Quadro nome="ShareChart: anel">
        <ShareChart parts={GASTOS} label="Gastos de dezembro" format={reais} />
      </Quadro>
      <Quadro nome="ShareChart: blocos">
        <ShareChart variant="blocks" parts={GASTOS} label="Gastos de dezembro" format={reais} />
      </Quadro>
      <Quadro nome="ShareChart: bolhas">
        <ShareChart variant="bubbles" parts={GASTOS} label="Gastos de dezembro" format={reais} />
      </Quadro>
      <Quadro nome="FlowChart: pares">
        <FlowChart periods={MESES} label="Entradas e saídas" format={reais} />
      </Quadro>
      <Quadro nome="FlowChart: espelho">
        <FlowChart variant="mirror" periods={MESES} label="Entradas e saídas" format={reais} />
      </Quadro>
      <Quadro nome="FlowChart: ponte">
        <FlowChart variant="bridge" periods={MESES} opening={3000} label="Entradas e saídas" format={reais} formatShort={curto} />
      </Quadro>
      <Quadro nome="ColorPicker: ligado e desligado">
        <ColorPicker label="Cor da categoria" icon="tag" />
        <ColorPicker disabled defaultValue="#7A3FD1" icon="star" />
      </Quadro>
    </>
  );
}

const estilos = StyleSheet.create({
  // A barra cresce para cima: aqui ela precisa do espaço do menu.
  doca: { height: 300, justifyContent: 'flex-end' },
  camera: { flex: 1, backgroundColor: '#5b6470' },
});
