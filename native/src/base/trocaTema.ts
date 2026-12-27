// O círculo da troca de tema. A tela antiga fica por cima, em imagem, e um buraco redondo cresce nela até sumir:
// por baixo já está o app de verdade no tema novo, vivo e respondendo ao toque.
// A imagem existe só na memória do lado nativo. Ela nunca passa para o JavaScript, porque pode mostrar algo privado.
// O lado nativo é o módulo `blipen-troca-tema`. Sem ele, os dois temas se fundem.
import { requireOptionalNativeModule } from 'expo';

/** Um ponto da janela, em pontos de tela: o centro do controle tocado. */
export type Origem = { x: number; y: number };

type Modulo = {
  segura(vez: number): Promise<boolean>;
  abre(vez: number, x: number, y: number, duracao: number, curva: number[]): void;
  solta(vez: number): void;
};

const nativo = requireOptionalNativeModule<Modulo>('BlipenTrocaTema');

/** O mesmo prazo da versão web: se a imagem demora mais que isso, o tema troca sem ela. */
const PRAZO = 200;
let ultima = 0;

/** Põe a imagem da tela por cima do app. Devolve o número desta vez, ou `null` se não deu: aí o tema troca sem círculo. */
export async function seguraTela(): Promise<number | null> {
  if (!nativo) return null;
  const vez = ++ultima;
  let prazo: ReturnType<typeof setTimeout> | undefined;
  const pronta = await Promise.race([
    nativo.segura(vez).catch(() => false),
    new Promise<boolean>((ok) => {
      prazo = setTimeout(() => ok(false), PRAZO);
    }),
  ]);
  clearTimeout(prazo);
  if (pronta) return vez;
  nativo.solta(vez);
  return null;
}

/** Tira a imagem sem abrir o círculo. */
export function soltaTela(vez: number) {
  nativo?.solta(vez);
}

/** Abre o círculo a partir de `origem` até o canto mais distante. No fim, a imagem some. */
export function abreCirculo(vez: number, origem: Origem, { duracao, curva }: { duracao: number; curva: readonly number[] }) {
  nativo?.abre(vez, origem.x, origem.y, duracao, [...curva]);
}

/** Como a tela passa de um tema ao outro. */
export type Passagem = 'nada' | 'direta' | 'circulo' | 'funde';

type Pedido = {
  /** Falso quando a escolha não muda o que está na tela: "como o sistema", com ele já no mesmo tema. */
  muda: boolean;
  /** O centro do controle tocado. Sem ele, quem trocou foi o aparelho ou o próprio app. */
  origem: Origem | null;
  /** "Reduzir movimento" ligado. */
  quieto: boolean;
};

export function comoTroca({ muda, origem, quieto }: Pedido): Passagem {
  if (!muda) return 'nada';
  if (quieto) return 'direta';
  return origem ? 'circulo' : 'funde';
}
