// PostCard: um aviso com data, fotos, arquivos, curtidas e comentários. Peça da Blipen UI, escrita aqui. Os dados são do
// produto; a peça cuida de responder, de mostrar e ocultar as respostas e de apagar com volta.
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { Avatar } from "@ui/avatar-clean";
import { Badge } from "@ui/badge-clean";
import { Button } from "@ui/button-clean";
import { Dialog } from "@ui/dialog-clean";
import { IconButton } from "@ui/icon-button-clean";
import { Marca } from "./arquivos.jsx";
import { Abre, Rola, classes, useApaga, useValor } from "./gesto.jsx";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { Desenho, Gaveta, frase } from "./miudos.jsx";

const Seta = ({ cima }) => <span className="ob-post__seta" data-cima={cima || undefined}><Desenho nome="chevron-down" size={16} /></span>;

/* ---------- Fotos e arquivos ---------- */
function Fotos({ fotos }) {
  const [i, setI] = useState(0), [ve, setVe] = useState(false), n = fotos.length, uma = fotos[Math.min(i, n - 1)], anda = (d) => setI((x) => (x + d + n) % n);
  return <>
    <div className="ob-fotos" data-quantas={Math.min(n, 4)} role="group" aria-label={t("aui.post.photos", { count: n })}>
      {fotos.slice(0, 4).map((f, k) => <button key={f.src} type="button" aria-haspopup="dialog" aria-label={t("aui.post.photoOpen", { n: k + 1, total: n, name: f.alt })} onClick={() => { setI(k); setVe(true); }}><img src={f.src} alt="" loading="lazy" draggable={false} />{k === 3 && n > 4 && <b>+{formatNumber(n - 4)}</b>}</button>)}
    </div>
    <Dialog open={ve} onOpenChange={setVe} size="lg" title={n > 1 ? t("aui.post.photo", { n: i + 1, total: n }) : uma.alt} description={n > 1 ? uma.alt : undefined}>
      <div className="ob-fotos__visor" onKeyDown={(e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && n > 1) { e.preventDefault(); anda(d); } }}>
        <img key={uma.src} src={uma.src} alt={uma.alt} />
        {n > 1 && <div className="ob-fotos__pe"><IconButton icon={<Desenho nome="back" />} label={t("aui.post.photoPrev")} onClick={() => anda(-1)} /><span aria-hidden="true">{fotos.map((f, k) => <i key={f.src} data-uso={k === i || undefined} />)}</span><IconButton className="ob-fotos__adiante" icon={<Desenho nome="back" />} label={t("aui.post.photoNext")} onClick={() => anda(1)} /></div>}
      </div>
    </Dialog>
  </>;
}
function Arquivos({ arquivos, onOpen }) {
  return (
    <ul className="ob-post__arquivos" role="list">{arquivos.map((f) => {
      const miolo = <><span className="ob-arquivo__marca" aria-hidden="true"><Marca nome={f.name} /></span><span className="ob-linhao__texto"><b>{f.name}</b>{f.detail && <small>{f.detail}</small>}</span><Desenho nome="open" /></>, nome = t("aui.file.open", { name: f.name });
      return <li key={f.id ?? f.name}>{f.href ? <a className="ob-linhao" href={f.href} target="_blank" rel="noreferrer" aria-label={nome}>{miolo}</a> : <button type="button" className="ob-linhao" aria-label={nome} onClick={() => onOpen?.(f)}>{miolo}</button>}</li>;
    })}</ul>
  );
}

