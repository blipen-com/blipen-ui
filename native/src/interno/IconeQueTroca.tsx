import { useLayoutEffect, useRef, type ComponentProps } from 'react';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useTema } from '../base/tema';

import { Icon } from '../pecas/Icon';

/** Um ícone que dá lugar a outro dentro do mesmo botão: o novo cresce no lugar. */
export function IconeQueTroca(props: ComponentProps<typeof Icon>) {
  const { quieto } = useTema();
  const chegou = useSharedValue(1);
  const antes = useRef(props.name);
  useLayoutEffect(() => {
    if (antes.current === props.name) return;
    antes.current = props.name;
    chegou.set(0);
    chegou.set(anima(1, pecas.Tema.icone, quieto));
  }, [chegou, props.name, quieto]);
  const style = useAnimatedStyle(() => ({
    opacity: chegou.get(),
    transform: [{ scale: pecas.Tema.icone.de + (1 - pecas.Tema.icone.de) * chegou.get() }],
  }));
  return (
    <Animated.View style={style}>
      <Icon {...props} />
    </Animated.View>
  );
}
