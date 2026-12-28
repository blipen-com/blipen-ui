// Dropzone, FileItem e FileUpload: a área que recebe arquivos, a linha de cada um e as duas juntas. Peças da Blipen UI, escritas aqui.
// A área sente o arquivo antes de ele chegar: acorda quando ele se aproxima, cresce quando ele está em cima e o engole quando ele cai.
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { Dialog } from "@ui/dialog-clean";
import { IconButton } from "@ui/icon-button-clean";
import { ICONS } from "./icons.jsx";
import { formatNumber, getLocale, isRtl, t, useLocale } from "./i18n.jsx";
import { quieto } from "./movimento.js";
import { traco } from "./traco.js";

const junta = (...c) => c.filter(Boolean).join(" ");
const Icone = ({ nome, size = 16, grosso = 1.9 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={grosso} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[nome]()}</svg>
);

/* ---------- Texto ---------- */
const UNIDADES = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"];
const grau = (n) => Math.min(4, Math.floor(Math.log10(Math.max(1, n)) / 3 + 1e-9));
const casas = (n, g) => (g > 1 && n / 1000 ** g < 100 ? 1 : 0);
/** 3100000 vira "3,1 MB", como o Finder e as lojas contam: de mil em mil. */
export const tamanho = (n) => { const g = grau(n); return formatNumber(n / 1000 ** g, { style: "unit", unit: UNIDADES[g], unitDisplay: g ? "short" : "long", maximumFractionDigits: casas(n, g) }); };
// a parte já enviada, na mesma unidade do total e sempre com as mesmas casas, para o texto não dançar
const parteDe = (n, total) => { const g = grau(total), c = casas(total, g); return formatNumber(n / 1000 ** g, { minimumFractionDigits: c, maximumFractionDigits: c }); };
// "4 s" no Chrome e "4s" no Safari: o espaço é posto aqui, para o servidor e todos os navegadores escreverem igual
const tempo = (n, unit) => { try { return new Intl.NumberFormat(getLocale(), { style: "unit", unit, unitDisplay: "narrow" }).formatToParts(n).filter((p) => p.type !== "literal").map((p) => p.value).join("\u00a0"); } catch { return `${n}`; } };
const faltam = (s) => { const minutos = s >= 60, n = minutos ? Math.round(s / 60) : s; return t("aui.file.left", { count: n, time: tempo(n, minutos ? "minute" : "second") }); };
/** "moodboard.png" → ["moodboard", ".png"]. Um nome comprido encolhe no meio e o tipo continua à vista. */
export const separa = (nome) => { const i = nome.lastIndexOf("."); return i > 0 && nome.length - i <= 6 ? [nome.slice(0, i), nome.slice(i)] : [nome, ""]; };

