import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { BackHandler, Image, Linking, StyleSheet, TextInput, useWindowDimensions, View, type ImageSourcePropType, type StyleProp, type TextInputInstance, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence } from 'react-native-reanimated';

import { useFuncoes } from '../base/funcoes';
import type { NomeDoIcone } from '../base/icones';
import { anima } from '../base/movimento';
import { pecas } from '../base/pecas';
import { useCorAnimada, useTema } from '../base/tema';
import { tokens } from '../base/tokens';
import { useTextos } from '../idiomas/i18n';
import { Abre } from '../interno/Abre';
import { useAoAlcance } from '../interno/AtrasDoVeu';
import { conversas, familia, type Fio } from '../interno/contasDosApps';
import { Desenho, type Desenhavel } from '../interno/Desenho';
import { frase } from '../interno/frase';
import { CamadaDoEstado, FundoDoCampo, Gaveta, gavetaDaPeca } from '../interno/Gaveta';
import { Linhao } from '../interno/Linhao';
import { Redondo } from '../interno/Redondo';
import { Relevo, type Quanto } from '../interno/Relevo';
import { Rola } from '../interno/Rola';
import { useCamadaDeCima } from '../interno/Sobreposta';
import { Surge } from '../interno/Surge';
import { Texto } from '../interno/Texto';
import { Toque } from '../interno/Toque';
import { useAnda } from '../interno/useAnda';
import { useAnuncia } from '../interno/useAnuncia';
import { useApaga } from '../interno/useApaga';
import { useFoco } from '../interno/useFoco';
import { useValor } from '../interno/useValor';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Button } from './Button';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { StepDialog } from './StepDialog';

const P = pecas.PostCard;
const A = pecas.Apps;
const C = P.comentario;
const V = P.visor;
/** As fotos que cabem no aviso. As outras ficam no visor. */
const CABEM = 4;

type Id = string | number;
export type PostCardComment = {
  id: Id;
  author: string;
  /** Uma foto. Sem ela, as iniciais. */
  picture?: string;
  /** Quando, e de onde: "Hoje, 11:20". */
  detail?: string;
  text?: string;
  /** O `id` do comentário a que responde. */
  replyTo?: Id | null;
  /** É de quem está lendo: mostra o botão de apagar. */
  mine?: boolean;
  /** Apagado, mas com respostas: no lugar fica "Comentário apagado". */
  deleted?: boolean;
};
export type PostCardFile = {
  id?: Id;
  name: string;
  /** "2 páginas, 180 KB" */
  detail?: string;
  /** Abre no aparelho. Sem ele, chama `onOpenFile`. */
  href?: string;
};
export type PostCardPhoto = {
  /** O endereço da foto, ou um `require`. */
  src: string | ImageSourcePropType;
  /** O que a foto mostra. */
  alt: string;
};
export type PostCardProps = {
  author: string;
  /** Uma foto, no lugar do ícone. */
  picture?: string;
  icon?: Desenhavel;
  /** Quando foi publicado, já escrito. */
  date?: string;
  pinned?: boolean;
  title: string;
  /** Quando acontece o que o aviso diz. */
  when?: { title: string; detail?: string };
  text?: string;
  /** Aparecem até quatro; o visor mostra todas. */
  photos?: readonly PostCardPhoto[];
  files?: readonly PostCardFile[];
  onOpenFile?: (file: PostCardFile) => void;
  likes?: number;
  liked?: boolean;
  defaultLiked?: boolean;
  /** Sem ela e sem `liked`, não há botão de curtir. */
  onLike?: (liked: boolean) => void;
  /** Do mais antigo ao mais novo. Sem eles, não há botão de comentários. */
  comments?: readonly PostCardComment[];
  /** Envia. `replyTo` é o comentário respondido. Se a promessa falhar, o texto continua no campo. */
  onComment?: (text: string, replyTo?: Id) => unknown;
  /** Chamada quando acaba o prazo do Desfazer. */
  onDeleteComment?: (id: Id) => unknown;
  /** Quantas letras cabem em um comentário. */
  maxLength?: number;
  /** O endereço que o botão de compartilhar copia. Precisa de `funcoes.copiar` na `BlipenUI`. */
  link?: string;
  /** Os comentários começam à mostra. */
  defaultOpen?: boolean;
  style?: StyleProp<ViewStyle>;
};