/* ---------- Comentários ---------- */
function Escreve({ titulo, alvo, limite, onEnvia, onCancela }) {
  const [x, setX] = useState(""), [ocupado, setOcupado] = useState(false), [falhou, setFalhou] = useState(false), campo = useRef(null), pode = x.trim().length > 0 && !ocupado, resta = limite - [...x].length;
  useEffect(() => { if (alvo) campo.current.focus(); }, [alvo?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const cancela = () => { onCancela(); campo.current.focus({ preventScroll: true }); };
  // se não for, o texto continua no campo
  const envia = async () => {
    if (!pode) return;
    setFalhou(false); setOcupado(true);
    try { await onEnvia(x.trim()); setX(""); } catch { setFalhou(true); } finally { setOcupado(false); campo.current?.focus({ preventScroll: true }); }
  };
  return (
    <div className="ob-escreve">
      {alvo && <div className="ob-escreve__para" key={alvo.id}><Desenho nome="reply" /><span role="status">{frase("aui.post.replyingTo", { name: <b>{alvo.author}</b> })}</span><IconButton icon={<Desenho nome="x" size={16} />} size="sm" label={t("aui.post.cancelReply")} onClick={cancela} /></div>}
      <span className="ob-sr" role="status">{falhou ? t("aui.post.failed") : ""}</span>
      <Gaveta erro={falhou ? t("aui.post.failed") : null}>
        <form className="ob-escreve__campo" onSubmit={(e) => { e.preventDefault(); envia(); }}>
          <label><textarea ref={campo} rows={1} value={x} readOnly={ocupado} placeholder={t(alvo ? "aui.post.writeReply" : "aui.post.write")} aria-label={alvo ? t("aui.post.replyTo", { name: alvo.author }) : t("aui.post.commentOn", { title: titulo })} enterKeyHint="send" onChange={(e) => { setFalhou(false); setX([...e.target.value].slice(0, limite).join("")); }}
            onKeyDown={(e) => { if (e.key === "Escape" && alvo) { e.preventDefault(); cancela(); } if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); envia(); } }} />{resta <= 40 && <small className="ob-num" role="status">{formatNumber(resta)}</small>}</label>
          <button type="submit" className="ob-pede__envia" aria-label={t(alvo ? "aui.post.sendReply" : "aui.post.send")} aria-disabled={!pode || undefined}><Desenho nome="arrow-right" /></button>
        </form>
      </Gaveta>
    </div>
  );
}
/** Os comentários em ordem, cada um com as suas respostas. A resposta a uma resposta fica na mesma conversa. */
export function conversas(comentarios) {
  const por = new Map(comentarios.map((c) => [c.id, c])), raiz = (c) => { const vistos = new Set(); while (c.replyTo != null && por.has(c.replyTo) && !vistos.has(c.id)) { vistos.add(c.id); c = por.get(c.replyTo); } return c.replyTo != null && !por.has(c.replyTo) ? c.replyTo : c.id; };
  const l = new Map();
  for (const c of comentarios) { const k = raiz(c); if (!l.has(k)) l.set(k, { id: k, dono: por.get(k), respostas: [] }); if (k !== c.id) l.get(k).respostas.push(c); }
  return [...l.values()].filter((f) => f.respostas.length || (f.dono && !f.dono.deleted));
}
function Comentarios({ titulo, comentarios, limite, onComment, onDelete, apaga }) {
  const [a, setA] = useState(null), [abertos, setAbertos] = useState([]), base = useId(), por = new Map(comentarios.map((c) => [c.id, c])), alvo = por.get(a) && !por.get(a).deleted && !apaga.fora(a) ? por.get(a) : null;
  const fios = conversas(comentarios), troca = (k) => setAbertos((l) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]));
  const linha = (c, fio) => {
    const n = fio ? fio.respostas.filter((r) => !apaga.fora(r.id)).length : 0, v = fio && abertos.includes(fio.id), morto = !c || c.deleted;
    const texto = n > 0 && (v ? t("aui.post.hideReplies", { count: n }) : t("aui.post.showReplies", { count: n }));
    const ver = n > 0 && <Button size="sm" variant="secondary" iconRight={<Seta cima={v} />} aria-expanded={v} aria-controls={base + fio.id} aria-label={morto ? texto : `${texto}: ${c.author}`} onClick={() => troca(fio.id)}>{texto}</Button>;
    if (morto) return <li key={fio.id} className="ob-comenta__um" data-morto=""><div>{t("aui.post.deleted")}{ver && <div className="ob-comenta__faz">{ver}</div>}</div></li>;
    const responde = alvo?.id === c.id, para = c.replyTo != null && por.get(c.replyTo);
    return apaga.linha(c.id) ?? (
      <li key={c.id} className="ob-comenta__um" data-alvo={responde || undefined}>
        <Avatar name={c.author} src={c.picture} size={32} aria-hidden="true" />
        <div>
          <p><b>{c.author}</b> {c.detail && <small>{c.detail}</small>}</p>{para && <small>{t("aui.post.inReplyTo", { name: para.author })}</small>}<p>{c.text}</p>
          {(onComment || ver) && <div className="ob-comenta__faz">{onComment && <Button size="sm" variant="secondary" aria-label={t("aui.post.replyTo", { name: c.author })} aria-pressed={responde} onClick={() => setA(responde ? null : c.id)}>{t("aui.post.reply")}</Button>}{ver}</div>}
        </div>
        {c.mine && onDelete && <IconButton icon={<Desenho nome="trash" size={16} />} size="sm" label={t("aui.post.delete")} onClick={() => apaga.apaga(c.id, t("aui.post.deleted"), () => onDelete(c.id))} />}
      </li>
    );
  };
  return (
    <div className="ob-comenta">
      {fios.length ? <ul role="list">{fios.map((f) => <Fragment key={f.id}>{linha(f.dono, f)}{f.respostas.length > 0 && <li className="ob-comenta__fio" data-abre={abertos.includes(f.id) || undefined}><Abre aberto={abertos.includes(f.id)} id={base + f.id}><ul role="list">{f.respostas.map((r) => linha(r))}</ul></Abre></li>}</Fragment>)}</ul> : <p className="ob-comenta__vazio">{t("aui.post.noComments")}</p>}
      {onComment && <Escreve titulo={titulo} alvo={alvo} limite={limite} onCancela={() => setA(null)} onEnvia={async (texto) => { await onComment(texto, alvo?.id); if (alvo) { const k = fios.find((f) => f.id === alvo.id || f.respostas.some((r) => r.id === alvo.id))?.id; setAbertos((l) => (k == null || l.includes(k) ? l : [...l, k])); } setA(null); }} />}
    </div>
  );
}