const lista = (accept) => (accept ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
/** O arquivo entra pelo `accept`? Pela terminação (.pdf), pelo tipo (application/pdf) ou pela família (image/*). Sem o tipo, que nem todo navegador informa (HEIC), a família sai do nome. */
export function aceita({ name, type = "" }, accept) {
  const l = lista(accept), n = name.toLowerCase(), k = type.toLowerCase();
  return !l.length || l.some((x) => (x === "*/*" ? true : x.startsWith(".") ? n.endsWith(x) : x.endsWith("/*") ? (k ? k.startsWith(x.slice(0, -1)) : familia(name) + "/*" === x) : k === x));
}
const FAMILIAS = { "image/*": "aui.file.images", "video/*": "aui.file.videos", "audio/*": "aui.file.audio" };
function tipos(accept) {
  const nomes = [...new Set(lista(accept).filter((x) => x !== "*/*").map((x) => (FAMILIAS[x] ? t(FAMILIAS[x]) : x.replace(/^\.|^.*\//, "").toUpperCase())))];
  try { return new Intl.ListFormat(getLocale(), { type: "disjunction" }).format(nomes); } catch { return nomes.join(", "); }
}
function recusa(fora, accept, maxSize) {
  if (fora.length > 1) return t("aui.file.rejected", { count: fora.length });
  const [{ file, reason }] = fora;
  return reason === "type" ? t("aui.file.badType", { name: file.name, types: tipos(accept) }) : reason === "size" ? t("aui.file.tooBig", { name: file.name, size: tamanho(maxSize) }) : t("aui.file.onlyOne");
}

/* ---------- Marca ---------- */
// Os desenhos de cada família, no traço do conjunto. Ficam aqui, e não em icons.jsx, para não pesar em quem só usa um botão.
const FOLHA = <><path d="M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"/><path d="M13.500 3v3.500a2 2 0 0 0 2 2H19"/></>;
const DESENHOS = {
  image: <><rect x="3" y="4.500" width="18" height="15" rx="2.500"/><circle cx="8.300" cy="9.500" r="1.500"/><path d="m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"/></>,
  video: <><rect x="3" y="4.500" width="18" height="15" rx="2.500"/><path d="M10 9v6l5-3z"/></>,
  audio: <><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="17" cy="15.500" r="2.500"/><path d="M9 17.500V6l10.500-2.200v11.700"/></>,
  pdf: <>{FOLHA}<path d="M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"/></>,
  text: <>{FOLHA}<path d="M9 12.500h6M9 16.500h4"/></>,
  sheet: <><rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M3 9.300h18M3 14.700h18M9.500 9.300V20"/></>,
  slides: <><path d="M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"/></>,
  zip: <>{FOLHA}<path d="M9.500 5.800v.400M9.500 9.300v.400"/><rect x="7.800" y="12.700" width="3.400" height="5" rx="1.200"/></>,
  code: <>{FOLHA}<path d="m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"/></>,
  key: ICONS.key(),
  file: FOLHA,
};
const TERMINACOES = Object.fromEntries(Object.entries({
  image: "png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng", video: "mp4 mov m4v avi mkv webm mpg mpeg wmv", audio: "mp3 wav m4a aac ogg oga flac aiff opus wma",
  pdf: "pdf", text: "txt md rtf doc docx odt pages epub", sheet: "xls xlsx xlsm ods csv tsv numbers", slides: "ppt pptx odp key", zip: "zip rar 7z tar gz tgz bz2 xz",
  code: "js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh", key: "pem crt cer der p12 pfx p8 pub ppk",
}).flatMap(([k, l]) => l.split(" ").map((x) => [x, k])));
/** A família do arquivo, pela terminação do nome; sem uma conhecida, pelo tipo que o aparelho informa. */
export const familia = (nome, type = "") => {
  const fim = nome.slice(nome.lastIndexOf(".") + 1).toLowerCase(), k = type.split("/")[0];
  return (nome.includes(".") && Object.hasOwn(TERMINACOES, fim) && TERMINACOES[fim]) || (["image", "video", "audio", "text"].includes(k) ? k : "file");
};

// A miniatura é desenhada aqui mesmo, pequena: o arquivo não sai do aparelho, a foto inteira não fica na memória e a política de
// segurança não precisa liberar `blob:`. Uma por vez, para soltar cem fotos não travar a página.
const LADO = 144, VISTAS = new WeakMap();
let fila = Promise.resolve();
const peloEndereco = (file) => new Promise((ok, nao) => { const l = new FileReader(); l.onerror = nao; l.onload = () => { const i = new Image(); i.onload = () => ok(i); i.onerror = nao; i.src = l.result; }; l.readAsDataURL(file); });
// SVG só abre pelo segundo caminho
const abreImagem = (file) => createImageBitmap(file).catch(() => peloEndereco(file));
async function encolhe(file, v) {
  const img = await abreImagem(file), { width: w, height: h } = img, k = LADO / Math.min(w, h);
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.width = Math.min(w * k, LADO * 1.5); c.height = Math.min(h * k, LADO * 1.5); v.w = w; v.h = h;
  x.imageSmoothingQuality = "high"; x.drawImage(img, (c.width - w * k) / 2, (c.height - h * k) / 2, w * k, h * k); img.close?.();
  return c;
}
/** A miniatura de um arquivo de imagem: `pronta` quando já existe. O que o navegador não abre (HEIC fora do Safari) fica sem. */
function miniatura(file) {
  let v = VISTAS.get(file);
  if (!v) { VISTAS.set(file, (v = { pronta: null })); v.espera = fila = fila.then(() => encolhe(file, v)).then((c) => { v.pronta = c; }, () => {}); }
  return v;
}
/** A imagem do arquivo ou, enquanto ela não vem e em tudo o que não é imagem, o ícone da família. */
export function Marca({ nome, file, src, size = 26, aoVer }) {
  const kind = familia(nome, file?.type), foto = !src && kind === "image" && typeof Blob !== "undefined" && file instanceof Blob ? file : null;
  const tela = useRef(null), img = useRef(null), [vista, setVista] = useState(null), [ruim, setRuim] = useState(null);
  useLayoutEffect(() => {
    if (!foto) return;
    let vale = true;
    const m = miniatura(foto), mostra = (entra) => {
      const c = tela.current;
      if (!vale || !c || !m.pronta) return;
      c.width = m.pronta.width; c.height = m.pronta.height; c.getContext("2d").drawImage(m.pronta, 0, 0); setVista(foto); aoVer?.(foto);
      if (entra && !quieto()) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" });
    };
    if (m.pronta) mostra(false); else m.espera.then(() => mostra(true));
    return () => { vale = false; };
  }, [foto]);
  // a imagem do servidor pode ter falhado antes de a peça acordar
  useEffect(() => { const i = img.current; if (i?.complete && !i.naturalWidth && i.getAttribute("src")) i.decode?.().catch(() => setRuim(src)); }, [src]);
  if (src && ruim !== src) return <img ref={img} src={src} alt="" onError={() => setRuim(src)} />;
  return (
    <>
      {!(foto && vista === foto) && <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" focusable="false" data-familia={kind}>{DESENHOS[kind]}</svg>}
      {foto && <canvas ref={tela} hidden={vista !== foto} />}
    </>
  );
}

/* ---------- Dropzone ---------- */
const PERTO = 140, PUXA = 6, INCLINA = 16;
const temArquivo = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
const entre = (n, a, b) => Math.max(a, Math.min(b, n));

/** Onde está o arquivo que a pessoa arrasta: longe (null), "perto" ou "sobre". O botão redondo pende para o lado dele. */
function useAproxima(raiz, desligada) {
  const [onde, setOnde] = useState(null), rastro = useRef({ x: 0, vx: 0 });
  useEffect(() => {
    let vigia;
    const longe = () => { clearTimeout(vigia); setOnde(null); };
    const anda = (e) => {
      if (!temArquivo(e)) return;
      // Errar a área por pouco faria o navegador abrir o arquivo no lugar da página. Quem mais recebe arquivos continua recebendo.
      if (!e.defaultPrevented && !e.target.closest?.("input, textarea, [contenteditable]")) { e.preventDefault(); e.dataTransfer.dropEffect = "none"; }
      const el = raiz.current;
      if (!el || desligada) return;
      const r = el.getBoundingClientRect(), { clientX: x, clientY: y } = e, passado = rastro.current;
      rastro.current = { x, vx: passado.vx * 0.7 + (x - passado.x) * 0.3 };
      const dentro = el.contains(e.target), dist = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
      const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, forca = Math.min(1, d / 60) * PUXA;
      el.style.setProperty("--puxa-x", ((dx / d) * forca).toFixed(1) + "px");
      el.style.setProperty("--puxa-y", ((dy / d) * forca).toFixed(1) + "px");
      setOnde(dentro ? "sobre" : dist < PERTO ? "perto" : null);
      // soltar fora da janela ou desistir com Esc nem sempre avisa: sem notícia do arquivo, ele foi embora
      clearTimeout(vigia); vigia = setTimeout(longe, 700);
    };
    const saiu = (e) => { if (!e.relatedTarget) longe(); };
    addEventListener("dragover", anda); addEventListener("dragleave", saiu); addEventListener("drop", longe); addEventListener("dragend", longe);
    return () => { longe(); removeEventListener("dragover", anda); removeEventListener("dragleave", saiu); removeEventListener("drop", longe); removeEventListener("dragend", longe); };
  }, [desligada]);
  return [desligada ? null : onde, rastro];
}

/** O arquivo que caiu: sai de onde a pessoa o soltou, inclinado como vinha, se endireita e some no botão redondo. */
function Voo({ file, x, y, giro, ordem, aoChegar }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current, disco = el.parentElement.querySelector(".ob-solta__disco"), r = el.parentElement.getBoundingClientRect(), d = disco.getBoundingClientRect();
    const px = (a, b) => `translate(${a}px, ${b}px)`, fx = d.left - r.left + d.width / 2, fy = d.top - r.top + d.height / 2;
    const a = el.animate([
      { transform: `${px(x, y)} rotate(${giro}deg) scale(0.9)`, opacity: 0 },
      { transform: `${px(x, y - 8)} rotate(${giro}deg) scale(1)`, opacity: 1, offset: 0.22, easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
      { transform: `${px(fx, fy)} rotate(${-giro / 3}deg) scale(0.42)`, opacity: 1, offset: 0.86 },
      { transform: `${px(fx, fy)} rotate(0deg) scale(0.2)`, opacity: 0 },
    ], { duration: 520, delay: ordem * 70, fill: "both" });
    const vigia = setTimeout(aoChegar, 1200); // aba escondida não anima
    a.onfinish = aoChegar;
    return () => { clearTimeout(vigia); a.onfinish = null; a.cancel(); };
  }, []);
  return <span ref={ref} className="ob-solta__voo" aria-hidden="true"><Marca nome={file.name} file={file} size={30} /></span>;
}

const FECHA = 320;
/** Onde se soltam arquivos. É também um botão: tocar abre a escolha do aparelho. Só entrega os arquivos; o envio é de quem usa. */
export function Dropzone({
  onFiles, onReject, accept, maxSize, multiple = true, disabled = false, label, activeLabel, hint, error, name, className, style, "aria-label": nome,
}) {
  useLocale();
  const id = useId(), raiz = useRef(null), campo = useRef(null), [onde, rastro] = useAproxima(raiz, disabled);
  const [voos, setVoos] = useState([]), [engole, setEngole] = useState(false), [recusado, setRecusado] = useState(null), serie = useRef(0);
  const aviso = error || (recusado && recusa(recusado, accept, maxSize)) || null;
  // a gaveta fecha com a mensagem ainda dentro
  const [ultimo, setUltimo] = useState(aviso);
  if (aviso && aviso !== ultimo) setUltimo(aviso);
  useEffect(() => { if (aviso || !ultimo) return; const id = setTimeout(() => setUltimo(null), FECHA); return () => clearTimeout(id); }, [aviso, ultimo]);
  useEffect(() => { if (!engole) return; const id = setTimeout(() => setEngole(false), 220); return () => clearTimeout(id); }, [engole]);

  const recebe = (arquivos, ponto) => {
    if (!arquivos.length || disabled) return;
    const entram = [], fora = [];
    for (const file of arquivos) {
      const reason = !aceita(file, accept) ? "type" : maxSize != null && file.size > maxSize ? "size" : !multiple && entram.length ? "count" : null;
      if (reason) fora.push({ file, reason }); else entram.push(file);
    }
    setRecusado(fora.length ? fora : null);
    if (fora.length) onReject?.(fora);
    if (!entram.length) return;
    if (ponto && !quieto()) {
      const r = raiz.current.getBoundingClientRect(), giro = entre(rastro.current.vx * 1.2, -INCLINA, INCLINA) || INCLINA / 2;
      setVoos((v) => [...v, ...entram.slice(0, 3).map((f, i) => ({ key: ++serie.current, file: f, ordem: i, giro: giro + i * 9, x: ponto.x - r.left + i * 14, y: ponto.y - r.top - i * 6 }))]);
    } else setEngole(true);
    onFiles?.(entram);
  };
  const chega = (key) => { setVoos((v) => v.filter((x) => x.key !== key)); setEngole(true); };

  const regra = [accept && tipos(accept), maxSize != null && t("aui.file.upTo", { size: tamanho(maxSize) })].filter(Boolean).join(" · "), dica = hint ?? regra.charAt(0).toUpperCase() + regra.slice(1);
  return (
    <div
      ref={raiz} className={junta("ob-solta", className)} style={style} data-onde={onde ?? undefined} data-engole={engole || undefined} data-invalid={aviso ? true : undefined} data-disabled={disabled || undefined}
      onDragOver={(e) => { if (temArquivo(e)) { e.preventDefault(); e.dataTransfer.dropEffect = disabled ? "none" : "copy"; } }}
      onDrop={(e) => { if (temArquivo(e)) { e.preventDefault(); recebe([...e.dataTransfer.files], { x: e.clientX, y: e.clientY }); } }}
    >
      <button type="button" className="ob-solta__area" disabled={disabled} aria-label={nome} aria-describedby={junta(dica && id + "-dica", aviso && id + "-aviso") || undefined} onClick={() => campo.current.click()}>
        <span className="ob-solta__disco"><Icone nome="share" size={22} /></span>
        <span className="ob-solta__nome">
          <span data-vez="parado">{label ?? <><span className="ob-solta__mouse">{t("aui.file.drop")}<span className="ob-oculto"> {t("aui.file.orPick")}</span></span><span className="ob-solta__toque">{t("aui.file.pick")}</span></>}</span>
          <span data-vez="sobre" aria-hidden="true">{activeLabel ?? t("aui.file.release")}</span>
        </span>
        {dica && <span id={id + "-dica"} className="ob-solta__dica">{dica}</span>}
      </button>
      <input ref={campo} type="file" hidden tabIndex={-1} aria-hidden="true" name={name} accept={accept} multiple={multiple} disabled={disabled} onChange={(e) => { recebe([...e.target.files]); if (!name) e.target.value = ""; }} />
      <div className="ob-solta__gaveta" role="alert"><div>{(aviso ?? ultimo) && <p id={id + "-aviso"}>{aviso ?? ultimo}</p>}</div></div>
      {voos.map((v) => <Voo {...v} key={v.key} aoChegar={() => chega(v.key)} />)}
    </div>
  );
}

/* ---------- Ver o arquivo ---------- */
const LETRAS = 200000, MAIOR = 2400;
const LEGIVEL = /\.(txt|md|csv|tsv|log)$/i;
/** Como o arquivo se abre: "imagem" e "texto" na janela, "aba" no visor do navegador, ou nada. Chave e certificado não se mostram. */
export function comoAbre(nome, file, src) {
  const k = familia(nome, file?.type), local = typeof Blob !== "undefined" && file instanceof Blob;
  if (src ? k === "image" || (k === "file" && !local) : k === "image" && local) return "imagem";
  if (!local || k === "key") return null;
  if (k === "code" || LEGIVEL.test(nome) || (k === "text" && file.type === "text/plain")) return "texto";
  return ["pdf", "video", "audio"].includes(k) ? "aba" : null;
}
// O tipo é posto aqui, e nunca lido do arquivo: um .pdf que se diz página da web não roda como uma.
const TIPOS = { pdf: "application/pdf", mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", webm: "video/webm", mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", ogg: "audio/ogg", flac: "audio/flac", aac: "audio/aac" };
function naAba(nome, file) {
  const k = familia(nome, file.type), dito = /^(video|audio)\/[\w.+-]+$/.test(file.type) ? file.type : null;
  const url = URL.createObjectURL(new Blob([file], { type: k === "pdf" ? TIPOS.pdf : TIPOS[nome.split(".").pop().toLowerCase()] ?? dito ?? "application/octet-stream" }));
  open(url, "_blank", "noopener"); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
/** A imagem inteira, desenhada como a miniatura. O espaço dela já nasce do tamanho certo, para a janela não pular. */
function Imagem({ file, nome }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const c = ref.current, m = miniatura(file), svg = /svg/.test(file.type) || /\.svg$/i.test(nome), k = Math.min(svg ? 9 : 1, (svg ? 1200 : MAIOR) / Math.max(m.w, m.h));
    let vale = true;
    c.width = Math.max(1, m.w * k); c.height = Math.max(1, m.h * k);
    abreImagem(file).then((img) => {
      if (vale) { const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(img, 0, 0, c.width, c.height); if (!quieto()) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" }); }
      img.close?.();
    }, () => {});
    return () => { vale = false; };
  }, [file]);
  return <canvas ref={ref} role="img" aria-label={nome} />;
}
function Texto({ file, nome }) {
  const [texto, setTexto] = useState("");
  useEffect(() => { let vale = true; file.slice(0, LETRAS).text().then((s) => { if (vale) setTexto(file.size > LETRAS ? s + "…" : s); }, () => {}); return () => { vale = false; }; }, [file]);
  return <pre tabIndex={0} role="region" aria-label={nome}>{texto}</pre>;
}

/* ---------- FileItem ---------- */
// Quanto falta, pela velocidade desde o começo do envio. Só aparece depois de um instante de medida.
function useFalta(loaded, size, enviando) {
  const comeco = useRef(null), [falta, setFalta] = useState(null);
  useEffect(() => {
    if (!enviando || !(loaded >= 0) || !size) { comeco.current = null; setFalta(null); return; }
    const agora = performance.now(), c = comeco.current;
    if (!c || loaded < c.loaded) { comeco.current = { agora, loaded }; setFalta(null); return; }
    const passou = (agora - c.agora) / 1000, foi = loaded - c.loaded;
    if (loaded >= size) setFalta(null);
    else if (passou > 0.5 && foi > 0) setFalta(Math.ceil((size - loaded) / (foi / passou)));
  }, [loaded, size, enviando]);
  return falta;
}

const SEGUE = 110; // ms: o ritmo com que a barra alcança o valor

// O envio avisa muitas vezes por segundo, e o traço sai devagar a cada valor novo: ele ficaria para trás do número.
// Aqui a barra segue o valor mais recente, quadro a quadro, sem recomeçar. É o mesmo jeito de `giro.js`.
function Barra({ parte, nome }) {
  const ref = useRef(null), motor = useRef(null), espera = parte == null, alvo = parte ?? 0;
  const [g] = useState(() => ({ pos: alvo, alvo, quadro: 0 }));
  useLayoutEffect(() => {
    const el = ref.current, m = (motor.current = traco([el], () => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }), { direto: true }));
    const ro = new ResizeObserver(() => m.desenha());
    ro.observe(el);
    return () => { cancelAnimationFrame(g.quadro); g.quadro = 0; ro.disconnect(); m.fim(); motor.current = null; };
  }, [g]);
  useLayoutEffect(() => {
    g.alvo = alvo;
    if (espera || quieto()) g.pos = alvo;
    if (espera || g.pos === alvo) {
      cancelAnimationFrame(g.quadro); g.quadro = 0;
      motor.current?.vai(espera ? "nada" : alvo);
      return;
    }
    if (g.quadro) return; // já está andando: só mudou o destino
    let antes;
    const quadro = (agora) => {
      const ms = antes === undefined ? 16 : Math.min(50, agora - antes), falta = g.alvo - g.pos;
      antes = agora;
      g.pos = Math.abs(falta) < 0.002 ? g.alvo : g.pos + falta * (1 - Math.exp(-ms / SEGUE));
      motor.current?.vai(g.pos);
      g.quadro = g.pos === g.alvo ? 0 : requestAnimationFrame(quadro);
    };
    g.quadro = requestAnimationFrame(quadro);
  }, [alvo, espera, g]);
  const cem = espera ? undefined : Math.round(parte * 100);
  return (
    <div className="ob-barra" data-espera={espera || undefined}>
      <div ref={ref} className="ob-barra__trilho" role="progressbar" aria-label={nome} aria-valuemin={0} aria-valuemax={100} aria-valuenow={cem} />
    </div>
  );
}

const estadoDe = ({ status, error, loaded, size }) => status ?? (error ? "error" : loaded == null || (size != null && loaded >= size) ? "done" : "uploading");

/** Um arquivo: a imagem ou o ícone do tipo, o nome, quanto já foi e o botão de tirar. Enviado, o botão vira um certo; sob o ponteiro, volta a ser um x. */
export function FileItem({ name, file, size, loaded, status, error, src, secondsLeft, onOpen, onRemove, onRetry, className, style }) {
  useLocale();
  const estado = estadoDe({ status, error, loaded, size }), enviando = estado === "uploading", [base, tipo] = separa(name);
  const medida = useFalta(loaded, size, enviando), falta = secondsLeft ?? medida;
  const parte = estado === "waiting" ? 0 : estado === "done" ? 1 : size > 0 && loaded != null ? entre(loaded / size, 0, 1) : enviando ? null : 0;
  // imagem que o navegador não abre não ganha o clique: ela só conta depois de a miniatura aparecer
  const [vista, setVista] = useState(null), [ve, setVe] = useState(null), modo = comoAbre(name, file, src);
  const abre = onOpen ? () => onOpen() : modo === "aba" ? () => naAba(name, file) : modo === "texto" || (modo === "imagem" && (src || vista === file)) ? () => setVe(true) : null;
  // o que troca com a peça à vista entra aos poucos
  const [antes, setAntes] = useState(estado), [mudou, setMudou] = useState(false);
  if (antes !== estado) { setAntes(estado); setMudou(true); }
  const total = size != null && tamanho(size);
  const meta = {
    waiting: [total, t("aui.file.waiting")],
    uploading: [total && loaded != null ? t("aui.file.sent", { sent: parteDe(Math.min(loaded, size), size), total }) : total || t("aui.file.uploading"), falta > 0 && faltam(falta)],
    done: [total, <span key="feito" className="ob-arquivo__feito"><Icone nome="check" size={12} grosso={2.6} />{t("aui.file.done")}</span>],
    error: [<span key="erro" className="ob-arquivo__erro">{error || t("aui.file.failed")}</span>],
  }[estado].filter(Boolean);
  const troca = <span className="ob-arquivo__troca"><Icone nome="x" /><Icone nome="check" grosso={2.4} /></span>;
  return (<>
    <div className={junta("ob-arquivo", className)} style={style} role="group" aria-label={name} data-estado={estado}>
      {abre && <button type="button" className="ob-arquivo__abre" aria-label={t("aui.file.open", { name })} aria-haspopup={onOpen || modo === "aba" ? undefined : "dialog"} onClick={abre} />}
      <span className="ob-arquivo__marca" aria-hidden="true"><Marca nome={name} file={file} src={src} aoVer={setVista} /></span>
      <div className="ob-arquivo__texto">
        <p className="ob-arquivo__nome"><span>{base}</span><span>{tipo}</span>{parte != null && estado !== "error" && <span className="ob-arquivo__parte" aria-hidden="true">{formatNumber(parte, { style: "percent", maximumFractionDigits: 0 })}</span>}</p>
        <p className="ob-arquivo__meta" key={estado} data-entra={mudou || undefined}>{meta.flatMap((m, i) => (i ? [" · ", m] : [m]))}</p>
        <div className="ob-arquivo__barra" aria-hidden={enviando ? undefined : true}><Barra parte={parte} nome={name} /></div>
      </div>
      <div className="ob-arquivo__acoes">
        {estado === "error" && onRetry && <IconButton icon={<Icone nome="refresh" />} label={t("aui.file.retry", { name })} onClick={() => onRetry()} />}
        {onRemove ? <IconButton className="ob-arquivo__botao" icon={troca} label={t(enviando || estado === "waiting" ? "aui.file.cancel" : "aui.file.remove", { name })} onClick={() => onRemove()} />
          : <span className="ob-arquivo__botao ob-arquivo__selo" aria-hidden="true">{troca}</span>}
      </div>
    </div>
    {ve != null && <Dialog className="ob-visor" size="lg" open={ve} onOpenChange={setVe} title={name} description={total || undefined}>{modo === "texto" ? <Texto file={file} nome={name} /> : src ? <img src={src} alt={name} /> : modo === "imagem" && <Imagem file={file} nome={name} />}</Dialog>}
  </>);
}

/* ---------- FileUpload ---------- */
const ENTRA = "cubic-bezier(0.22, 1, 0.36, 1)", VAZIO = [];
/** Uma linha da lista: abre espaço ao entrar e o devolve ao sair, sem que as outras pulem. */
function Linha({ sai, pronta, aoSair, children }) {
  const ref = useRef(null);
  const fechada = (el, transform) => ({ marginBottom: -(el.offsetHeight + parseFloat(getComputedStyle(el).marginTop)) + "px", opacity: 0, transform });
  useLayoutEffect(() => {
    if (pronta.current && !quieto()) ref.current.animate([fechada(ref.current, "translateY(-10px) scale(0.97)"), {}], { duration: 420, easing: ENTRA });
  }, []);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!sai) return;
    // quem estava no botão que some continua de onde parou: na linha seguinte, na anterior ou na área
    if (el.contains(document.activeElement)) {
      const vizinha = (passo) => { let x = el[passo]; while (x && x.inert) x = x[passo]; return x?.querySelector(".ob-arquivo__acoes button"); };
      (vizinha("nextElementSibling") ?? vizinha("previousElementSibling") ?? el.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({ preventScroll: true });
    }
    el.inert = true;
    if (quieto()) return aoSair();
    const a = el.animate([{}, { opacity: 0, transform: `translateX(${isRtl() ? -28 : 28}px)`, offset: 0.45 }, fechada(el, `translateX(${isRtl() ? -28 : 28}px)`)], { duration: 380, easing: ENTRA, fill: "forwards" });
    const vigia = setTimeout(aoSair, 900);
    a.onfinish = aoSair;
    return () => { clearTimeout(vigia); a.onfinish = null; a.cancel(); el.inert = false; };
  }, [sai]);
  return <li ref={ref}>{children}</li>;
}
/** A lista à vista: os arquivos de agora e, no lugar em que estavam, os que ainda estão saindo. */
export function vista(antes, files) {
  const nova = files.map((file) => ({ file, sai: false })), onde = (id) => nova.findIndex((x) => x.file.id === id);
  antes.forEach(({ file }, i) => { if (onde(file.id) < 0) nova.splice(i ? onde(antes[i - 1].file.id) + 1 : 0, 0, { file, sai: true }); });
  return nova;
}

/** O envio inteiro: título, área, lista e o botão de concluir. Quem usa guarda a lista e faz o envio. */
export function FileUpload({
  files = VAZIO, onAdd, onReject, onOpen, onRemove, onRetry, title, description, label, hint, accept, maxSize, multiple = true, disabled, error, onDone, done = false, doneLabel, doneMessage, className, style, "aria-label": nome,
}) {
  useLocale();
  const id = useId(), pronta = useRef(false), estados = useRef(null), [dito, setDito] = useState("");
  const [antes, setAntes] = useState(files), [linhas, setLinhas] = useState(() => vista([], files));
  if (antes !== files) { setAntes(files); setLinhas(vista(linhas, files)); }
  useEffect(() => { pronta.current = true; }, []);
  // para quem ouve a tela: o que terminou e o que falhou
  useEffect(() => {
    const novos = new Map(files.map((f) => [f.id, estadoDe(f)])), velhos = estados.current;
    estados.current = novos;
    if (!velhos) return;
    const fala = files.filter((f) => velhos.has(f.id) && velhos.get(f.id) !== novos.get(f.id)).map((f) => ({ done: `${t("aui.file.done")}: ${f.name}`, error: `${f.name}: ${f.error || t("aui.file.failed")}` })[novos.get(f.id)]).filter(Boolean);
    if (fala.length) setDito(fala.join(". "));
  }, [files]);
  const titulo = title === undefined ? t("aui.file.title") : title, ocupado = files.some((f) => ["waiting", "uploading"].includes(estadoDe(f)));
  const apoio = description === undefined ? (files.length ? t("aui.file.count", { count: files.length }) : t("aui.file.help")) : description;
  return (
    <section className={junta("ob-envio", className)} style={style} aria-labelledby={nome || titulo == null ? undefined : id} aria-label={nome}>
      {titulo != null && <h2 id={id} className="ob-envio__titulo">{titulo}</h2>}
      {apoio != null && <p className="ob-envio__apoio" aria-live="polite">{apoio}</p>}
      <Dropzone onFiles={onAdd} onReject={onReject} accept={accept} maxSize={maxSize} multiple={multiple} disabled={disabled} label={label} hint={hint} error={error} />
      <ul className="ob-envio__lista">
        {linhas.map(({ file: { id, ...resto }, sai }) => (
          <Linha key={id} sai={sai} pronta={pronta} aoSair={() => setLinhas((l) => l.filter((x) => !(x.sai && x.file.id === id)))}>
            <FileItem {...resto} onOpen={onOpen && (() => onOpen(id))} onRemove={onRemove && (() => onRemove(id))} onRetry={onRetry && (() => onRetry(id))} />
          </Linha>
        ))}
      </ul>
      <span className="ob-oculto" role="status">{dito}</span>
      {onDone && (
        <Button className="ob-envio__fim" variant="primary" size="lg" disabled={ocupado || disabled} data-feito={done || undefined} aria-disabled={done || undefined} icon={done ? <Icone nome="check" grosso={2.4} /> : undefined} onClick={() => { if (!done) onDone(); }}>
          {done ? doneMessage ?? t("aui.file.allDone") : doneLabel ?? t("aui.file.finish")}
        </Button>
      )}
    </section>
  );
}