const deOnde = (src: PostCardPhoto['src']) => (typeof src === 'string' ? { uri: src } : src);

/** Um aviso aberto, com tudo à mostra: quando é, o texto, os anexos e a conversa embaixo. */
export function PostCard({
  author, picture, icon = 'people', date, pinned = false, title, when, text, photos = [], files = [], onOpenFile, likes = 0, liked, defaultLiked = false, onLike, comments, onComment, onDeleteComment, maxLength = 300, link, defaultOpen = false, style,
}: PostCardProps) {
  const { t, formatNumber } = useTextos();
  const { copiar } = useFuncoes();
  const [eu, setEu] = useValor(liked, defaultLiked, onLike);
  const [contava] = useState(eu);
  const [ve, setVe] = useState(defaultOpen);
  const [copiou, setCopiou] = useState<boolean | null>(null);
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(relogio.current), []);
  const apaga = useApaga(P.conversa.vao, P.conversa.apagado);
  // `likes` já conta a curtida de quem lê quando ela veio do app; a dada aqui se soma até o app mandar o número novo.
  const gostam = likes + (liked === undefined ? Number(eu) - Number(contava) : 0);
  const vivos = (comments ?? []).filter((c) => !c.deleted && !apaga.fora(c.id)).length;
  const leva = async () => {
    let ok = true;
    try {
      await copiar?.(link!);
    } catch {
      ok = false;
    }
    setCopiou(ok);
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => setCopiou(null), P.reage.volta);
  };
  const diz = copiou === null ? null : t(copiou ? 'aui.post.linkCopied' : 'aui.post.linkFailed');
  useAnuncia(diz);
  // Com a letra grande, a etiqueta vai para baixo da data: ao lado, ela partiria o nome no meio.
  const grande = useWindowDimensions().fontScale > 1.3;
  const fixado = pinned ? <Badge tone="info">{t('aui.post.pinned')}</Badge> : null;
  return (
    <Relevo sombra="card" raio={P.raio} style={[estilos.aviso, style]}>
      <View style={[estilos.autor, !picture && estilos.semFoto]}>
        {picture ? (
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Avatar name={author} src={picture} size={40} />
          </View>
        ) : (
          <View style={estilos.marca}>
            <Desenho nome={icon} size={A.linhao.icone} color="muted" />
          </View>
        )}
        <View style={estilos.quem}>
          <Texto medidas={A.linhao.nome}>{author}</Texto>
          {date ? (
            <Texto medidas={A.linhao.detalhe} cor="muted">
              {date}
            </Texto>
          ) : null}
          {grande ? fixado : null}
        </View>
        {grande ? null : fixado}
      </View>
      <Texto medidas={P.titulo} accessibilityRole="header">
        {title}
      </Texto>
      {when ? (
        <Relevo sombra="insetSm" raio={P.quando.raio} style={estilos.quando}>
          <Icon name="clock" size={P.quando.icone} color="accent" />
          <View style={estilos.quandoTexto}>
            <Texto medidas={P.quando.nome}>{when.title}</Texto>
            {when.detail ? (
              <Texto medidas={P.quando.detalhe} cor="muted">
                {when.detail}
              </Texto>
            ) : null}
          </View>
        </Relevo>
      ) : null}
      {text ? (
        <Texto medidas={P.texto} cor="muted">
          {text}
        </Texto>
      ) : null}
      {photos.length > 0 ? <Fotos fotos={photos} /> : null}
      {files.length > 0 ? (
        <View accessibilityRole="list" style={estilos.arquivos}>
          {files.map((f) => (
            <Arquivo key={f.id ?? f.name} f={f} onOpen={onOpenFile} />
          ))}
        </View>
      ) : null}
      <View style={estilos.reage}>
        {onLike || liked !== undefined ? (
          <Pilula rotulo={t('aui.post.like', { count: gostam })} ligada={eu} estado={{ checked: eu }} onClick={() => setEu(!eu)}>
            <Coracao gosta={eu} />
            <Conta n={gostam} escrita={formatNumber(gostam)} ligada={eu} />
          </Pilula>
        ) : null}
        {comments ? (
          <Pilula rotulo={t('aui.post.comments', { count: vivos })} ligada={ve} estado={{ expanded: ve }} onClick={() => setVe(!ve)}>
            <Icon name="comment" size={P.reage.icone} color={ve ? 'accent' : 'muted'} />
            <Conta n={vivos} escrita={formatNumber(vivos)} ligada={ve} />
          </Pilula>
        ) : null}
        {link && copiar ? (
          <Pilula rotulo={t('aui.post.copyLink')} lados={P.reage.leva} onClick={() => void leva()} style={estilos.leva}>
            {diz ? (
              <Surge mexe movimento={A.surge} de={A.surge.de}>
                <Texto medidas={P.reage.letra} cor={copiou ? 'accent' : 'muted'}>
                  {diz}
                </Texto>
              </Surge>
            ) : null}
            <Icon name={copiou ? 'check' : 'share'} size={P.reage.icone} color={copiou ? 'accent' : 'muted'} />
          </Pilula>
        ) : null}
      </View>
      {comments ? (
        <View style={estilos.conversa}>
          <Abre aberto={ve} folga={P.conversa.folga} embaixo={P.conversa.folga} style={estilos.conversaDentro}>
            <Comentarios titulo={title} comentarios={comments} limite={maxLength} onComment={onComment} onDelete={onDeleteComment} apaga={apaga} aberta={ve} />
          </Abre>
        </View>
      ) : null}
    </Relevo>
  );
}

