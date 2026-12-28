import { useState } from 'react';

import { Abas, Acoes, FormField, IconButton, ItemMark, NavItem, Paginas, SegmentedControl, TabBar, TabItem, TagInput, Tela, TextArea, TextField, Texto } from '../src/blipen-ui';

const PASTAS = ['Contratos', 'Fotos da viagem', 'Recibos', 'Receitas', 'Projetos', 'Rascunhos', 'Música', 'Livros', 'Casa', 'Carro', 'Escola', 'Trabalho'];

const PESSOAS = ['Ana Lima', 'Bento Reis', 'Clara Nunes', 'Davi Moura', 'Elisa Prado', 'Fábio Luz', 'Gabi Torres', 'Hugo Sá', 'Iara Melo', 'João Pires', 'Lia Campos', 'Rui Prado'];

/** Duas primeiras telas: título grande e uma lista que passa por baixo do topo. Cada uma desenha a barra, que fica parada na troca. */
export function Lista({ abreFicha, abreFolha, volta }: { abreFicha: () => void; abreFolha: () => void; volta: () => void }) {
  const [aba, setAba] = useState(0);
  const barra = (
    <TabBar>
      <TabItem icon="note" label="Arquivos" current={aba === 0} onClick={() => setAba(0)} />
      <TabItem icon="people" label="Pessoas" current={aba === 1} onClick={() => setAba(1)} />
      <TabItem icon="settings" label="Peças" onClick={volta} />
    </TabBar>
  );
  return (
    <Abas current={0}>
      <Paginas current={aba}>
        <Tela
          titulo="Arquivos" vao={16} respiro={16} larguraDasAcoes={44} acoes={<IconButton icon="plus" label="Novo" variant="secondary" onClick={abreFolha} />}
          barra={barra}
        >
          <Acoes>
            {PASTAS.map((nome, i) => <NavItem key={nome} icon="note" label={nome} count={(i + 1) * 137} current={i === 0} onClick={abreFicha} />)}
          </Acoes>
        </Tela>
        <Tela titulo="Pessoas" vao={16} respiro={16} barra={barra}>
          <Acoes>
            {PESSOAS.map((nome) => <NavItem key={nome} icon="person" label={nome} onClick={abreFicha} />)}
          </Acoes>
        </Tela>
      </Paginas>
    </Abas>
  );
}

/** Uma tela de dentro, com campos: o que se escreve fica à vista com o teclado aberto. */
export function Ficha({ volta }: { volta: () => void }) {
  const [titulo, setTitulo] = useState('');
  return (
    <Tela titulo="Contrato de aluguel" legenda="Editando" voltar={{ nome: 'Voltar', onClick: volta }} vao={24} respiro={16} escreve larguraDasAcoes={44} acoes={<IconButton icon="check" label="Salvar" variant="primary" onClick={volta} />}>
      <ItemMark icon="note" size="lg" color="accent" />
      <TextField label="Título" value={titulo} onChange={setTitulo} error={titulo.length > 20 ? 'Use até 20 letras' : null} />
      <TextField label="Endereço" defaultValue="https://exemplo.com/contratos/2026/dezembro/versao-final" />
      <FormField label="Formato"><SegmentedControl fullWidth options={[{ value: 'pdf', label: 'PDF' }, { value: 'doc', label: 'Texto' }]} /></FormField>
      <TagInput label="Etiquetas" optional defaultValue={['2026', 'assinado']} />
      <TextArea label="Anotações" optional expandable counter maxLength={2000} />
      <TextField label="Responsável" defaultValue="Rui Prado" />
      <TextArea label="Resumo" minRows={2} />
    </Tela>
  );
}

export const AltoDaFolha = () => <Texto medidas={{ fontSize: 17, lineHeight: 22, fontWeight: '600' }} accessibilityRole="header" style={{ marginBottom: 8 }}>Novo arquivo</Texto>;
export const ApoioDaFolha = () => <Texto medidas={{ fontSize: 13, lineHeight: 18.2 }} cor="muted" style={{ marginBottom: 16 }}>Ele fica na pasta aberta agora.</Texto>;
