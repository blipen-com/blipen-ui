import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, type ViewInstance } from 'react-native';

import { AmountField, Button, HoldButton, PersonPicker, Receipt, SegmentedControl, SendFlight, type AmountFieldProps, type ReceiptProps } from '../src/blipen-ui';
import { Quadro } from './Quadro';

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));
const SALDO = 428000;
const ATALHOS = [5000, 10000, 50000];
const PESSOAS = [{ id: 'nina', name: 'Nina Prado' }, { id: 'caio', name: 'Caio Lemos' }, { id: 'bia', name: 'Bia Torres' }, { id: 'davi', name: 'Davi Reis' }];
const MUITAS = [...PESSOAS, ...['Lia Souza', 'Ravi Nunes', 'Tais Melo', 'Igor Paz', 'Sofia Luz'].map((name) => ({ id: name, name }))];
const reais = (v: number) => (v / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const DADOS = [{ label: 'Data', value: 'Hoje, 09:41' }, { label: 'Tarifa', value: 'Sem tarifa' }, { label: 'Código', value: '7K2Q-0941' }];

/** Um envio inteiro, e depois cada peça nos seus estados. */
export function Envio() {
  const [estado, setEstado] = useState<ReceiptProps['status']>('done');
  const [vez, setVez] = useState(0);
  return (
    <>
      <Quadro nome="SendFlight: o envio inteiro">
        <Inteiro />
      </Quadro>
      <Quadro nome="HoldButton: dá certo, falha e desligado">
        <HoldButton key={vez} icon="edit" busyLabel="Assinando" doneLabel="Assinado" onConfirm={() => espera(900)}>Arrastar para assinar</HoldButton>
        <HoldButton errorText="Sem conexão. Nada foi enviado." onConfirm={async () => { await espera(500); throw new Error('sem rede'); }}>Arrastar para enviar</HoldButton>
        <HoldButton disabled onConfirm={() => {}}>Arrastar para enviar</HoldButton>
        <Button size="sm" variant="secondary" onClick={() => setVez(vez + 1)}>Começar de novo</Button>
      </Quadro>
      <Quadro nome="AmountField: acima do saldo, iene e desligado">
        <Valor comeco="512000" />
        <Valor comeco="123456789" currency="JPY" balance={987654321} steps={[1000]} />
        <Valor comeco="26000" disabled />
      </Quadro>
      <Quadro nome="PersonPicker: muitas, ninguém escolhido e desligado">
        <PersonPicker people={MUITAS} defaultValue="Ravi Nunes" />
        <PersonPicker people={PESSOAS} onOther={() => {}} />
        <PersonPicker people={PESSOAS} defaultValue="caio" disabled />
      </Quadro>
      <Quadro nome="Receipt: três estados">
        <SegmentedControl aria-label="Estado do comprovante" value={estado!} onChange={setEstado} options={[{ value: 'done', label: 'Enviado' }, { value: 'pending', label: 'Em análise' }, { value: 'failed', label: 'Não enviado' }]} />
        <Receipt status={estado} title="R$ 260,00" detail="para Nina Prado" rows={DADOS} onRetry={async () => { await espera(700); setEstado('done'); }} />
        <Receipt statusLabel="Assinado" title="Contrato de aluguel" detail="por Caio Lemos" rows={DADOS.slice(0, 1)} copyable={false} />
      </Quadro>
    </>
  );
}

function Valor({ comeco, ...resto }: { comeco: string } & Partial<AmountFieldProps>) {
  const [v, setV] = useState(comeco);
  return <AmountField currency="BRL" balance={SALDO} steps={ATALHOS} value={v} onChange={setV} {...resto} />;
}

function Inteiro() {
  const [quem, setQuem] = useState('nina');
  const [valor, setValor] = useState('26000');
  const [foi, setFoi] = useState<{ v: number; nome: string } | null>(null);
  const [fim, setFim] = useState(false);
  const papel = useRef<ViewInstance>(null);
  const v = Number(valor);
  useEffect(() => {
    if (fim && papel.current) AccessibilityInfo.sendAccessibilityEvent(papel.current, 'focus');
  }, [fim]);
  if (fim && foi) {
    return (
      <>
        <Receipt ref={papel} title={reais(foi.v)} detail={`para ${foi.nome}`} rows={DADOS} />
        <Button onClick={() => { setValor(''); setFoi(null); setFim(false); }}>Fazer outro envio</Button>
      </>
    );
  }
  return (
    <SendFlight active={foi !== null} onEnd={() => setFim(true)} style={{ gap: 24 }}>
      <PersonPicker people={PESSOAS} value={quem} onChange={setQuem} onOther={() => {}} />
      <AmountField currency="BRL" balance={SALDO} steps={ATALHOS} value={valor} onChange={setValor} />
      <HoldButton
        busyLabel="Enviando" doneLabel="Enviado" againLabel="Toque de novo para enviar" disabled={foi === null && (!v || v > SALDO)}
        onConfirm={async () => { const envio = { v, nome: PESSOAS.find((p) => p.id === quem)!.name }; await espera(500); setFoi(envio); }}
      >
        Arrastar para enviar
      </HoldButton>
    </SendFlight>
  );
}
