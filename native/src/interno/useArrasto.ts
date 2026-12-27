// Arrastar a folha pela barra ou pelo alto. As regras e as medidas são as de src/folha.js, da versão React. Tudo roda na linha
// das telas: só fechar passa pelo JavaScript.
import { useCallback, useEffect, useRef } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import { cancelAnimation, useSharedValue, withDelay, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { anima, type Movimento } from '../base/movimento';
import { pecas } from '../base/pecas';
import { tokens } from '../base/tokens';

const P = pecas.Folha;
const A = P.arrasta;

/** Para cima a folha cede cada vez menos, sem passar do máximo. */
export function resiste(d: number): number {
  'worklet';
  return A.cede * (1 - 1 / (1 + d / (A.cede * 2)));
}

/** O que fazer ao soltar em `y`, na velocidade `v` (pontos por ms, para baixo): a saída da folha, ou `null` se ela volta. */
export function aoSoltar(y: number, v: number, altura: number): Movimento | null {
  'worklet';
  const depressa = v >= A.velocidade;
  const longe = y >= altura * A.parte && v > -A.velocidade;
  if (y < A.curto || !(depressa || longe)) return null;
  // A saída continua na velocidade do dedo.
  const falta = Math.max(1, altura - y);
  const duracao = Math.round(Math.min(A.fecha.maximo, Math.max(A.fecha.minimo, v > 0 ? falta / v : A.fecha.maximo)));
  const [x1, y1, x2, y2] = A.fecha.curva;
  return { duracao, curva: [x1, y1 * Math.min(A.fecha.dobro, (Math.max(0, v) * duracao) / falta), x2, y2] };
}

type Folha = {
  /** De 0, embaixo, a 1, no lugar. Passa de 1 quando a folha cede para cima. */
  sobe: SharedValue<number>;
  veu: SharedValue<number>;
  altura: SharedValue<number>;
  quieto: boolean;
  onFechar: () => void;
};

export function useArrasto({ sobe, veu, altura, quieto, onFechar }: Folha) {
  /** O dedo na barra, de 0 a 1. */
  const toque = useSharedValue(0);
  /** O caminho do aceno, de 0 a 1. */
  const acena = useSharedValue(0);
  const naBarra = useSharedValue(false);
  const andou = useSharedValue(false);
  const base = useSharedValue(0);
  // De onde o dedo conta. Pela posição na tela: o `translationY` do iPhone só começa quando ele reconhece o gesto, e a
  // folha ficava atrás do dedo.
  const inicio = useSharedValue(0);

  // Enquanto não é nulo, a saída já começou no gesto, com este tempo.
  const saindo = useRef<number | null>(null);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);
  /** Quem monta a folha pergunta aqui se a saída já começou, e quanto dura. */
  const saidaEmCurso = useCallback(() => {
    const duracao = saindo.current;
    saindo.current = null;
    return duracao;
  }, []);
  const fecha = useCallback(
    (duracao: number) => {
      saindo.current = duracao;
      onFechar();
      // Se quem abriu a folha não a fechou, ela volta ao lugar.
      clearTimeout(espera.current);
      espera.current = setTimeout(() => {
        if (saidaEmCurso() === null) return;
        sobe.set(anima(1, A.volta, quieto));
        veu.set(anima(1, A.volta, quieto));
      }, A.fecha.espera);
    },
    [onFechar, quieto, saidaEmCurso, sobe, veu],
  );

  const gesto = usePanGesture({
    activeOffsetY: [-A.folga, A.folga],
    maxPointers: 1,
    onBegin: ({ y, absoluteY }) => {
      'worklet';
      // Quem segura a folha no meio da subida não a vê saltar.
      cancelAnimation(sobe);
      cancelAnimation(veu);
      cancelAnimation(acena);
      acena.set(0);
      andou.set(false);
      inicio.set(absoluteY);
      base.set(altura.get() * (1 - sobe.get()));
      naBarra.set(y < tokens.medida.touchTarget);
      if (naBarra.get()) toque.set(anima(1, P.pegador.responde, quieto));
    },
    onActivate: ({ absoluteY }) => {
      'worklet';
      andou.set(true);
      // Começa do zero, sem pular a folga.
      inicio.set(inicio.get() + Math.sign(absoluteY - inicio.get()) * A.folga);
      toque.set(anima(1, P.pegador.responde, quieto));
    },
    onUpdate: ({ absoluteY }) => {
      'worklet';
      const puxou = base.get() + absoluteY - inicio.get();
      const y = puxou >= 0 ? puxou : quieto ? 0 : -resiste(-puxou);
      sobe.set(1 - y / altura.get());
      veu.set(1 - Math.min(1, Math.max(0, y) / altura.get()));
    },
    onDeactivate: ({ canceled, velocityY }) => {
      'worklet';
      const saida = canceled ? null : aoSoltar(altura.get() * (1 - sobe.get()), velocityY / 1000, altura.get());
      sobe.set(anima(saida ? 0 : 1, saida ?? A.volta, quieto));
      veu.set(anima(saida ? 0 : 1, saida ?? A.volta, quieto));
      if (saida) scheduleOnRN(fecha, quieto ? 0 : saida.duracao);
    },
    onFinalize: () => {
      'worklet';
      const solta = anima(0, P.pegador.responde, quieto);
      toque.set(andou.get() ? solta : withDelay(A.aceno.solta, solta));
      if (andou.get()) return;
      if (base.get()) {
        sobe.set(anima(1, A.volta, quieto));
        veu.set(anima(1, A.volta, quieto));
      } else if (naBarra.get() && !quieto) {
        // Um toque só: a folha acena para baixo e mostra que dá para puxar.
        acena.set(anima(1, A.aceno, quieto));
      }
    },
  });

  return { gesto, toque, acena, saidaEmCurso };
}
