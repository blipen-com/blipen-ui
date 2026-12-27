import { act, render, screen } from '@testing-library/react-native';
import { useState } from 'react';
import { Dimensions, Text } from 'react-native';
import * as Gestos from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { pecas } from '../../base/pecas';
import { TemaProvider } from '../../base/tema';
import { Folha } from '../Folha';
import { aoSoltar, resiste } from '../useArrasto';

const { arrasta: A, desce } = pecas.Folha;
const { gestos } = Gestos as unknown as { gestos: { pan: Record<'onBegin' | 'onActivate' | 'onUpdate' | 'onDeactivate' | 'onFinalize', (e: object) => void> } };
const METRICAS = { frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 48, bottom: 24, left: 0, right: 0 } };
const ALTURA = Dimensions.get('window').height; // antes do onLayout, a folha vale a tela
/** Onde o dedo encosta, na tela. */
const DEDO = 600;
const NA_BARRA = 10;
const NO_TITULO = 60;

const fechou = jest.fn();
let opacidade = 0;
const veu = { get: () => opacidade, set: (v: number) => void (opacidade = v) } as SharedValue<number>;
function Tela({ obedece = true }: { obedece?: boolean }) {
  const [aberta, setAberta] = useState(true);
  return (
    <Folha
      aberta={aberta}
      veu={veu}
      alto={<Text>Mover para</Text>}
      apoio={<Text>Nada se perde.</Text>}
      cancelar="Cancelar"
      onFechar={() => {
        fechou();
        if (obedece) setAberta(false);
      }}
    >
      <Text>lista</Text>
    </Folha>
  );
}
const mostra = (props = {}) =>
  render(
    <SafeAreaProvider initialMetrics={METRICAS}>
      <TemaProvider>
        <Tela {...props} />
      </TemaProvider>
    </SafeAreaProvider>,
  );
/** O dedo desce em `y`, anda até `ate` e solta. A folga do começo não conta. */
const arrasta = (ate: number, { v = 0, y = NA_BARRA, canceled = false, solta = true } = {}) =>
  act(async () => {
    gestos.pan.onBegin({ y, absoluteY: DEDO });
    const folga = Math.sign(ate) * A.folga;
    gestos.pan.onActivate({ absoluteY: DEDO + folga });
    gestos.pan.onUpdate({ absoluteY: DEDO + ate + folga });
    if (!solta) return;
    gestos.pan.onDeactivate({ canceled, velocityY: v * 1000 });
    gestos.pan.onFinalize({ canceled });
  });
const passa = (ms: number) => act(async () => jest.advanceTimersByTimeAsync(ms));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
});

describe('letra grande', () => {
  const letra = (fontScale: number) => Dimensions.set({ window: { ...Dimensions.get('window'), fontScale } });
  const comLetra = async (fontScale: number) => {
    letra(fontScale);
    await mostra();
    type No = { type: string; children: (No | string)[] | null };
    const acha = (no: No | string): No[] => (typeof no === 'string' ? [] : no.type === 'RCTScrollView' ? [no] : (no.children ?? []).flatMap(acha));
    const listas = acha(screen.toJSON() as unknown as No);
    expect(listas).toHaveLength(1);
    return JSON.stringify(listas[0]);
  };
  // Com a tela ainda montada, a mudança passa pelo `act`.
  afterEach(() => act(async () => letra(1)));

  it('o texto de apoio rola com a lista a partir do limite da biblioteca, e o título não', async () => {
    const lista = await comLetra(pecas.Folha.letraGrande);
    expect(lista).toContain('Nada se perde.');
    expect(lista).not.toContain('Mover para');
  });

  it('abaixo do limite, o texto de apoio fica parado com o título', async () => {
    expect(await comLetra(pecas.Folha.letraGrande - 0.01)).not.toContain('Nada se perde.');
    expect(screen.getByText('Nada se perde.')).toBeOnTheScreen();
  });
});

describe('ao soltar', () => {
  it('fecha depois de um terço da altura, ou depressa', () => {
    expect(aoSoltar(99, 0, 300)).toBeNull();
    expect(aoSoltar(100, 0, 300)).not.toBeNull();
    expect(aoSoltar(20, A.velocidade, 300)).not.toBeNull();
    expect(aoSoltar(20, A.velocidade - 0.01, 300)).toBeNull();
  });
  it('não fecha com pouco caminho, nem com o dedo voltando para cima', () => {
    expect(aoSoltar(A.curto - 1, 3, 300)).toBeNull();
    expect(aoSoltar(200, -A.velocidade, 300)).toBeNull();
  });
  it('sai na velocidade do dedo, entre o menor e o maior tempo', () => {
    expect(aoSoltar(100, 1, 300)?.duracao).toBe(200);
    expect(aoSoltar(100, 9, 300)?.duracao).toBe(A.fecha.minimo);
    expect(aoSoltar(150, 0, 300)?.duracao).toBe(A.fecha.maximo);
  });
  it('para cima, cede cada vez menos e nunca passa do máximo', () => {
    expect(resiste(20)).toBeLessThan(20);
    expect(resiste(40) - resiste(20)).toBeLessThan(resiste(20));
    expect(resiste(10_000)).toBeLessThanOrEqual(A.cede);
  });
});

it('segue o dedo, e o véu clareia na mesma proporção', async () => {
  await mostra();
  await arrasta(ALTURA / 4, { solta: false });
  expect(veu.get()).toBeCloseTo(0.75);
  await arrasta(-ALTURA, { solta: false });
  expect(veu.get()).toBe(1);
});

it('puxada até passar de um terço, fecha pela ação de cancelar', async () => {
  await mostra();
  await arrasta(ALTURA / 2, { y: NO_TITULO });
  expect(fechou).toHaveBeenCalledTimes(1);
  expect(veu.get()).toBe(0);
  await passa(desce.duracao);
  expect(screen.queryByText('lista')).toBeNull();
});

it('puxada curta, ou interrompida pelo sistema, volta', async () => {
  await mostra();
  await arrasta(40);
  expect(veu.get()).toBe(1);
  await arrasta(ALTURA / 2, { canceled: true });
  expect(veu.get()).toBe(1);
  expect(fechou).not.toHaveBeenCalled();
});

it('se quem abriu não fecha, a folha volta ao lugar', async () => {
  await mostra({ obedece: false });
  await arrasta(ALTURA / 2);
  expect(veu.get()).toBe(0);
  await passa(A.fecha.espera);
  expect(veu.get()).toBe(1);
  expect(screen.getByText('lista')).toBeOnTheScreen();
});

it('um toque na barra não fecha', async () => {
  await mostra();
  await act(async () => {
    gestos.pan.onBegin({ y: NA_BARRA, absoluteY: DEDO });
    gestos.pan.onFinalize({ canceled: true });
  });
  await passa(1000);
  expect(fechou).not.toHaveBeenCalled();
  expect(screen.getByText('lista')).toBeOnTheScreen();
});

it('o véu continua sendo o botão de cancelar', async () => {
  await mostra();
  expect(screen.getByRole('button', { name: 'Cancelar' })).toBeOnTheScreen();
});