/* ---------- Os botões ---------- */
type PropsDaPilula = { rotulo: string; ligada?: boolean; estado?: { checked?: boolean; expanded?: boolean }; lados?: number; onClick: () => void; style?: StyleProp<ViewStyle>; children: ReactNode };
function Pilula({ rotulo, ligada = false, estado, lados = P.reage.lados, onClick, style, children }: PropsDaPilula) {
  const { quieto } = useTema();
  const raio = P.reage.altura / 2;
  const fica = useAnda(ligada ? 1 : 0, A.rapido, quieto);
  return (
    <Toque papel={estado ? 'escolha' : 'botao'} aperta={A.aperta} raio={raio} accessibilityLabel={rotulo} accessibilityRole={estado?.checked === undefined ? 'button' : 'togglebutton'} accessibilityState={estado} onPress={onClick} style={style}>
      {(apertada) => (
        <>
          <Relevo sombra="raisedSm" outra="insetSm" quanto={fica} raio={raio} style={StyleSheet.absoluteFill} />
          {/* Ligada, ela já está funda: o dedo a afunda mais. */}
          <CamadaDoEstado aparece={apertada}>
            <Relevo sombra={ligada ? 'inset' : 'insetSm'} raio={raio} style={StyleSheet.absoluteFill} />
          </CamadaDoEstado>
          <View style={[estilos.pilula, { paddingHorizontal: lados }]}>{children}</View>
        </>
      )}
    </Toque>
  );
}
const Conta = ({ n, escrita, ligada }: { n: number; escrita: string; ligada: boolean }) => (
  <Rola v={n} chave={escrita}>
    <Texto medidas={P.reage.letra} cor={ligada ? 'accent' : 'muted'} style={estilos.algarismos}>
      {escrita}
    </Texto>
  </Rola>
);
/** Ao curtir, o coração encolhe, passa do tamanho e volta. */
function Coracao({ gosta }: { gosta: boolean }) {
  const { quieto } = useTema();
  const G = P.gosta;
  const z = useSharedValue(1);
  const antes = useRef(gosta);
  useEffect(() => {
    if (antes.current === gosta) return;
    antes.current = gosta;
    if (!gosta || quieto) return;
    z.set(G.de);
    z.set(withSequence(anima(G.pico, { duracao: G.duracao * G.meio, curva: G.curva }, false), anima(1, { duracao: G.duracao * (1 - G.meio), curva: G.curva }, false)));
  }, [G, gosta, quieto, z]);
  const pula = useAnimatedStyle(() => ({ transform: [{ scale: z.get() }] }));
  return (
    <Animated.View style={pula}>
      <Icon name="heart" size={P.reage.icone} color={gosta ? 'primary' : 'muted'} filled={gosta} />
    </Animated.View>
  );
}
function Seta({ cima }: { cima: boolean }) {
  const { quieto } = useTema();
  const gira = useAnda(cima ? 1 : 0, A.padrao, quieto);
  const vira = useAnimatedStyle(() => ({ transform: [{ rotate: `${180 * gira.get()}deg` }] }));
  return (
    <Animated.View style={vira}>
      <Icon name="chevron-down" size={16} color="muted" />
    </Animated.View>
  );
}

