import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, AppState, StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { useTextos } from '../idiomas/i18n';
import { Button } from '../pecas/Button';
import { useLeitorDeTela } from './opcoes';
import { Relevo } from './Relevo';
import { Surge } from './Surge';
import { Texto } from './Texto';
import { useAnda } from './useAnda';

const A = pecas.Apps;
const P = A.apagado;
const RETA = [0, 0, 1, 1] as const;
/** O leitor de tela lê o aviso e ainda precisa chegar ao botão: para ele, o prazo é maior. */
const COM_LEITOR = 3;
/** Quem larga a linha ainda tem este tempo, mesmo que o prazo estivesse no fim. */
const MINIMO = 800;

/** A linha apagada diz o que houve, com o Desfazer. A contagem para enquanto o dedo está nela. */
function Apagado({ diz, vai, vao, altura, onDesfaz, onVence }: { diz: string; vai: boolean; vao: number; altura: number; onDesfaz: () => void; onVence: () => void }) {
  const { quieto } = useTema();
  const { t } = useTextos();
  const leitor = useLeitorDeTela();
  const prazo = P.prazo * (leitor ? COM_LEITOR : 1);
  const vence = useRef(onVence);
  useEffect(() => {
    vence.current = onVence;
  });
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fim = useRef(0);
  const resta = useRef<number>(prazo);
  const fio = useSharedValue(1);
  const anda = useCallback(() => {
    clearTimeout(relogio.current);
    fim.current = Date.now() + resta.current;
    relogio.current = setTimeout(() => vence.current(), resta.current);
    fio.set(anima(0, { duracao: resta.current, curva: RETA }, false));
  }, [fio]);
  const para = () => {
    clearTimeout(relogio.current);
    cancelAnimation(fio);
    resta.current = Math.max(MINIMO, fim.current - Date.now());
  };
  useEffect(() => {
    resta.current = prazo;
    fio.set(1);
    anda();
    return () => clearTimeout(relogio.current);
  }, [anda, fio, prazo]);
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(diz);
  }, [diz]);

  const alto = useSharedValue(0);
  const some = useAnda(vai ? 1 : 0, P.recolhe, quieto);
  const caixa = useAnimatedStyle(() => (some.get() > 0 ? { height: alto.get() * (1 - some.get()), marginBottom: -vao * some.get(), opacity: 1 - some.get(), overflow: 'hidden' as const } : { opacity: 1 }));
  const encurta = useAnimatedStyle(() => ({ width: `${100 * fio.get()}%` }));
  const laranja = useCorAnimada('primary', 'backgroundColor');
  return (
    <Animated.View pointerEvents={vai ? 'none' : 'auto'} style={caixa} onLayout={(e) => (vai ? undefined : alto.set(e.nativeEvent.layout.height))} onTouchStart={para} onTouchEnd={anda} onTouchCancel={anda}>
      <Surge mexe movimento={A.surge} de={A.surge.de} style={[estilos.linha, { minHeight: altura }]}>
        <Relevo sombra="insetSm" raio={P.raio} style={StyleSheet.absoluteFill} />
        <Texto medidas={P.texto} cor="muted" style={estilos.texto}>
          {diz}
        </Texto>
        <Button size="sm" variant="secondary" onClick={onDesfaz}>
          {t('aui.ask.undo')}
        </Button>
        {quieto ? null : (
          <View pointerEvents="none" style={estilos.fio}>
            <Animated.View style={[estilos.resta, laranja, encurta]} />
          </View>
        )}
      </Surge>
    </Animated.View>
  );
}

type Id = string | number;
type Fora = { id: Id; diz: string; vai: boolean };

/**
 * Apagar com volta. A linha vira a resposta, e `fim` só roda quando o prazo acaba, quando a lista sai da tela ou quando o
 * app vai para trás. `apaga(id, diz, fim)` começa; `linha(id)` devolve a resposta no lugar da linha, ou `null`.
 * `vao` é o espaço entre as linhas: ele se fecha junto com a que some.
 */
export function useApaga(vao: number, altura: number = P.altura) {
  const { quieto } = useTema();
  const [fora, setFora] = useState<readonly Fora[]>([]);
  const espera = useRef(new Map<Id, () => unknown>());
  const some = useCallback((id: Id) => setFora((l) => l.filter((x) => x.id !== id)), []);
  const faz = useCallback(async (id: Id) => {
    const fim = espera.current.get(id);
    espera.current.delete(id);
    try {
      await fim?.();
    } catch {
      // Não deu: a linha volta.
    }
  }, []);
  useEffect(() => {
    const mapa = espera.current;
    const tudo = () => [...mapa.keys()].map((id) => faz(id).then(() => some(id)));
    const escuta = AppState.addEventListener('change', (estado) => {
      if (estado === 'background') tudo();
    });
    return () => {
      escuta.remove();
      tudo();
    };
  }, [faz, some]);
  return {
    fora: (id: Id) => fora.some((x) => x.id === id),
    apaga: (id: Id, diz: string, fim: () => unknown) => {
      espera.current.set(id, fim);
      setFora((l) => [...l.filter((x) => x.id !== id), { id, diz, vai: false }]);
    },
    linha: (id: Id): ReactNode => {
      const x = fora.find((y) => y.id === id);
      if (!x) return null;
      return (
        <Apagado
          key={`fora-${id}`}
          diz={x.diz}
          vai={x.vai}
          vao={vao}
          altura={altura}
          onDesfaz={() => {
            espera.current.delete(id);
            some(id);
          }}
          onVence={() => {
            setFora((l) => l.map((y) => (y.id === id ? { ...y, vai: true } : y)));
            setTimeout(() => void faz(id).then(() => some(id)), quieto ? 0 : P.recolhe.duracao);
          }}
        />
      );
    },
  };
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: P.vao, paddingTop: P.cima, paddingEnd: P.fim, paddingBottom: P.baixo, paddingStart: P.inicio },
  texto: { flexShrink: 1, minWidth: 0 },
  fio: { position: 'absolute', left: P.fio.lados, right: P.fio.lados, bottom: P.fio.baixo, height: P.fio.altura },
  resta: { height: '100%', borderRadius: P.fio.altura / 2 },
});