/** Um aviso aberto, com tudo à mostra: quando é, o texto, os anexos e a conversa embaixo. */
export function PostCard({ author, picture, icon = "people", date, pinned = false, title, when, text, photos = [], files = [], onOpenFile, likes = 0, liked, defaultLiked = false, onLike, comments, onComment, onDeleteComment, maxLength = 300, link, defaultOpen = false, titleAs: T = "h3", className, ...rest }) {
  useLocale();
  const [eu, setEu] = useValor(liked, defaultLiked, onLike), [contava] = useState(eu), [ve, setVe] = useState(defaultOpen), [copiou, setCopiou] = useState(null), relogio = useRef(0), id = useId(), apaga = useApaga();
  useEffect(() => () => clearTimeout(relogio.current), []);
  // `likes` já conta a curtida de quem lê quando ela veio do produto; a dada aqui se soma até o produto mandar o número novo
  const gostam = likes + (liked === undefined ? Number(eu) - Number(contava) : 0), vivos = (comments ?? []).filter((c) => !c.deleted && !apaga.fora(c.id)).length;
  const leva = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(link); } catch { ok = false; }
    setCopiou(ok); clearTimeout(relogio.current); relogio.current = setTimeout(() => setCopiou(null), 2200);
  };
  const diz = copiou === null ? "" : t(copiou ? "aui.post.linkCopied" : "aui.post.linkFailed");
  return (
    <article {...rest} aria-labelledby={id + "t"} className={classes("ob-post", className)}>
      <div className="ob-post__autor">{picture ? <Avatar name={author} src={picture} size={40} aria-hidden="true" /> : <span className="ob-linhao__marca"><Desenho nome={icon} size={20} /></span>}<span className="ob-linhao__texto"><b>{author}</b>{date && <small>{date}</small>}</span>{pinned && <Badge tone="info">{t("aui.post.pinned")}</Badge>}</div>
      <T id={id + "t"}>{title}</T>
      {when && <p className="ob-post__quando"><Desenho nome="clock" size={20} /><span><b>{when.title}</b>{when.detail && <small>{when.detail}</small>}</span></p>}
      {text && <div className="ob-post__texto">{text}</div>}
      {photos.length > 0 && <Fotos fotos={photos} />}
      {files.length > 0 && <Arquivos arquivos={files} onOpen={onOpenFile} />}
      <div className="ob-post__reage">
        {(onLike || liked !== undefined) && <button type="button" className="ob-post__gosta" aria-pressed={eu} aria-label={t("aui.post.like", { count: gostam })} onClick={() => setEu(!eu)}><Desenho nome="heart" size={20} /><Rola v={gostam} chave={formatNumber(gostam)} /></button>}
        {comments && <button type="button" aria-expanded={ve} aria-controls={id} aria-label={t("aui.post.comments", { count: vivos })} onClick={() => setVe(!ve)}><Desenho nome="comment" size={20} /><Rola v={vivos} chave={formatNumber(vivos)} /></button>}
        {link && <button type="button" className="ob-post__leva" aria-label={t("aui.post.copyLink")} data-feito={copiou || undefined} onClick={leva}>{diz && <span>{diz}</span>}<Desenho nome={copiou ? "check" : "share"} size={20} /></button>}
      </div>
      <span className="ob-sr" role="status">{diz}</span>
      {comments && <Abre aberto={ve} id={id} className="ob-post__conversa"><Comentarios titulo={title} comentarios={comments} limite={maxLength} onComment={onComment} onDelete={onDeleteComment} apaga={apaga} /></Abre>}
    </article>
  );
}