/* ---------- Fotos e arquivos ---------- */
function Fotos({ fotos }: { fotos: readonly PostCardPhoto[] }) {
  const { t, formatNumber } = useTextos();
  const mostra = useCamadaDeCima();
  const [largura, setLargura] = useState(0);
  const [abriu, setAbriu] = useState<number | null>(null);
  const n = fotos.length;
  useEffect(() => {
    if (abriu === null) return;
    mostra(<Visor fotos={fotos} comeca={abriu} onSaiu={() => setAbriu(null)} />);
  }, [abriu, fotos, mostra]);
  const aberto = abriu !== null;
  useEffect(() => {
    if (!aberto) return;
    return () => mostra(null);
  }, [aberto, mostra]);
  const F = P.fotos;
  /** Quantas cabem na linha de baixo, ou na única. */
  const colunas = n === 2 ? 2 : Math.min(n, CABEM) - 1;
  const lado = (largura - (colunas - 1) * F.vao) / colunas;
  return (
    <View accessibilityLabel={t('aui.post.photos', { count: n })} style={estilos.fotos} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
      {largura > 0
        ? fotos.slice(0, CABEM).map((f, k) => {
            const inteira = n !== 2 && k === 0;
            const w = inteira ? largura : lado;
            return (
              <Toque
                key={k}
                aperta={A.aperta}
                raio={F.raio}
                accessibilityRole="imagebutton"
                accessibilityLabel={t('aui.post.photoOpen', { n: k + 1, total: n, name: f.alt })}
                onPress={() => setAbriu(k)}
                // Um ponto a menos: no arredondamento, a última cairia para a linha de baixo.
                style={{ width: Math.floor(w), height: w / (inteira ? F.grande : n === 2 ? F.duas : F.miuda) }}
              >
                {(apertada) => (
                  <Foto apertada={apertada} src={f.src}>
                    {k === CABEM - 1 && n > CABEM ? <Mais>{`+${formatNumber(n - CABEM)}`}</Mais> : null}
                  </Foto>
                )}
              </Toque>
            );
          })
        : null}
    </View>
  );
}
function Foto({ apertada, src, children }: { apertada: Quanto; src: PostCardPhoto['src']; children: ReactNode }) {
  const encolhe = useAnimatedStyle(() => ({ transform: [{ scale: 1 - (1 - P.fotos.aperta) * apertada.get() }] }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, encolhe]}>
      <Relevo sombra="raisedSm" raio={P.fotos.raio} style={StyleSheet.absoluteFill} />
      <View style={estilos.foto}>
        <Image source={deOnde(src)} resizeMode="cover" accessible={false} style={estilos.cheia} />
        {children}
      </View>
    </Animated.View>
  );
}
function Mais({ children }: { children: string }) {
  return (
    <Animated.View style={[estilos.mais, useCorAnimada('backdrop', 'backgroundColor')]}>
      <Texto medidas={P.fotos.mais}>{children}</Texto>
    </Animated.View>
  );
}
/** Uma foto por vez, em um diálogo. Fecha pelo botão ou pelo voltar do Android. */
function Visor({ fotos, comeca, onSaiu }: { fotos: readonly PostCardPhoto[]; comeca: number; onSaiu: () => void }) {
  const { t } = useTextos();
  const { height } = useWindowDimensions();
  const [i, setI] = useState(comeca);
  const [sai, setSai] = useState(false);
  const [largura, setLargura] = useState(0);
  const [medidas, setMedidas] = useState<Readonly<Record<number, number>>>({});
  const n = fotos.length;
  const uma = fotos[Math.min(i, n - 1)]!;
  const anda = (d: number) => setI((x) => (x + d + n) % n);
  useEffect(() => {
    const volta = BackHandler.addEventListener('hardwareBackPress', () => {
      setSai(true);
      return true;
    });
    return () => volta.remove();
  }, []);
  // A foto inteira, sem passar da tela. Enquanto ela carrega, vale a proporção da grande.
  const proporcao = medidas[i] ?? P.fotos.grande;
  const alto = Math.min(largura / proporcao, Math.max(V.menor, height - V.resto));
  const varias = n > 1;
  const conta = t('aui.post.photo', { n: i + 1, total: n });
  useAnuncia(varias ? `${conta}. ${uma.alt}` : null);
  return (
    <StepDialog aria-label={varias ? conta : uma.alt} saindo={sai} onSaiu={onSaiu}>
      <View style={estilos.visorAlto}>
        <View style={estilos.quem}>
          <Texto medidas={P.titulo} accessibilityRole="header">
            {varias ? conta : uma.alt}
          </Texto>
          {varias ? (
            <Texto medidas={P.texto} cor="muted">
              {uma.alt}
            </Texto>
          ) : null}
        </View>
        <IconButton icon="x" label={t('aui.close')} onClick={() => setSai(true)} />
      </View>
      <View style={estilos.visorFoto} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
        {largura > 0 ? (
          <Surge key={i} mexe movimento={A.surge} de={A.surge.de}>
            <Image
              source={deOnde(uma.src)}
              accessible
              accessibilityRole="image"
              accessibilityLabel={uma.alt}
              resizeMode="cover"
              onLoad={({ nativeEvent: { source } }) => {
                if (!source?.width || !source.height) return;
                const nova = source.width / source.height;
                // A mesma medida não refaz a tela.
                setMedidas((m) => (m[i] === nova ? m : { ...m, [i]: nova }));
              }}
              style={{ width: alto * proporcao, height: alto, borderRadius: V.raio }}
            />
          </Surge>
        ) : null}
      </View>
      {varias ? (
        <View style={estilos.visorPe}>
          <IconButton icon="back" label={t('aui.post.photoPrev')} onClick={() => anda(-1)} />
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={estilos.pontos}>
            {fotos.map((_, k) => (
              <Ponto key={k} uso={k === i} />
            ))}
          </View>
          <IconButton icon="back" espelhado label={t('aui.post.photoNext')} onClick={() => anda(1)} />
        </View>
      ) : null}
    </StepDialog>
  );
}
function Ponto({ uso }: { uso: boolean }) {
  const { quieto } = useTema();
  const liga = useAnda(uso ? 1 : 0, A.calmo, quieto);
  const cresce = useAnimatedStyle(() => ({ width: V.ponto + (V.pontoEmUso - V.ponto) * liga.get() }));
  return <Animated.View style={[estilos.ponto, useCorAnimada(uso ? 'primary' : 'borderStrong', 'backgroundColor'), cresce]} />;
}

