import { useState } from 'react';

import { Button, Checkbox, FormField, OtpInput, SegmentedControl, Select, Switch, TagInput, TextArea, TextField } from '../src/blipen-ui';
import { Quadro } from './Quadro';

const PLANOS = [
  { value: 'mes', label: 'Mensal', description: 'Cobrado todo mês' },
  { value: 'ano', label: 'Anual', description: 'Dois meses de graça' },
  { value: 'sempre', label: 'Vitalício', disabled: true },
] as const;
const PAISES = ['Alemanha', 'Argentina', 'Brasil', 'Chile', 'Espanha', 'França', 'Itália', 'Japão', 'México', 'Portugal', 'Uruguai'].map((label) => ({ value: label, label }));

export function Campos() {
  const [nome, setNome] = useState('');
  const [erro, setErro] = useState(false);
  const [lista, setLista] = useState([true, false]);
  const [codigo, setCodigo] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle');
  const todas = lista.every(Boolean);
  // 000000 está errado; qualquer outro código passa.
  const confere = (c: string) => {
    setCodigo('verifying');
    setTimeout(() => setCodigo(c === '000000' ? 'error' : 'success'), 1600);
  };
  return (
    <>
      <Quadro nome="TextField">
        <TextField label="Nome" placeholder="Como te chamam" value={nome} onChange={setNome} clearable hint="Aparece para a equipe" />
        <TextField label="E-mail" type="email" prefixIcon="person" error={erro ? 'Falta o @ no e-mail' : null} defaultValue="marina.exemplo.com" />
        <Button size="sm" variant="secondary" onClick={() => setErro(!erro)}>{erro ? 'Tirar o erro' : 'Mostrar o erro'}</Button>
        <TextField label="Senha" type="password" defaultValue="exemplo-123" />
        <TextField label="Site" prefix="https://" suffix=".com" optional defaultValue="blipen" />
        <TextField label="Convite" value="BLIP-2026" readOnly copyable />
        <TextField label="Apelido" maxLength={20} counter defaultValue="Mari" />
        <TextField label="Desligado" disabled defaultValue="Não muda" />
      </Quadro>
      <Quadro nome="TextArea">
        <TextArea label="Mensagem" placeholder="O que aconteceu?" hint="Conte com calma" optional />
        <TextArea label="Anotações" expandable counter maxLength={2000} defaultValue={'Primeira linha\nSegunda linha'} />
        <TextArea label="Motivo" error="Escreva pelo menos uma frase" defaultValue="Oi" minRows={2} counter maxLength={500} />
        <TextArea label="Desligada" disabled defaultValue="Não muda" minRows={1} />
      </Quadro>
      <Quadro nome="TagInput">
        <TagInput label="Etiquetas" defaultValue={['casa', 'viagem', 'recibos de 2026']} hint="Separe com vírgula" max={5} optional />
        <TagInput label="Convidar" avatar splitOnSpace placeholder="E-mail" inputMode="email" defaultValue={['marina@exemplo.com']} validate={(e) => /^\S+@\S+\.\S+$/.test(e) || `Complete o e-mail ${e}`} />
        <TagInput label="Com erro" error="Escolha pelo menos duas" defaultValue={['uma']} />
        <TagInput label="Desligado" disabled defaultValue={['fixa']} />
      </Quadro>
      <Quadro nome="FormField">
        <FormField label="Modo" required hint="Vale para todos"><SegmentedControl fullWidth options={PLANOS.slice(0, 2)} /></FormField>
        <FormField label="Cobrança" required error={erro ? 'Escolha uma' : null}><Select options={PLANOS} /></FormField>
        <FormField label="Horário" optional counter="1/3" error={erro ? 'Falta escolher o horário' : null}>{(controle) => <TextField {...controle} placeholder="08:00" />}</FormField>
        <Button size="sm" variant="secondary" onClick={() => setErro(!erro)}>{erro ? 'Tirar o erro' : 'Mostrar o erro'}</Button>
      </Quadro>
      <Quadro nome="Select">
        <Select label="Plano" options={PLANOS} hint="Pode mudar depois" />
        <Select label="País" options={PAISES} defaultValue="Portugal" optional size="lg" />
        <Select label="Com erro" options={PLANOS} error="Escolha um plano" />
        <Select aria-label="Desligado" options={PLANOS} defaultValue="mes" size="sm" disabled />
      </Quadro>
      <Quadro nome="OtpInput">
        <OtpInput separator status={codigo} onComplete={confere} onChange={() => codigo === 'error' && setCodigo('idle')} onResend={() => setCodigo('idle')} resendIn={10} />
        <Button size="sm" variant="secondary" onClick={() => setCodigo('idle')}>Recomeçar</Button>
        <OtpInput length={4} numeric={false} align="center" label="Convite" defaultValue="B7" />
      </Quadro>
      <Quadro nome="Switch">
        <Switch label="Avisos" description="Um resumo por dia, de manhã" defaultChecked />
        <Switch label="No fim da linha" placement="end" size="sm" />
        <Switch label="Desligado" disabled />
      </Quadro>
      <Quadro nome="Checkbox">
        <Checkbox label="Tudo" checked={todas} indeterminate={!todas && lista.some(Boolean)} onChange={(v) => setLista([v, v])} />
        <Checkbox label="Fotos" checked={lista[0]} onChange={(v) => setLista([v, lista[1]!])} />
        <Checkbox label="Vídeos" checked={lista[1]} onChange={(v) => setLista([lista[0]!, v])} />
        <Checkbox variant="card" label="Li o contrato" description="Versão de dezembro" />
        <Checkbox label="Aceito os termos" error="Marque para continuar" />
      </Quadro>
    </>
  );
}
