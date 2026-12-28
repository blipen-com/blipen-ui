import { useEffect, useRef, useState } from 'react';

import { ActionButton, Button, Conversation, DayStrip, FeatureGrid, VoiceBar, VoiceDial, type ConversationMessage, type VoiceDialState } from '../src/blipen-ui';
import { Quadro } from './Quadro';

const PEDIDO = 'Adie minha reunião das nove para as nove e meia';
const RESPOSTA = 'Pronto. A reunião passou para as nove e meia, e avisei as três pessoas.';
const espera = (ms: number) => new Promise<void>((pronto) => setTimeout(pronto, ms));
/** Um volume de mentira, com sílabas e pausas. */
const volume = () => {
  const s = Date.now() / 1000;
  return Math.max(0, Math.sin(s * 9) * Math.sin(s * 2.3) * 0.7 + 0.3 * Math.sin(s * 21));
};

/** Uma conversa de mentira: ouve o pedido palavra por palavra, pensa e responde. */
function useVozDeMentira() {
  const [state, setState] = useState<VoiceDialState>('idle');
  const [text, setText] = useState('');
  const vez = useRef(0);
  useEffect(() => () => void (vez.current += 1), []);
  const onClick = async () => {
    const minha = (vez.current += 1);
    const vale = () => vez.current === minha;
    if (state !== 'idle') return setState('idle');
    setText('');
    setState('listening');
    const palavras = PEDIDO.split(' ');
    for (let i = 1; i <= palavras.length; i += 1) {
      await espera(330);
      if (!vale()) return;
      setText(palavras.slice(0, i).join(' '));
    }
    await espera(700);
    if (!vale()) return;
    setState('thinking');
    await espera(1800);
    if (!vale()) return;
    setText(RESPOSTA);
    setState('speaking');
    await espera(4500);
    if (vale()) setState('idle');
  };
  return { state, text, level: volume, onClick };
}

const COMECO: ConversationMessage[] = [
  { id: 1, from: 'them', text: 'Bom dia! Seu dia tem três compromissos.' },
  { id: 2, from: 'me', text: 'O que vem primeiro?' },
  { id: 3, from: 'them', text: 'O café com a Marina, às 7:30.\nDepois, a reunião das nove.' },
];
const DIA = [
  { time: '07:30', label: 'Café', icon: 'bell' }, { time: '09:00', label: 'Reunião', icon: 'people' }, { time: '12:30', label: 'Almoço', icon: 'pin' }, { time: '18:00', label: 'Treino', icon: 'bolt' },
] as const;
const INCLUIDO = [
  { label: 'Sincronização', icon: 'refresh', main: true }, { label: 'Cópias de segurança', icon: 'archive', main: true }, { label: 'Compartilhar', icon: 'people', main: true },
  { label: 'Todos os aparelhos', icon: 'device' }, { label: 'Histórico de 90 dias', icon: 'history' }, { label: 'Suporte por mensagem', icon: 'note' },
] as const;

export function Assistente() {
  const mostrador = useVozDeMentira();
  const fita = useVozDeMentira();
  const [mensagens, setMensagens] = useState(COMECO);
  const [escrevendo, setEscrevendo] = useState(false);
  const [ditando, setDitando] = useState(false);
  const [mudou, setMudou] = useState(false);
  const falhas = useRef(0);
  // A palavra "falha" não é enviada: serve para ver o aviso.
  const envia = async (text: string) => {
    await espera(500);
    if (text.toLowerCase() === 'falha') throw new Error('sem rede');
    setMensagens((antes) => [...antes, { id: antes.length + 1, from: 'me', text }]);
    setEscrevendo(true);
    setTimeout(() => {
      setEscrevendo(false);
      setMensagens((antes) => [...antes, { id: antes.length + 1, from: 'them', text: 'Anotado. Quer que eu avise alguém?' }]);
    }, 1800);
  };
  return (
    <>
      <Quadro nome="VoiceDial">
        <VoiceDial {...mostrador} />
      </Quadro>
      <Quadro nome="VoiceBar">
        <VoiceBar {...fita} />
      </Quadro>
      <Quadro nome="Voz: ouvindo, pensando, falando e desligado">
        <VoiceBar state="listening" level={0.7} text="Volume parado em 70%" />
        <VoiceBar state="thinking" />
        <VoiceBar state="speaking" text="Sem volume, um balanço calmo" />
        <VoiceBar disabled hint="Sem acesso ao microfone" />
      </Quadro>
      <Quadro nome="Conversation">
        <Conversation messages={mensagens} onSend={envia} waiting={escrevendo} theirName="Assistente" suggestions={['Adiar a reunião', 'falha']} onDictate={() => setDitando(!ditando)} dictating={ditando} />
      </Quadro>
      <Quadro nome="DayStrip">
        <DayStrip label="Hoje" now="08:10" items={DIA.map((x) => (mudou && x.time === '09:00' ? { ...x, time: '09:30', was: '09:00' } : x))} />
        <Button size="sm" variant="secondary" onClick={() => setMudou(!mudou)}>{mudou ? 'Voltar à hora de antes' : 'Mudar a reunião'}</Button>
      </Quadro>
      <Quadro nome="DayStrip: no fim do dia, só dois e carregando">
        <DayStrip label="Hoje" now="21:00" items={DIA.slice(0, 3)} />
        <DayStrip label="Hoje" now="06:10" items={DIA.slice(0, 2)} />
        <DayStrip loading />
      </Quadro>
      <Quadro nome="ActionButton: dá certo, falha na primeira, já feito e desligado">
        <ActionButton onAction={() => espera(1200)} onUndo={() => espera(700)} busyLabel="Adicionando" doneLabel="No seu calendário">Adicionar ao calendário</ActionButton>
        <ActionButton icon="share" busyLabel="Enviando" doneLabel="Enviado" errorText="Sem internet. Confira a conexão e tente de novo." onAction={async () => { await espera(900); falhas.current += 1; if (falhas.current % 2) throw new Error('sem rede'); }}>Enviar o resumo</ActionButton>
        <ActionButton defaultDone doneLabel="Lembrete criado" onAction={() => {}} onUndo={() => {}}>Criar lembrete</ActionButton>
        <ActionButton disabled onAction={() => {}}>Desligado</ActionButton>
      </Quadro>
      <Quadro nome="FeatureGrid">
        <FeatureGrid label="O que está incluído" items={INCLUIDO} />
      </Quadro>
    </>
  );
}