function Arquivo({ f, onOpen }: { f: PostCardFile; onOpen?: (file: PostCardFile) => void }) {
  const { t } = useTextos();
  const tipo = familia(f.name);
  const marca = (tipo === 'key' ? 'key' : `arquivo-${tipo}`) as NomeDoIcone;
  return (
    <Toque
      papel="linha"
      aperta={A.aperta}
      raio={A.linhao.raio}
      accessibilityRole={f.href ? 'link' : 'button'}
      accessibilityLabel={t('aui.file.open', { name: f.name })}
      onPress={() => {
        if (f.href) Linking.openURL(f.href).catch(() => {});
        else onOpen?.(f);
      }}
    >
      {(apertada) => <Linhao apertada={apertada} title={f.name} detail={f.detail} marca={<Icon name={marca} size={pecas.Arquivo.tamanho} color="ink" />} fim={<Icon name="open" size={18} color="muted" />} />}
    </Toque>
  );
}

/* ---------- Comentários ---------- */
type PropsDaConversa = {
  titulo: string;
  comentarios: readonly PostCardComment[];
  limite: number;
  onComment?: PostCardProps['onComment'];
  onDelete?: PostCardProps['onDeleteComment'];
  apaga: ReturnType<typeof useApaga>;
  aberta: boolean;
};
function Comentarios({ titulo, comentarios, limite, onComment, onDelete, apaga, aberta }: PropsDaConversa) {
  const { t } = useTextos();
  const risco = useCorAnimada('border', 'backgroundColor');
  const [a, setA] = useState<Id | null>(null);
  const [abertos, setAbertos] = useState<readonly Id[]>([]);
  const por = new Map(comentarios.map((c) => [c.id, c]));
  const pedido = a === null ? undefined : por.get(a);
  const alvo = pedido && !pedido.deleted && !apaga.fora(pedido.id) ? pedido : null;
  const fios = conversas(comentarios);
  const troca = (k: Id) => setAbertos((l) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]));
  const linha = (c: PostCardComment | undefined, fio?: Fio<PostCardComment>) => {
    const n = fio ? fio.respostas.filter((r) => !apaga.fora(r.id)).length : 0;
    const ve = fio !== undefined && abertos.includes(fio.id);
    const texto = t(ve ? 'aui.post.hideReplies' : 'aui.post.showReplies', { count: n });
    const ver =
      fio && n > 0 ? (
        <Button size="sm" variant="secondary" iconRight={<Seta cima={ve} />} aria-expanded={ve} aria-label={c && !c.deleted ? `${texto}: ${c.author}` : texto} onClick={() => troca(fio.id)}>
          {texto}
        </Button>
      ) : null;
    if (!c || c.deleted) {
      return (
        <View key={c?.id ?? fio?.id} style={estilos.comentarioTexto}>
          <Texto medidas={C.texto} cor="muted">
            {t('aui.post.deleted')}
          </Texto>
          {ver ? <View style={estilos.faz}>{ver}</View> : null}
        </View>
      );
    }
    const responde = alvo?.id === c.id;
    const para = c.replyTo == null ? undefined : por.get(c.replyTo);
    return (
      apaga.linha(c.id) ?? (
        <View key={c.id} style={estilos.comentario}>
          <Destaque sim={responde} />
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Avatar name={c.author} src={c.picture} size={C.foto} />
          </View>
          <View style={[estilos.comentarioTexto, estilos.cresce]}>
            <View style={estilos.quemComentou}>
              <Texto medidas={{ ...C.texto, fontWeight: C.nome }}>{c.author}</Texto>
              {c.detail ? (
                <Texto medidas={C.detalhe} cor="muted">
                  {c.detail}
                </Texto>
              ) : null}
            </View>
            {para ? (
              <Texto medidas={C.detalhe} cor="muted">
                {t('aui.post.inReplyTo', { name: para.author })}
              </Texto>
            ) : null}
            <Texto medidas={C.texto}>{c.text}</Texto>
            {onComment || ver ? (
              <View style={estilos.faz}>
                {onComment ? (
                  <Button size="sm" variant="secondary" aria-label={t('aui.post.replyTo', { name: c.author })} aria-pressed={responde} onClick={() => setA(responde ? null : c.id)}>
                    {t('aui.post.reply')}
                  </Button>
                ) : null}
                {ver}
              </View>
            ) : null}
          </View>
          {c.mine && onDelete ? <IconButton icon="trash" size="sm" label={t('aui.post.delete')} onClick={() => apaga.apaga(c.id, t('aui.post.deleted'), () => onDelete(c.id))} /> : null}
        </View>
      )
    );
  };
  return (
    <View style={estilos.comentarios}>
      <Animated.View style={[estilos.risco, risco]} />
      {fios.length ? (
        <View accessibilityRole="list" style={estilos.lista}>
          {fios.map((f) => (
            <Fragment key={f.id}>
              {linha(f.dono, f)}
              {f.respostas.length > 0 ? (
                <View style={estilos.fio}>
                  <Abre aberto={abertos.includes(f.id)} folga={P.conversa.folga} embaixo={P.conversa.vao} style={estilos.respostas}>
                    {f.respostas.map((r) => linha(r))}
                  </Abre>
                </View>
              ) : null}
            </Fragment>
          ))}
        </View>
      ) : (
        <Texto medidas={C.texto} cor="muted">
          {t('aui.post.noComments')}
        </Texto>
      )}
      {onComment ? (
        <Escreve
          titulo={titulo}
          alvo={alvo}
          limite={limite}
          aberta={aberta}
          onCancela={() => setA(null)}
          onEnvia={async (texto) => {
            await onComment(texto, alvo?.id);
            // A resposta enviada aparece: a conversa dela se abre.
            const k = alvo && fios.find((f) => f.id === alvo.id || f.respostas.some((r) => r.id === alvo.id))?.id;
            if (k != null) setAbertos((l) => (l.includes(k) ? l : [...l, k]));
            setA(null);
          }}
        />
      ) : null}
    </View>
  );
}
/** O comentário que está sendo respondido afunda. */
function Destaque({ sim }: { sim: boolean }) {
  const { quieto } = useTema();
  const liga = useAnda(sim ? 1 : 0, A.padrao, quieto);
  return (
    <View pointerEvents="none" style={estilos.destaque}>
      <Relevo outra="insetSm" quanto={liga} raio={C.raio} style={StyleSheet.absoluteFill} />
    </View>
  );
}

