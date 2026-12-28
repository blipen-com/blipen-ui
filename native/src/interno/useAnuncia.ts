import { useEffect, useRef } from 'react';
import { AccessibilityInfo } from 'react-native';

/** Diz ao leitor de tela um estado que mudou na tela sem ninguém tocar nele. O de quando a peça apareceu não é dito. */
export function useAnuncia(texto: string | null) {
  const dito = useRef(texto);
  useEffect(() => {
    if (dito.current === texto) return;
    dito.current = texto;
    if (texto) AccessibilityInfo.announceForAccessibility(texto);
  }, [texto]);
}
