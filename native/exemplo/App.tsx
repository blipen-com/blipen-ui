import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import Animated, { useSharedValue, type SharedValue } from 'react-native-reanimated';
import { initialWindowMetrics, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { muda as mudaLetra } from './modules/letra';
import { Abas, Acoes as Linhas, ALTURA_DA_BARRA, AtrasDoVeu, BlipenUI, Button, Folha, NavItem, OtpInput, Paginas, SegmentedControl, Select, StepDialog, Switch, TabBar, TabItem, TextField, Texto, ThemeSwitch, useAbas, useCorAnimada, useTema, type FuncoesDoApp, type Preferencia } from './src/blipen-ui';
import { Acoes } from './telas/Acoes';
import { Apps } from './telas/Apps';
import { Assistente } from './telas/Assistente';
import { Campos } from './telas/Campos';
import { Escolhas } from './telas/Escolhas';
import { AltoDaFolha, ApoioDaFolha, Ficha, Lista } from './telas/Inteiras';

const IDIOMAS = [
  { value: 'pt-BR', label: 'Português' }, { value: 'en', label: 'English' }, { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' }, { value: 'de', label: 'Deutsch' }, { value: 'it', label: 'Italiano' },
] as const;
const LETRAS = [{ value: 1, label: '100%' }, { value: 1.3, label: '130%' }, { value: 2, label: '200%' }] as const;
const TELAS = ['acoes', 'campos', 'escolhas', 'assistente', 'apps'];
/** `apps`, `dados` e `envio` são três partes da mesma aba. `lista` e `ficha` são telas inteiras, com o topo da biblioteca. */
type Tela = 'acoes' | 'campos' | 'escolhas' | 'assistente' | 'apps' | 'dados' | 'envio' | 'lista' | 'ficha';

// Aqui um app de verdade zeraria o tempo parado e copiaria com prazo.
const funcoes: FuncoesDoApp = { aoUsar: () => {}, copiar: () => {} };

/** `blipenui://ver?tela=campos&tema=dark&idioma=de&letra=2&rola=600&etapa=1&folha=1` abre o exemplo em um ponto certo. */
function useLink(abre: (pedido: Record<string, string>) => void) {
  const chama = useRef(abre);
  useEffect(() => {
    chama.current = abre;
  });
  useEffect(() => {
    const le = (url: string | null | undefined) => {
      if (!url?.startsWith('blipenui://ver')) return;
      chama.current(Object.fromEntries((url.split('?')[1] ?? '').split('&').map((p) => p.split('=') as [string, string])));
    };
    void Linking.getInitialURL().then(le);
    const escuta = Linking.addEventListener('url', ({ url }) => le(url));
    return () => escuta.remove();
  }, []);
}

export default function App() {
  const [preferencia, setPreferencia] = useState<Preferencia>('system');
  const [idioma, setIdioma] = useState('pt-BR');
  const [toque, setToque] = useState(true);
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <BlipenUI preferencia={preferencia} aoMudarTema={setPreferencia} locale={idioma} funcoes={funcoes} retornoTatil={toque}>
        <Conteudo idioma={idioma} setIdioma={setIdioma} toque={toque} setToque={setToque} />
      </BlipenUI>
    </SafeAreaProvider>
  );
}

type Ajustes = { idioma: string; setIdioma: (idioma: string) => void; toque: boolean; setToque: (sim: boolean) => void };
function Conteudo({ idioma, setIdioma, toque, setToque }: Ajustes) {
  const { tema, preferencia, muda } = useTema();
  const [tela, setTela] = useState<Tela>('acoes');
  const aba = Math.max(0, TELAS.indexOf(tela === 'dados' || tela === 'envio' ? 'apps' : tela));
  const [letra, setLetra] = useState(1);
  const [etapa, setEtapa] = useState<'fechada' | 'aberta' | 'saindo'>('fechada');
  const [folha, setFolha] = useState(false);
  const veu = useSharedValue(0);
  const rolagem = useRef<ScrollViewInstance>(null);
  const fechaAFolha = useCallback(() => setFolha(false), []);
  // Primeiro a letra, depois a tela: refeita antes, ela seria medida com a letra antiga.
  const trocaLetra = (escala: number) => void mudaLetra(escala).then(() => setTimeout(() => setLetra(escala), 100));
  useLink((p) => {
    if (p.tema) muda(p.tema as Preferencia);
    if (p.idioma) setIdioma(p.idioma);
    if (p.letra) trocaLetra(Number(p.letra));
    if (p.tela) setTela(p.tela as Tela);
    setEtapa(p.etapa ? 'aberta' : 'fechada');
    setFolha(!!p.folha);
    setTimeout(() => rolagem.current?.scrollTo({ y: Number(p.rola ?? 0), animated: false }), 400);
  });
  // Outra letra, outra tela: o Android guarda a medida dos textos que já desenhou.
  return (
    <Animated.View key={letra} style={[estilos.tudo, useCorAnimada('page', 'backgroundColor')]}>
      <StatusBar style={tema === 'dark' ? 'light' : 'dark'} />
      <AtrasDoVeu veu={veu} coberta={etapa !== 'fechada' || folha}>
      {tela === 'lista' ? <Lista abreFicha={() => setTela('ficha')} abreFolha={() => setFolha(true)} volta={() => setTela('acoes')} /> : tela === 'ficha' ? <Ficha volta={() => setTela('lista')} /> : (
      <Abas current={aba}>
        <Paginas current={aba}>
          {[<Acoes key="acoes" />, <Campos key="campos" />, <Escolhas key="escolhas" />, <Assistente key="assistente" />, <Apps key="apps" parte={tela === 'dados' || tela === 'envio' ? tela : 'apps'} onParte={setTela} />].map((pagina, i) => (
            <Rolagem key={pagina.key} ref={i === aba ? rolagem : undefined}>
              <View style={estilos.topo}>
                <Texto medidas={{ fontSize: 24, lineHeight: 30, fontWeight: '700' }} accessibilityRole="header" style={estilos.titulo}>Blipen UI</Texto>
                <ThemeSwitch label="Tema escuro" />
              </View>
              <SegmentedControl aria-label="Tema" variant="tray" fullWidth value={preferencia} onChange={(p) => muda(p)} options={[{ value: 'system', label: 'Aparelho' }, { value: 'light', label: 'Claro' }, { value: 'dark', label: 'Escuro' }]} />
              <SegmentedControl aria-label="Tamanho da letra" variant="tray" fullWidth value={letra} onChange={trocaLetra} options={LETRAS} />
              <Select label="Idioma" options={IDIOMAS} value={idioma} onChange={(v) => setIdioma(v)} />
              <Switch label="Retorno tátil" checked={toque} onChange={setToque} />
              <Button variant="secondary" onClick={() => setEtapa('aberta')}>Abrir o StepDialog</Button>
              <Button variant="secondary" aria-expanded={folha} onClick={() => setFolha(true)}>Abrir a Folha</Button>
              <Button variant="secondary" onClick={() => setTela('lista')}>Ver uma tela inteira</Button>
              {pagina}
            </Rolagem>
          ))}
        </Paginas>
        <TabBar>
          <TabItem icon="bolt" label="Ações" current={tela === 'acoes'} onClick={() => setTela('acoes')} />
          <TabItem icon="note" label="Campos" current={tela === 'campos'} badge={3} onClick={() => setTela('campos')} />
          <TabItem icon="settings" label="Escolhas" current={tela === 'escolhas'} onClick={() => setTela('escolhas')} />
          <TabItem icon="mic" label="Assistente" current={tela === 'assistente'} onClick={() => setTela('assistente')} />
          <TabItem icon="device" label="Apps" current={tela === 'apps' || tela === 'dados' || tela === 'envio'} onClick={() => setTela('apps')} />
        </TabBar>
      </Abas>
      )}
      </AtrasDoVeu>
      <Folha aberta={folha} veu={veu} alto={<AltoDaFolha />} apoio={<ApoioDaFolha />} onFechar={fechaAFolha}>
        <Linhas>
          <NavItem icon="note" label="Nota" onClick={fechaAFolha} />
          <NavItem icon="globe" label="Link" count="Copiado agora" onClick={fechaAFolha} />
          <NavItem icon="person" label="Contato" current onClick={fechaAFolha} />
          <TextField label="Outro" placeholder="Escreva o tipo" />
        </Linhas>
      </Folha>
      {etapa === 'fechada' ? null : <Etapa veu={veu} saindo={etapa === 'saindo'} fecha={() => setEtapa('saindo')} onSaiu={() => setEtapa('fechada')} />}
    </Animated.View>
  );
}

function Rolagem({ ref, children }: { ref?: React.Ref<ScrollViewInstance>; children: React.ReactNode }) {
  const margens = useSafeAreaInsets();
  const abas = useAbas();
  const antes = useRef(0);
  return (
    <ScrollView
      ref={ref}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      onScroll={({ nativeEvent: { contentOffset: { y } } }) => {
        if (Math.abs(y - antes.current) < 8) return;
        abas?.recua(y > 40 && y > antes.current);
        antes.current = y;
      }}
      contentContainerStyle={[estilos.conteudo, { paddingTop: margens.top + 16, paddingBottom: margens.bottom + ALTURA_DA_BARRA + 24 }]}
    >
      {children}
    </ScrollView>
  );
}

function Etapa({ veu, saindo, fecha, onSaiu }: { veu: SharedValue<number>; saindo: boolean; fecha: () => void; onSaiu: () => void }) {
  const [passo, setPasso] = useState<'nome' | 'codigo'>('nome');
  return (
    <StepDialog aria-label="Convidar alguém" passo={passo} saindo={saindo} veu={veu} onSaiu={onSaiu}>
      <Texto medidas={{ fontSize: 20, lineHeight: 26, fontWeight: '700' }} accessibilityRole="header">{passo === 'nome' ? 'Convidar alguém' : 'Digite o código'}</Texto>
      {passo === 'nome' ? <TextField label="E-mail" type="email" /> : <OtpInput separator />}
      <Button onClick={() => (passo === 'nome' ? setPasso('codigo') : fecha())}>{passo === 'nome' ? 'Continuar' : 'Concluir'}</Button>
      <Button variant="ghost" onClick={fecha}>Fechar</Button>
    </StepDialog>
  );
}

const estilos = StyleSheet.create({
  tudo: { flex: 1 },
  conteudo: { paddingHorizontal: 18, gap: 28 },
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  titulo: { flexShrink: 1 },
});