type PropsDoCampo = { titulo: string; alvo: PostCardComment | null; limite: number; aberta: boolean; onEnvia: (texto: string) => Promise<void>; onCancela: () => void };
function Escreve({ titulo, alvo, limite, aberta, onEnvia, onCancela }: PropsDoCampo) {
  const { cor, tema } = useTema();
  const { t, formatNumber } = useTextos();
  const { aoUsar } = useFuncoes();
  const aoAlcance = useAoAlcance();
  const { setFoco, focado } = useFoco();
  const [x, setX] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const campo = useRef<TextInputInstance>(null);
  const E = P.escreve;
  const pode = x.trim().length > 0 && !ocupado;
  const resta = limite - [...x].length;
  const quem = alvo?.id;
  useEffect(() => {
    if (quem !== undefined) campo.current?.focus();
  }, [quem]);
  useEffect(() => {
    if (!aberta) campo.current?.blur();
  }, [aberta]);
  // Se não for, o texto continua no campo.
  const envia = useCallback(async () => {
    if (!pode) return;
    setFalhou(false);
    setOcupado(true);
    try {
      await onEnvia(x.trim());
      setX('');
    } catch {
      setFalhou(true);
    } finally {
      setOcupado(false);
    }
  }, [onEnvia, pode, x]);
  return (
    <View>
      {alvo ? (
        <Surge key={alvo.id} mexe movimento={A.surge} de={A.surge.de} style={estilos.para}>
          <Icon name="reply" size={18} color="accent" />
          <Texto medidas={E.para} cor="muted" numberOfLines={1} style={estilos.cresce}>
            {frase(t('aui.post.replyingTo'), { name: <Texto medidas={{ ...E.para, fontWeight: E.para.nome }}>{alvo.author}</Texto> })}
          </Texto>
          <IconButton icon="x" size="sm" label={t('aui.post.cancelReply')} onClick={onCancela} />
        </Surge>
      ) : null}
      <Gaveta error={falhou ? t('aui.post.failed') : null} medidas={{ ...gavetaDaPeca, raio: E.erro.raio }}>
        {(invalido) => (
          <View style={[estilos.campo, falhou && estilos.tampa]}>
            <CamadaDoEstado aparece={invalido}>
              <Relevo sombra="lid" raio={E.erro.raio} style={StyleSheet.absoluteFill} />
            </CamadaDoEstado>
            <View style={estilos.caixa}>
              <FundoDoCampo invalido={invalido} focado={focado} raio={E.raio} />
              <TextInput
                ref={campo}
                multiline
                cursorColor={cor.primary}
                selectionColor={cor.primary}
                keyboardAppearance={tema}
                returnKeyType="send"
                submitBehavior="submit"
                accessibilityLabel={alvo ? t('aui.post.replyTo', { name: alvo.author }) : t('aui.post.commentOn', { title: titulo })}
                value={x}
                // Ao enviar, o teclado se fecha: ele cobriria o comentário novo, que empurra o campo, ou o aviso de erro.
                editable={aoAlcance && !ocupado}
                placeholder={t(alvo ? 'aui.post.writeReply' : 'aui.post.write')}
                placeholderTextColor={cor.placeholder}
                onChangeText={(novo) => {
                  aoUsar?.();
                  setFalhou(false);
                  setX([...novo].slice(0, limite).join(''));
                }}
                onSubmitEditing={() => void envia()}
                onFocus={() => setFoco(true)}
                onBlur={() => setFoco(false)}
                style={[estilos.escrita, { color: cor.ink }]}
              />
              {resta <= E.resta ? (
                <Texto medidas={E.conta} cor="muted" style={estilos.resta}>
                  {formatNumber(resta)}
                </Texto>
              ) : null}
            </View>
            <Redondo rotulo={t(alvo ? 'aui.post.sendReply' : 'aui.post.send')} tamanho={E.altura} funda="insetSm" disabled={!pode} estado={{ busy: ocupado }} onClick={() => void envia()}>
              <Icon name="arrow-right" size={18} color={pode ? 'primary' : 'muted'} />
            </Redondo>
          </View>
        )}
      </Gaveta>
    </View>
  );
}

