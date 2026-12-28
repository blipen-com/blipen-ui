import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Abas, BlipenUI, pecas, Paginas, TabBar, TabItem, useAbasDeLado, useTelasDeLado } from '../../index';

const TELA = { frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
const NOMES = ['Início', 'Avisos', 'Ajustes'];
const todas = { includeHiddenElements: true };

function App() {
  const [aba, setAba] = useState(0);
  const barra = <TabBar>{NOMES.map((nome, i) => <TabItem key={nome} icon="check" label={nome} current={i === aba} onClick={() => setAba(i)} />)}</TabBar>;
  return (
    <Abas current={0}>
      <Paginas current={aba}>
        {NOMES.map((nome) => <Text key={nome}>{`Página ${nome}`}</Text>)}
      </Paginas>
      {barra}
    </Abas>
  );
}
const monta = (peca: React.ReactElement) => render(<SafeAreaProvider initialMetrics={TELA}><BlipenUI locale="pt-BR" preferencia="light">{peca}</BlipenUI></SafeAreaProvider>);
const abre = (nome: string) => fireEvent.press(screen.getByRole('tab', { name: nome }));
const espera = (ms: number) => act(async () => { jest.advanceTimersByTime(ms); });

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it('só a página aberta fica montada; a que sai espera o movimento, fora do leitor de tela', async () => {
  await monta(<App />);
  expect(screen.queryByText('Página Avisos', todas)).toBeNull();
  await abre('Avisos');
  expect(screen.getByText('Página Avisos')).toBeTruthy();
  expect(screen.queryByText('Página Início')).toBeNull();
  expect(screen.getByText('Página Início', todas)).toBeTruthy();
  await espera(pecas.TabItem.desliza.duracao + 200);
  expect(screen.queryByText('Página Início', todas)).toBeNull();
  expect(screen.getByText('Página Avisos')).toBeTruthy();
});

it('voltar no meio do caminho traz a mesma página, sem repetir nenhuma', async () => {
  await monta(<App />);
  await abre('Avisos');
  await espera(100);
  await abre('Início');
  expect(screen.getAllByText('Página Início', todas)).toHaveLength(1);
  expect(screen.getByText('Página Início')).toBeTruthy();
  expect(screen.queryByText('Página Avisos')).toBeNull();
  await espera(pecas.TabItem.desliza.duracao + 200);
  expect(screen.queryByText('Página Avisos', todas)).toBeNull();
});

it('trocas seguidas terminam só com a última', async () => {
  await monta(<App />);
  for (const nome of ['Avisos', 'Ajustes', 'Início', 'Ajustes']) {
    await abre(nome);
    await espera(60);
  }
  await espera(pecas.TabItem.desliza.duracao + 200);
  expect(screen.getAllByText(/^Página/, todas)).toHaveLength(1);
  expect(screen.getByText('Página Ajustes')).toBeTruthy();
});

it('no expo-router, a tela anda a largura inteira, no tempo do sulco', async () => {
  let opcoes: ReturnType<typeof useAbasDeLado> | undefined;
  function Le() {
    const daqui = useAbasDeLado();
    return <Text onPress={() => { opcoes = daqui; }}>lê</Text>;
  }
  await monta(<Le />);
  await fireEvent.press(screen.getByText('lê'));
  expect(opcoes?.transitionSpec?.config.duration).toBe(pecas.TabItem.desliza.duracao);
});

it('na pilha, a tela abre vindo da direita', async () => {
  let opcoes: ReturnType<typeof useTelasDeLado> | undefined;
  function Le() {
    const daqui = useTelasDeLado();
    return <Text onPress={() => { opcoes = daqui; }}>lê</Text>;
  }
  await monta(<Le />);
  await fireEvent.press(screen.getByText('lê'));
  expect(opcoes).toEqual({ animation: 'ios_from_right' });
});
