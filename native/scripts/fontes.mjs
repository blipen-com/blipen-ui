// Gera em `fonts/` um arquivo da Inter para cada peso, que é o que o iOS e o Android carregam. Roda com `yarn fontes`.
// Fonte: fonts/inter-latin-wght-normal.woff2, a mesma da versão React.
import { entrega, leBytes, termina } from './comum.mjs';
import { pesoDaFonte } from './fonte.mjs';

const PESOS = [
  { peso: 400, estilo: 'Regular' },
  { peso: 500, estilo: 'Medium' },
  { peso: 600, estilo: 'SemiBold' },
  { peso: 700, estilo: 'Bold' },
];
const variavel = leBytes('fonts/inter-latin-wght-normal.woff2');
for (const p of PESOS) entrega(`fonts/Inter-${p.estilo}.ttf`, await pesoDaFonte(variavel, 'Inter', p));
termina('fontes');