const Q = P.quando;
const K = P.conversa;
const estilos = StyleSheet.create({
  aviso: { gap: P.vao, padding: P.dentro },
  autor: { flexDirection: 'row', alignItems: 'center', gap: P.autor.vao },
  semFoto: { marginStart: -P.autor.recua },
  marca: { width: A.linhao.marca, height: A.linhao.marca, alignItems: 'center', justifyContent: 'center' },
  quem: { flex: 1, minWidth: 0, gap: A.linhao.vaoDoTexto },
  quando: { flexDirection: 'row', alignItems: 'center', gap: Q.vao, paddingTop: Q.cima, paddingEnd: Q.fim, paddingBottom: Q.baixo, paddingStart: Q.inicio },
  quandoTexto: { flexShrink: 1, gap: Q.entre },
  arquivos: { gap: P.arquivos },
  reage: { flexDirection: 'row', flexWrap: 'wrap', gap: P.reage.vao, marginTop: P.reage.cima },
  pilula: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: P.reage.dentro, minWidth: P.reage.altura, minHeight: P.reage.altura },
  algarismos: { fontVariant: ['tabular-nums'] },
  leva: { marginStart: 'auto' },
  fotos: { flexDirection: 'row', flexWrap: 'wrap', gap: P.fotos.vao },
  foto: { ...StyleSheet.absoluteFill, borderRadius: P.fotos.raio, overflow: 'hidden' },
  cheia: { width: '100%', height: '100%' },
  mais: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  visorAlto: { flexDirection: 'row', alignItems: 'flex-start', gap: V.vao },
  visorFoto: { alignItems: 'center' },
  visorPe: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pontos: { flexDirection: 'row', gap: V.entre },
  ponto: { height: V.ponto, borderRadius: V.ponto / 2 },
  // Fechada, a conversa não deixa o espaço dela.
  conversa: { marginTop: -P.vao },
  conversaDentro: { paddingBottom: K.folga },
  comentarios: { marginTop: K.longe, paddingTop: K.cima, paddingBottom: K.baixo, gap: K.vao },
  risco: { position: 'absolute', top: 0, left: 0, right: 0, height: tokens.medida.borderWidth },
  lista: { gap: K.vao },
  comentario: { flexDirection: 'row', alignItems: 'flex-start', gap: C.vao },
  destaque: { position: 'absolute', top: -C.alvo.cima, right: -C.alvo.lados, bottom: -C.alvo.cima, left: -C.alvo.lados },
  comentarioTexto: { gap: C.entre },
  cresce: { flex: 1, minWidth: 0 },
  quemComentou: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 2 * C.entre },
  faz: { flexDirection: 'row', flexWrap: 'wrap', gap: K.entreBotoes, marginTop: K.entreVer },
  fio: { marginTop: -K.vao },
  respostas: { gap: K.vao, paddingVertical: K.vao, marginStart: K.recua },
  para: { flexDirection: 'row', alignItems: 'center', gap: P.escreve.para.vao, paddingBottom: P.escreve.para.baixo, paddingStart: P.escreve.para.inicio },
  campo: { flexDirection: 'row', alignItems: 'flex-end', gap: P.escreve.vao },
  tampa: { padding: P.escreve.erro.dentro },
  caixa: { flex: 1, minWidth: 0, minHeight: P.escreve.altura, flexDirection: 'row', alignItems: 'flex-end', gap: P.escreve.para.vao, paddingHorizontal: P.escreve.lados },
  escrita: { flex: 1, minHeight: P.escreve.altura, maxHeight: P.escreve.maximo, paddingVertical: P.escreve.cima, paddingHorizontal: 0, fontFamily: 'Inter', fontSize: P.escreve.fontSize, textAlignVertical: 'top' },
  resta: { paddingBottom: P.escreve.conta.baixo, fontVariant: ['tabular-nums'] },
});
