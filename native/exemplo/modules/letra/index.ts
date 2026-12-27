import { requireNativeModule } from 'expo';

/** Só do exemplo: muda o tamanho da letra dentro do app, sem ir aos ajustes do aparelho. */
export const { muda } = requireNativeModule<{ muda(escala: number): Promise<void> }>('ExemploLetra');
