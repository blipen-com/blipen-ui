// O Reanimated anima no lado nativo, que não existe no Jest. Aqui cada valor vai direto ao fim.
jest.mock('react-native-reanimated', () => {
  const { useEffect, useRef } = jest.requireActual('react');
  const { Text, View } = jest.requireActual('react-native');
  // Quem acompanha um valor animado é chamado a cada mudança.
  const reacoes = new Set();
  const valor = (inicial) => {
    const v = { value: inicial, get: () => v.value, set: (novo) => { v.value = novo; reacoes.forEach((reage) => reage()); } };
    return v;
  };
  // O último quadro pedido: o teste chama `quadros.passa(ms)` para o tempo correr, se ele estiver ligado.
  const quadros = { faz: null, ligado: false, passa: (ms) => quadros.ligado && quadros.faz({ timeSincePreviousFrame: ms }) };
  return {
    __esModule: true,
    quadros,
    default: { Text, View, createAnimatedComponent: (componente) => componente },
    Easing: { bezier: () => Object.assign((x) => x, { factory: () => (x) => x }) },
    ReduceMotion: { Never: 'never' },
    interpolate: (v, entrada, saida) => {
      const i = Math.max(1, entrada.findIndex((x) => v <= x));
      return saida[i - 1] + ((v - entrada[i - 1]) / (entrada[i] - entrada[i - 1])) * (saida[i] - saida[i - 1]);
    },
    interpolateColor: (v, _entrada, [de, para]) => (v < 0.5 ? de : para),
    useAnimatedProps: (faz) => faz(),
    useAnimatedReaction: (prepara, reage) => {
      const r = useRef({});
      useEffect(() => void Object.assign(r.current, { prepara, reage }));
      useEffect(() => {
        const vez = () => {
          const { antes } = r.current;
          const agora = r.current.prepara();
          if (agora === antes) return;
          r.current.antes = agora;
          r.current.reage(agora, antes ?? null);
        };
        vez();
        reacoes.add(vez);
        return () => void reacoes.delete(vez);
      }, []);
    },
    useAnimatedStyle: (faz) => faz(),
    useDerivedValue: (faz) => valor(faz()),
    useReducedMotion: () => false,
    useFrameCallback: (faz) => {
      quadros.faz = faz;
      return useRef({ setActive: (sim) => { quadros.ligado = sim; } }).current;
    },
    useSharedValue: (inicial) => {
      const guarda = useRef(null);
      guarda.current ??= valor(inicial);
      return guarda.current;
    },
    withTiming: (fim, { duration = 0 } = {}, aoFim) => {
      if (aoFim) setTimeout(() => aoFim(true), duration);
      return fim;
    },
    withSpring: (fim) => fim,
    withRepeat: (fim) => fim,
    withSequence: (...fins) => fins.at(-1),
    withDelay: (_espera, fim) => fim,
    cancelAnimation: () => {},
  };
});

jest.mock('react-native-worklets', () => ({ scheduleOnRN: (faz, ...valores) => faz(...valores), scheduleOnUI: (faz, ...valores) => faz(...valores) }));

// O dedo também é do lado nativo. O último gesto montado fica em `gestos.pan`, e o teste chama os passos dele.
jest.mock('react-native-gesture-handler', () => {
  const { View } = jest.requireActual('react-native');
  const gestos = { pan: null };
  return { gestos, GestureHandlerRootView: View, GestureStateManager: { fail: () => {} }, GestureDetector: ({ children }) => children, usePanGesture: (config) => (gestos.pan = config) };
});
