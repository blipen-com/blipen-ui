import { requireNativeView, requireOptionalNativeModule } from 'expo';
import { memo, type ComponentType } from 'react';
import { StyleSheet, View, type ColorValue, type ViewProps } from 'react-native';

import { useBase, useSemFundo, useTema } from '../base/tema';
import { tokens, type NomeDaCor, type NomeDaSombra } from '../base/tokens';

type PropsNativas = ViewProps & {
  /** As sombras, uma por trecho: "dentro (0 ou 1),x,y,borrão,r,g,b,a;…", na ordem do CSS. */
  sombra: string;
  raio: number;
  cor: ColorValue;
  /** Quanto a vista passa da peça em cada lado, para a sombra caber. */
  margem: number;
  /** Largura e altura da imagem que se guarda, sem a margem. O meio dela estica até o tamanho da peça. */
  caixa: readonly [number, number];
};
/** O módulo `blipen-relevo` desenha cada sombra uma vez, guarda a imagem e a estica pelo meio. Sem ele, a sombra é a comum. */
const Nativo: ComponentType<PropsNativas> | null = requireOptionalNativeModule('BlipenRelevo') ? requireNativeView<PropsNativas>('BlipenRelevo') : null;

type Lida = { trechos: string; margem: number };
const lidas = new Map<string, Lida>();
/** Do CSS para o lado nativo: "inset 3px 3px 7px rgba(0, 0, 0, 0.5), …" vira "1,3,3,7,0,0,0,0.5;…", com a folga que a sombra de fora pede. */
export function emTrechos(sombra: string): Lida {
  const pronta = lidas.get(sombra);
  if (pronta) return pronta;
  let margem = 1;
  const trechos = sombra.split(/,(?![^(]*\))/).map((parte) => {
    const lida = /^\s*(inset )?(-?[\d.]+)(?:px)? (-?[\d.]+)(?:px)? ([\d.]+)(?:px)? rgba\(([^)]+)\)\s*$/.exec(parte);
    if (!lida) throw new Error('Sombra fora do formato que o relevo parado lê');
    const [, dentro, x, y, borrao, cor = ''] = lida;
    if (!dentro) margem = Math.max(margem, Math.ceil(Math.max(Math.abs(Number(x)), Math.abs(Number(y))) + Number(borrao)));
    return [dentro ? 1 : 0, x, y, borrao, ...cor.split(',').map((n) => n.trim())].join(',');
  });
  const lida = { trechos: trechos.join(';'), margem };
  lidas.set(sombra, lida);
  return lida;
}

type Props = { sombra: NomeDaSombra; raio: number; /** A menor altura que a peça tem: dela para cima, estica. */ altura: number; fundo?: NomeDaCor };

/**
 * Um relevo que não anima, para as linhas de uma lista longa: a imagem dele serve a todas. O tema troca na hora, que é o
 * que o círculo e "reduzir movimento" pedem. Fica atrás do conteúdo, ocupando o espaço da peça.
 */
export const RelevoParado = memo(function RelevoParado({ sombra, raio, altura, fundo = 'page' }: Props) {
  const { tema } = useTema();
  const base = useBase();
  const vazada = useSemFundo() && fundo === 'page';
  const cor = vazada ? 'transparent' : tokens.cor[tema][fundo === 'page' ? base[tema] : fundo];
  const valor = tokens.sombra[tema][sombra];
  if (!Nativo) return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: raio, backgroundColor: cor, boxShadow: valor }]} />;
  const { trechos, margem } = emTrechos(valor);
  // Uma largura que já tem os dois cantos, a sombra de dentro e um meio liso para esticar.
  const largura = 2 * (raio + margem) + 1;
  return (
    <Nativo pointerEvents="none" style={{ position: 'absolute', top: -margem, left: -margem, right: -margem, bottom: -margem }} sombra={trechos} raio={raio} cor={cor} margem={margem} caixa={[largura, altura]} />
  );
});
