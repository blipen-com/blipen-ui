"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Fragment as Fragment2, useEffect, useId, useRef, useState } from "react";
import { Avatar } from "../itens/avatar.mjs";
import { Badge } from "../itens/badge.mjs";
import { Button } from "../itens/button.mjs";
import { Dialog } from "../itens/dialog.mjs";
import { IconButton } from "../itens/icon-button.mjs";
import { Marca } from "../interno/arquivos.mjs";
import { Abre, Rola, classes, useApaga, useValor } from "../interno/gesto.mjs";
import { formatNumber, t, useLocale } from "../interno/idiomas.mjs";
import { Desenho, Gaveta, frase } from "../interno/miudos.mjs";
const Seta = ({ cima }) => /* @__PURE__ */ jsx("span", { className: "ob-post__seta", "data-cima": cima || void 0, children: /* @__PURE__ */ jsx(Desenho, { nome: "chevron-down", size: 16 }) });
function Fotos({ fotos }) {
  const [i, setI] = useState(0), [ve, setVe] = useState(false), n = fotos.length, uma = fotos[Math.min(i, n - 1)], anda = (d) => setI((x) => (x + d + n) % n);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "ob-fotos", "data-quantas": Math.min(n, 4), role: "group", "aria-label": t("aui.post.photos", { count: n }), children: fotos.slice(0, 4).map((f, k) => /* @__PURE__ */ jsxs("button", { type: "button", "aria-haspopup": "dialog", "aria-label": t("aui.post.photoOpen", { n: k + 1, total: n, name: f.alt }), onClick: () => {
      setI(k);
      setVe(true);
    }, children: [
      /* @__PURE__ */ jsx("img", { src: f.src, alt: "", loading: "lazy", draggable: false }),
      k === 3 && n > 4 && /* @__PURE__ */ jsxs("b", { children: [
        "+",
        formatNumber(n - 4)
      ] })
    ] }, f.src)) }),
    /* @__PURE__ */ jsx(Dialog, { open: ve, onOpenChange: setVe, size: "lg", title: n > 1 ? t("aui.post.photo", { n: i + 1, total: n }) : uma.alt, description: n > 1 ? uma.alt : void 0, children: /* @__PURE__ */ jsxs("div", { className: "ob-fotos__visor", onKeyDown: (e) => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d && n > 1) {
        e.preventDefault();
        anda(d);
      }
    }, children: [
      /* @__PURE__ */ jsx("img", { src: uma.src, alt: uma.alt }, uma.src),
      n > 1 && /* @__PURE__ */ jsxs("div", { className: "ob-fotos__pe", children: [
        /* @__PURE__ */ jsx(IconButton, { icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t("aui.post.photoPrev"), onClick: () => anda(-1) }),
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: fotos.map((f, k) => /* @__PURE__ */ jsx("i", { "data-uso": k === i || void 0 }, f.src)) }),
        /* @__PURE__ */ jsx(IconButton, { className: "ob-fotos__adiante", icon: /* @__PURE__ */ jsx(Desenho, { nome: "back" }), label: t("aui.post.photoNext"), onClick: () => anda(1) })
      ] })
    ] }) })
  ] });
}
function Arquivos({ arquivos, onOpen }) {
  return /* @__PURE__ */ jsx("ul", { className: "ob-post__arquivos", role: "list", children: arquivos.map((f) => {
    const miolo = /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { className: "ob-arquivo__marca", "aria-hidden": "true", children: /* @__PURE__ */ jsx(Marca, { nome: f.name }) }),
      /* @__PURE__ */ jsxs("span", { className: "ob-linhao__texto", children: [
        /* @__PURE__ */ jsx("b", { children: f.name }),
        f.detail && /* @__PURE__ */ jsx("small", { children: f.detail })
      ] }),
      /* @__PURE__ */ jsx(Desenho, { nome: "open" })
    ] }), nome = t("aui.file.open", { name: f.name });
    return /* @__PURE__ */ jsx("li", { children: f.href ? /* @__PURE__ */ jsx("a", { className: "ob-linhao", href: f.href, target: "_blank", rel: "noreferrer", "aria-label": nome, children: miolo }) : /* @__PURE__ */ jsx("button", { type: "button", className: "ob-linhao", "aria-label": nome, onClick: () => onOpen?.(f), children: miolo }) }, f.id ?? f.name);
  }) });
}
function Escreve({ titulo, alvo, limite, onEnvia, onCancela }) {
  const [x, setX] = useState(""), [ocupado, setOcupado] = useState(false), [falhou, setFalhou] = useState(false), campo = useRef(null), pode = x.trim().length > 0 && !ocupado, resta = limite - [...x].length;
  useEffect(() => {
    if (alvo) campo.current.focus();
  }, [alvo?.id]);
  const cancela = () => {
    onCancela();
    campo.current.focus({ preventScroll: true });
  };
  const envia = async () => {
    if (!pode) return;
    setFalhou(false);
    setOcupado(true);
    try {
      await onEnvia(x.trim());
      setX("");
    } catch {
      setFalhou(true);
    } finally {
      setOcupado(false);
      campo.current?.focus({ preventScroll: true });
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "ob-escreve", children: [
    alvo && /* @__PURE__ */ jsxs("div", { className: "ob-escreve__para", children: [
      /* @__PURE__ */ jsx(Desenho, { nome: "reply" }),
      /* @__PURE__ */ jsx("span", { role: "status", children: frase("aui.post.replyingTo", { name: /* @__PURE__ */ jsx("b", { children: alvo.author }) }) }),
      /* @__PURE__ */ jsx(IconButton, { icon: /* @__PURE__ */ jsx(Desenho, { nome: "x", size: 16 }), size: "sm", label: t("aui.post.cancelReply"), onClick: cancela })
    ] }, alvo.id),
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: falhou ? t("aui.post.failed") : "" }),
    /* @__PURE__ */ jsx(Gaveta, { erro: falhou ? t("aui.post.failed") : null, children: /* @__PURE__ */ jsxs("form", { className: "ob-escreve__campo", onSubmit: (e) => {
      e.preventDefault();
      envia();
    }, children: [
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx(
          "textarea",
          {
            ref: campo,
            rows: 1,
            value: x,
            readOnly: ocupado,
            placeholder: t(alvo ? "aui.post.writeReply" : "aui.post.write"),
            "aria-label": alvo ? t("aui.post.replyTo", { name: alvo.author }) : t("aui.post.commentOn", { title: titulo }),
            enterKeyHint: "send",
            onChange: (e) => {
              setFalhou(false);
              setX([...e.target.value].slice(0, limite).join(""));
            },
            onKeyDown: (e) => {
              if (e.key === "Escape" && alvo) {
                e.preventDefault();
                cancela();
              }
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                envia();
              }
            }
          }
        ),
        resta <= 40 && /* @__PURE__ */ jsx("small", { className: "ob-num", role: "status", children: formatNumber(resta) })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "ob-pede__envia", "aria-label": t(alvo ? "aui.post.sendReply" : "aui.post.send"), "aria-disabled": !pode || void 0, children: /* @__PURE__ */ jsx(Desenho, { nome: "arrow-right" }) })
    ] }) })
  ] });
}
export function conversas(comentarios) {
  const por = new Map(comentarios.map((c) => [c.id, c])), raiz = (c) => {
    const vistos = /* @__PURE__ */ new Set();
    while (c.replyTo != null && por.has(c.replyTo) && !vistos.has(c.id)) {
      vistos.add(c.id);
      c = por.get(c.replyTo);
    }
    return c.replyTo != null && !por.has(c.replyTo) ? c.replyTo : c.id;
  };
  const l = /* @__PURE__ */ new Map();
  for (const c of comentarios) {
    const k = raiz(c);
    if (!l.has(k)) l.set(k, { id: k, dono: por.get(k), respostas: [] });
    if (k !== c.id) l.get(k).respostas.push(c);
  }
  return [...l.values()].filter((f) => f.respostas.length || f.dono && !f.dono.deleted);
}
function Comentarios({ titulo, comentarios, limite, onComment, onDelete, apaga }) {
  const [a, setA] = useState(null), [abertos, setAbertos] = useState([]), base = useId(), por = new Map(comentarios.map((c) => [c.id, c])), alvo = por.get(a) && !por.get(a).deleted && !apaga.fora(a) ? por.get(a) : null;
  const fios = conversas(comentarios), troca = (k) => setAbertos((l) => l.includes(k) ? l.filter((x) => x !== k) : [...l, k]);
  const linha = (c, fio) => {
    const n = fio ? fio.respostas.filter((r) => !apaga.fora(r.id)).length : 0, v = fio && abertos.includes(fio.id), morto = !c || c.deleted;
    const texto = n > 0 && (v ? t("aui.post.hideReplies", { count: n }) : t("aui.post.showReplies", { count: n }));
    const ver = n > 0 && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", iconRight: /* @__PURE__ */ jsx(Seta, { cima: v }), "aria-expanded": v, "aria-controls": base + fio.id, "aria-label": morto ? texto : `${texto}: ${c.author}`, onClick: () => troca(fio.id), children: texto });
    if (morto) return /* @__PURE__ */ jsx("li", { className: "ob-comenta__um", "data-morto": "", children: /* @__PURE__ */ jsxs("div", { children: [
      t("aui.post.deleted"),
      ver && /* @__PURE__ */ jsx("div", { className: "ob-comenta__faz", children: ver })
    ] }) }, fio.id);
    const responde = alvo?.id === c.id, para = c.replyTo != null && por.get(c.replyTo);
    return apaga.linha(c.id) ?? /* @__PURE__ */ jsxs("li", { className: "ob-comenta__um", "data-alvo": responde || void 0, children: [
      /* @__PURE__ */ jsx(Avatar, { name: c.author, src: c.picture, size: 32, "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("b", { children: c.author }),
          " ",
          c.detail && /* @__PURE__ */ jsx("small", { children: c.detail })
        ] }),
        para && /* @__PURE__ */ jsx("small", { children: t("aui.post.inReplyTo", { name: para.author }) }),
        /* @__PURE__ */ jsx("p", { children: c.text }),
        (onComment || ver) && /* @__PURE__ */ jsxs("div", { className: "ob-comenta__faz", children: [
          onComment && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", "aria-label": t("aui.post.replyTo", { name: c.author }), "aria-pressed": responde, onClick: () => setA(responde ? null : c.id), children: t("aui.post.reply") }),
          ver
        ] })
      ] }),
      c.mine && onDelete && /* @__PURE__ */ jsx(IconButton, { icon: /* @__PURE__ */ jsx(Desenho, { nome: "trash", size: 16 }), size: "sm", label: t("aui.post.delete"), onClick: () => apaga.apaga(c.id, t("aui.post.deleted"), () => onDelete(c.id)) })
    ] }, c.id);
  };
  return /* @__PURE__ */ jsxs("div", { className: "ob-comenta", children: [
    fios.length ? /* @__PURE__ */ jsx("ul", { role: "list", children: fios.map((f) => /* @__PURE__ */ jsxs(Fragment2, { children: [
      linha(f.dono, f),
      f.respostas.length > 0 && /* @__PURE__ */ jsx("li", { className: "ob-comenta__fio", "data-abre": abertos.includes(f.id) || void 0, children: /* @__PURE__ */ jsx(Abre, { aberto: abertos.includes(f.id), id: base + f.id, children: /* @__PURE__ */ jsx("ul", { role: "list", children: f.respostas.map((r) => linha(r)) }) }) })
    ] }, f.id)) }) : /* @__PURE__ */ jsx("p", { className: "ob-comenta__vazio", children: t("aui.post.noComments") }),
    onComment && /* @__PURE__ */ jsx(Escreve, { titulo, alvo, limite, onCancela: () => setA(null), onEnvia: async (texto) => {
      await onComment(texto, alvo?.id);
      if (alvo) {
        const k = fios.find((f) => f.id === alvo.id || f.respostas.some((r) => r.id === alvo.id))?.id;
        setAbertos((l) => k == null || l.includes(k) ? l : [...l, k]);
      }
      setA(null);
    } })
  ] });
}
export function PostCard({ author, picture, icon = "people", date, pinned = false, title, when, text, photos = [], files = [], onOpenFile, likes = 0, liked, defaultLiked = false, onLike, comments, onComment, onDeleteComment, maxLength = 300, link, defaultOpen = false, titleAs: T = "h3", className, ...rest }) {
  useLocale();
  const [eu, setEu] = useValor(liked, defaultLiked, onLike), [contava] = useState(eu), [ve, setVe] = useState(defaultOpen), [copiou, setCopiou] = useState(null), relogio = useRef(0), id = useId(), apaga = useApaga();
  useEffect(() => () => clearTimeout(relogio.current), []);
  const gostam = likes + (liked === void 0 ? Number(eu) - Number(contava) : 0), vivos = (comments ?? []).filter((c) => !c.deleted && !apaga.fora(c.id)).length;
  const leva = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      ok = false;
    }
    setCopiou(ok);
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => setCopiou(null), 2200);
  };
  const diz = copiou === null ? "" : t(copiou ? "aui.post.linkCopied" : "aui.post.linkFailed");
  return /* @__PURE__ */ jsxs("article", { ...rest, "aria-labelledby": id + "t", className: classes("ob-post", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-post__autor", children: [
      picture ? /* @__PURE__ */ jsx(Avatar, { name: author, src: picture, size: 40, "aria-hidden": "true" }) : /* @__PURE__ */ jsx("span", { className: "ob-linhao__marca", children: /* @__PURE__ */ jsx(Desenho, { nome: icon, size: 20 }) }),
      /* @__PURE__ */ jsxs("span", { className: "ob-linhao__texto", children: [
        /* @__PURE__ */ jsx("b", { children: author }),
        date && /* @__PURE__ */ jsx("small", { children: date })
      ] }),
      pinned && /* @__PURE__ */ jsx(Badge, { tone: "info", children: t("aui.post.pinned") })
    ] }),
    /* @__PURE__ */ jsx(T, { id: id + "t", children: title }),
    when && /* @__PURE__ */ jsxs("p", { className: "ob-post__quando", children: [
      /* @__PURE__ */ jsx(Desenho, { nome: "clock", size: 20 }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("b", { children: when.title }),
        when.detail && /* @__PURE__ */ jsx("small", { children: when.detail })
      ] })
    ] }),
    text && /* @__PURE__ */ jsx("div", { className: "ob-post__texto", children: text }),
    photos.length > 0 && /* @__PURE__ */ jsx(Fotos, { fotos: photos }),
    files.length > 0 && /* @__PURE__ */ jsx(Arquivos, { arquivos: files, onOpen: onOpenFile }),
    /* @__PURE__ */ jsxs("div", { className: "ob-post__reage", children: [
      (onLike || liked !== void 0) && /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-post__gosta", "aria-pressed": eu, "aria-label": t("aui.post.like", { count: gostam }), onClick: () => setEu(!eu), children: [
        /* @__PURE__ */ jsx(Desenho, { nome: "heart", size: 20 }),
        /* @__PURE__ */ jsx(Rola, { v: gostam, chave: formatNumber(gostam) })
      ] }),
      comments && /* @__PURE__ */ jsxs("button", { type: "button", "aria-expanded": ve, "aria-controls": id, "aria-label": t("aui.post.comments", { count: vivos }), onClick: () => setVe(!ve), children: [
        /* @__PURE__ */ jsx(Desenho, { nome: "comment", size: 20 }),
        /* @__PURE__ */ jsx(Rola, { v: vivos, chave: formatNumber(vivos) })
      ] }),
      link && /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-post__leva", "aria-label": t("aui.post.copyLink"), "data-feito": copiou || void 0, onClick: leva, children: [
        diz && /* @__PURE__ */ jsx("span", { children: diz }),
        /* @__PURE__ */ jsx(Desenho, { nome: copiou ? "check" : "share", size: 20 })
      ] })
    ] }),
    /* @__PURE__ */ jsx("span", { className: "ob-sr", role: "status", children: diz }),
    comments && /* @__PURE__ */ jsx(Abre, { aberto: ve, id, className: "ob-post__conversa", children: /* @__PURE__ */ jsx(Comentarios, { titulo: title, comentarios: comments, limite: maxLength, onComment, onDelete: onDeleteComment, apaga }) })
  ] });
}
