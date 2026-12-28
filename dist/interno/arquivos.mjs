"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { createElement } from "react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../itens/button.mjs";
import { Dialog } from "../itens/dialog.mjs";
import { IconButton } from "../itens/icon-button.mjs";
import { ICONS } from "../interno/icones.mjs";
import { formatNumber, getLocale, isRtl, t, useLocale } from "../interno/idiomas.mjs";
import { quieto } from "../interno/movimento.mjs";
import { traco } from "../interno/traco.mjs";
const junta = (...c) => c.filter(Boolean).join(" ");
const Icone = ({ nome, size = 16, grosso = 1.9 }) => /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: grosso, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: ICONS[nome]() });
const UNIDADES = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"];
const grau = (n) => Math.min(4, Math.floor(Math.log10(Math.max(1, n)) / 3 + 1e-9));
const casas = (n, g) => g > 1 && n / 1e3 ** g < 100 ? 1 : 0;
export const tamanho = (n) => {
  const g = grau(n);
  return formatNumber(n / 1e3 ** g, { style: "unit", unit: UNIDADES[g], unitDisplay: g ? "short" : "long", maximumFractionDigits: casas(n, g) });
};
const parteDe = (n, total) => {
  const g = grau(total), c = casas(total, g);
  return formatNumber(n / 1e3 ** g, { minimumFractionDigits: c, maximumFractionDigits: c });
};
const tempo = (n, unit) => {
  try {
    return new Intl.NumberFormat(getLocale(), { style: "unit", unit, unitDisplay: "narrow" }).formatToParts(n).filter((p) => p.type !== "literal").map((p) => p.value).join(" ");
  } catch {
    return `${n}`;
  }
};
const faltam = (s) => {
  const minutos = s >= 60, n = minutos ? Math.round(s / 60) : s;
  return t("aui.file.left", { count: n, time: tempo(n, minutos ? "minute" : "second") });
};
export const separa = (nome) => {
  const i = nome.lastIndexOf(".");
  return i > 0 && nome.length - i <= 6 ? [nome.slice(0, i), nome.slice(i)] : [nome, ""];
};
const lista = (accept) => (accept ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
export function aceita({ name, type = "" }, accept) {
  const l = lista(accept), n = name.toLowerCase(), k = type.toLowerCase();
  return !l.length || l.some((x) => x === "*/*" ? true : x.startsWith(".") ? n.endsWith(x) : x.endsWith("/*") ? k ? k.startsWith(x.slice(0, -1)) : familia(name) + "/*" === x : k === x);
}
const FAMILIAS = { "image/*": "aui.file.images", "video/*": "aui.file.videos", "audio/*": "aui.file.audio" };
function tipos(accept) {
  const nomes = [...new Set(lista(accept).filter((x) => x !== "*/*").map((x) => FAMILIAS[x] ? t(FAMILIAS[x]) : x.replace(/^\.|^.*\//, "").toUpperCase()))];
  try {
    return new Intl.ListFormat(getLocale(), { type: "disjunction" }).format(nomes);
  } catch {
    return nomes.join(", ");
  }
}
function recusa(fora, accept, maxSize) {
  if (fora.length > 1) return t("aui.file.rejected", { count: fora.length });
  const [{ file, reason }] = fora;
  return reason === "type" ? t("aui.file.badType", { name: file.name, types: tipos(accept) }) : reason === "size" ? t("aui.file.tooBig", { name: file.name, size: tamanho(maxSize) }) : t("aui.file.onlyOne");
}
const FOLHA = /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z" }),
  /* @__PURE__ */ jsx("path", { d: "M13.500 3v3.500a2 2 0 0 0 2 2H19" })
] });
const DESENHOS = {
  image: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "4.500", width: "18", height: "15", rx: "2.500" }),
    /* @__PURE__ */ jsx("circle", { cx: "8.300", cy: "9.500", r: "1.500" }),
    /* @__PURE__ */ jsx("path", { d: "m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5" })
  ] }),
  video: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "4.500", width: "18", height: "15", rx: "2.500" }),
    /* @__PURE__ */ jsx("path", { d: "M10 9v6l5-3z" })
  ] }),
  audio: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "6.500", cy: "17.500", r: "2.500" }),
    /* @__PURE__ */ jsx("circle", { cx: "17", cy: "15.500", r: "2.500" }),
    /* @__PURE__ */ jsx("path", { d: "M9 17.500V6l10.500-2.200v11.700" })
  ] }),
  pdf: /* @__PURE__ */ jsxs(Fragment, { children: [
    FOLHA,
    /* @__PURE__ */ jsx("path", { d: "M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200" })
  ] }),
  text: /* @__PURE__ */ jsxs(Fragment, { children: [
    FOLHA,
    /* @__PURE__ */ jsx("path", { d: "M9 12.500h6M9 16.500h4" })
  ] }),
  sheet: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2.500" }),
    /* @__PURE__ */ jsx("path", { d: "M3 9.300h18M3 14.700h18M9.500 9.300V20" })
  ] }),
  slides: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500" }) }),
  zip: /* @__PURE__ */ jsxs(Fragment, { children: [
    FOLHA,
    /* @__PURE__ */ jsx("path", { d: "M9.500 5.800v.400M9.500 9.300v.400" }),
    /* @__PURE__ */ jsx("rect", { x: "7.800", y: "12.700", width: "3.400", height: "5", rx: "1.200" })
  ] }),
  code: /* @__PURE__ */ jsxs(Fragment, { children: [
    FOLHA,
    /* @__PURE__ */ jsx("path", { d: "m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300" })
  ] }),
  key: ICONS.key(),
  file: FOLHA
};
const TERMINACOES = Object.fromEntries(Object.entries({
  image: "png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",
  video: "mp4 mov m4v avi mkv webm mpg mpeg wmv",
  audio: "mp3 wav m4a aac ogg oga flac aiff opus wma",
  pdf: "pdf",
  text: "txt md rtf doc docx odt pages epub",
  sheet: "xls xlsx xlsm ods csv tsv numbers",
  slides: "ppt pptx odp key",
  zip: "zip rar 7z tar gz tgz bz2 xz",
  code: "js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",
  key: "pem crt cer der p12 pfx p8 pub ppk"
}).flatMap(([k, l]) => l.split(" ").map((x) => [x, k])));
export const familia = (nome, type = "") => {
  const fim = nome.slice(nome.lastIndexOf(".") + 1).toLowerCase(), k = type.split("/")[0];
  return nome.includes(".") && Object.hasOwn(TERMINACOES, fim) && TERMINACOES[fim] || (["image", "video", "audio", "text"].includes(k) ? k : "file");
};
const LADO = 144, VISTAS = /* @__PURE__ */ new WeakMap();
let fila = Promise.resolve();
const peloEndereco = (file) => new Promise((ok, nao) => {
  const l = new FileReader();
  l.onerror = nao;
  l.onload = () => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = nao;
    i.src = l.result;
  };
  l.readAsDataURL(file);
});
const abreImagem = (file) => createImageBitmap(file).catch(() => peloEndereco(file));
async function encolhe(file, v) {
  const img = await abreImagem(file), { width: w, height: h } = img, k = LADO / Math.min(w, h);
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.width = Math.min(w * k, LADO * 1.5);
  c.height = Math.min(h * k, LADO * 1.5);
  v.w = w;
  v.h = h;
  x.imageSmoothingQuality = "high";
  x.drawImage(img, (c.width - w * k) / 2, (c.height - h * k) / 2, w * k, h * k);
  img.close?.();
  return c;
}
function miniatura(file) {
  let v = VISTAS.get(file);
  if (!v) {
    VISTAS.set(file, v = { pronta: null });
    v.espera = fila = fila.then(() => encolhe(file, v)).then((c) => {
      v.pronta = c;
    }, () => {
    });
  }
  return v;
}
export function Marca({ nome, file, src, size = 26, aoVer }) {
  const kind = familia(nome, file?.type), foto = !src && kind === "image" && typeof Blob !== "undefined" && file instanceof Blob ? file : null;
  const tela = useRef(null), img = useRef(null), [vista2, setVista] = useState(null), [ruim, setRuim] = useState(null);
  useLayoutEffect(() => {
    if (!foto) return;
    let vale = true;
    const m = miniatura(foto), mostra = (entra) => {
      const c = tela.current;
      if (!vale || !c || !m.pronta) return;
      c.width = m.pronta.width;
      c.height = m.pronta.height;
      c.getContext("2d").drawImage(m.pronta, 0, 0);
      setVista(foto);
      aoVer?.(foto);
      if (entra && !quieto()) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" });
    };
    if (m.pronta) mostra(false);
    else m.espera.then(() => mostra(true));
    return () => {
      vale = false;
    };
  }, [foto]);
  useEffect(() => {
    const i = img.current;
    if (i?.complete && !i.naturalWidth && i.getAttribute("src")) i.decode?.().catch(() => setRuim(src));
  }, [src]);
  if (src && ruim !== src) return /* @__PURE__ */ jsx("img", { ref: img, src, alt: "", onError: () => setRuim(src) });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    !(foto && vista2 === foto) && /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", focusable: "false", "data-familia": kind, children: DESENHOS[kind] }),
    foto && /* @__PURE__ */ jsx("canvas", { ref: tela, hidden: vista2 !== foto })
  ] });
}
const PERTO = 140, PUXA = 6, INCLINA = 16;
const temArquivo = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
const entre = (n, a, b) => Math.max(a, Math.min(b, n));
function useAproxima(raiz, desligada) {
  const [onde, setOnde] = useState(null), rastro = useRef({ x: 0, vx: 0 });
  useEffect(() => {
    let vigia;
    const longe = () => {
      clearTimeout(vigia);
      setOnde(null);
    };
    const anda = (e) => {
      if (!temArquivo(e)) return;
      if (!e.defaultPrevented && !e.target.closest?.("input, textarea, [contenteditable]")) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "none";
      }
      const el = raiz.current;
      if (!el || desligada) return;
      const r = el.getBoundingClientRect(), { clientX: x, clientY: y } = e, passado = rastro.current;
      rastro.current = { x, vx: passado.vx * 0.7 + (x - passado.x) * 0.3 };
      const dentro = el.contains(e.target), dist = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
      const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, forca = Math.min(1, d / 60) * PUXA;
      el.style.setProperty("--puxa-x", (dx / d * forca).toFixed(1) + "px");
      el.style.setProperty("--puxa-y", (dy / d * forca).toFixed(1) + "px");
      setOnde(dentro ? "sobre" : dist < PERTO ? "perto" : null);
      clearTimeout(vigia);
      vigia = setTimeout(longe, 700);
    };
    const saiu = (e) => {
      if (!e.relatedTarget) longe();
    };
    addEventListener("dragover", anda);
    addEventListener("dragleave", saiu);
    addEventListener("drop", longe);
    addEventListener("dragend", longe);
    return () => {
      longe();
      removeEventListener("dragover", anda);
      removeEventListener("dragleave", saiu);
      removeEventListener("drop", longe);
      removeEventListener("dragend", longe);
    };
  }, [desligada]);
  return [desligada ? null : onde, rastro];
}
function Voo({ file, x, y, giro, ordem, aoChegar }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current, disco = el.parentElement.querySelector(".ob-solta__disco"), r = el.parentElement.getBoundingClientRect(), d = disco.getBoundingClientRect();
    const px = (a2, b) => `translate(${a2}px, ${b}px)`, fx = d.left - r.left + d.width / 2, fy = d.top - r.top + d.height / 2;
    const a = el.animate([
      { transform: `${px(x, y)} rotate(${giro}deg) scale(0.9)`, opacity: 0 },
      { transform: `${px(x, y - 8)} rotate(${giro}deg) scale(1)`, opacity: 1, offset: 0.22, easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
      { transform: `${px(fx, fy)} rotate(${-giro / 3}deg) scale(0.42)`, opacity: 1, offset: 0.86 },
      { transform: `${px(fx, fy)} rotate(0deg) scale(0.2)`, opacity: 0 }
    ], { duration: 520, delay: ordem * 70, fill: "both" });
    const vigia = setTimeout(aoChegar, 1200);
    a.onfinish = aoChegar;
    return () => {
      clearTimeout(vigia);
      a.onfinish = null;
      a.cancel();
    };
  }, []);
  return /* @__PURE__ */ jsx("span", { ref, className: "ob-solta__voo", "aria-hidden": "true", children: /* @__PURE__ */ jsx(Marca, { nome: file.name, file, size: 30 }) });
}
const FECHA = 320;
export function Dropzone({
  onFiles,
  onReject,
  accept,
  maxSize,
  multiple = true,
  disabled = false,
  label,
  activeLabel,
  hint,
  error,
  name,
  className,
  style,
  "aria-label": nome
}) {
  useLocale();
  const id = useId(), raiz = useRef(null), campo = useRef(null), [onde, rastro] = useAproxima(raiz, disabled);
  const [voos, setVoos] = useState([]), [engole, setEngole] = useState(false), [recusado, setRecusado] = useState(null), serie = useRef(0);
  const aviso = error || recusado && recusa(recusado, accept, maxSize) || null;
  const [ultimo, setUltimo] = useState(aviso);
  if (aviso && aviso !== ultimo) setUltimo(aviso);
  useEffect(() => {
    if (aviso || !ultimo) return;
    const id2 = setTimeout(() => setUltimo(null), FECHA);
    return () => clearTimeout(id2);
  }, [aviso, ultimo]);
  useEffect(() => {
    if (!engole) return;
    const id2 = setTimeout(() => setEngole(false), 220);
    return () => clearTimeout(id2);
  }, [engole]);
  const recebe = (arquivos, ponto) => {
    if (!arquivos.length || disabled) return;
    const entram = [], fora = [];
    for (const file of arquivos) {
      const reason = !aceita(file, accept) ? "type" : maxSize != null && file.size > maxSize ? "size" : !multiple && entram.length ? "count" : null;
      if (reason) fora.push({ file, reason });
      else entram.push(file);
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
  const chega = (key) => {
    setVoos((v) => v.filter((x) => x.key !== key));
    setEngole(true);
  };
  const regra = [accept && tipos(accept), maxSize != null && t("aui.file.upTo", { size: tamanho(maxSize) })].filter(Boolean).join(" · "), dica = hint ?? regra.charAt(0).toUpperCase() + regra.slice(1);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: raiz,
      className: junta("ob-solta", className),
      style,
      "data-onde": onde ?? void 0,
      "data-engole": engole || void 0,
      "data-invalid": aviso ? true : void 0,
      "data-disabled": disabled || void 0,
      onDragOver: (e) => {
        if (temArquivo(e)) {
          e.preventDefault();
          e.dataTransfer.dropEffect = disabled ? "none" : "copy";
        }
      },
      onDrop: (e) => {
        if (temArquivo(e)) {
          e.preventDefault();
          recebe([...e.dataTransfer.files], { x: e.clientX, y: e.clientY });
        }
      },
      children: [
        /* @__PURE__ */ jsxs("button", { type: "button", className: "ob-solta__area", disabled, "aria-label": nome, "aria-describedby": junta(dica && id + "-dica", aviso && id + "-aviso") || void 0, onClick: () => campo.current.click(), children: [
          /* @__PURE__ */ jsx("span", { className: "ob-solta__disco", children: /* @__PURE__ */ jsx(Icone, { nome: "share", size: 22 }) }),
          /* @__PURE__ */ jsxs("span", { className: "ob-solta__nome", children: [
            /* @__PURE__ */ jsx("span", { "data-vez": "parado", children: label ?? /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsxs("span", { className: "ob-solta__mouse", children: [
                t("aui.file.drop"),
                /* @__PURE__ */ jsxs("span", { className: "ob-oculto", children: [
                  " ",
                  t("aui.file.orPick")
                ] })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "ob-solta__toque", children: t("aui.file.pick") })
            ] }) }),
            /* @__PURE__ */ jsx("span", { "data-vez": "sobre", "aria-hidden": "true", children: activeLabel ?? t("aui.file.release") })
          ] }),
          dica && /* @__PURE__ */ jsx("span", { id: id + "-dica", className: "ob-solta__dica", children: dica })
        ] }),
        /* @__PURE__ */ jsx("input", { ref: campo, type: "file", hidden: true, tabIndex: -1, "aria-hidden": "true", name, accept, multiple, disabled, onChange: (e) => {
          recebe([...e.target.files]);
          if (!name) e.target.value = "";
        } }),
        /* @__PURE__ */ jsx("div", { className: "ob-solta__gaveta", role: "alert", children: /* @__PURE__ */ jsx("div", { children: (aviso ?? ultimo) && /* @__PURE__ */ jsx("p", { id: id + "-aviso", children: aviso ?? ultimo }) }) }),
        voos.map((v) => /* @__PURE__ */ createElement(Voo, { ...v, key: v.key, aoChegar: () => chega(v.key) }))
      ]
    }
  );
}
const LETRAS = 2e5, MAIOR = 2400;
const LEGIVEL = /\.(txt|md|csv|tsv|log)$/i;
export function comoAbre(nome, file, src) {
  const k = familia(nome, file?.type), local = typeof Blob !== "undefined" && file instanceof Blob;
  if (src ? k === "image" || k === "file" && !local : k === "image" && local) return "imagem";
  if (!local || k === "key") return null;
  if (k === "code" || LEGIVEL.test(nome) || k === "text" && file.type === "text/plain") return "texto";
  return ["pdf", "video", "audio"].includes(k) ? "aba" : null;
}
const TIPOS = { pdf: "application/pdf", mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", webm: "video/webm", mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", ogg: "audio/ogg", flac: "audio/flac", aac: "audio/aac" };
function naAba(nome, file) {
  const k = familia(nome, file.type), dito = /^(video|audio)\/[\w.+-]+$/.test(file.type) ? file.type : null;
  const url = URL.createObjectURL(new Blob([file], { type: k === "pdf" ? TIPOS.pdf : TIPOS[nome.split(".").pop().toLowerCase()] ?? dito ?? "application/octet-stream" }));
  open(url, "_blank", "noopener");
  setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
function Imagem({ file, nome }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const c = ref.current, m = miniatura(file), svg = /svg/.test(file.type) || /\.svg$/i.test(nome), k = Math.min(svg ? 9 : 1, (svg ? 1200 : MAIOR) / Math.max(m.w, m.h));
    let vale = true;
    c.width = Math.max(1, m.w * k);
    c.height = Math.max(1, m.h * k);
    abreImagem(file).then((img) => {
      if (vale) {
        const x = c.getContext("2d");
        x.imageSmoothingQuality = "high";
        x.drawImage(img, 0, 0, c.width, c.height);
        if (!quieto()) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" });
      }
      img.close?.();
    }, () => {
    });
    return () => {
      vale = false;
    };
  }, [file]);
  return /* @__PURE__ */ jsx("canvas", { ref, role: "img", "aria-label": nome });
}
function Texto({ file, nome }) {
  const [texto, setTexto] = useState("");
  useEffect(() => {
    let vale = true;
    file.slice(0, LETRAS).text().then((s) => {
      if (vale) setTexto(file.size > LETRAS ? s + "…" : s);
    }, () => {
    });
    return () => {
      vale = false;
    };
  }, [file]);
  return /* @__PURE__ */ jsx("pre", { tabIndex: 0, role: "region", "aria-label": nome, children: texto });
}
function useFalta(loaded, size, enviando) {
  const comeco = useRef(null), [falta, setFalta] = useState(null);
  useEffect(() => {
    if (!enviando || !(loaded >= 0) || !size) {
      comeco.current = null;
      setFalta(null);
      return;
    }
    const agora = performance.now(), c = comeco.current;
    if (!c || loaded < c.loaded) {
      comeco.current = { agora, loaded };
      setFalta(null);
      return;
    }
    const passou = (agora - c.agora) / 1e3, foi = loaded - c.loaded;
    if (loaded >= size) setFalta(null);
    else if (passou > 0.5 && foi > 0) setFalta(Math.ceil((size - loaded) / (foi / passou)));
  }, [loaded, size, enviando]);
  return falta;
}
const SEGUE = 110;
function Barra({ parte, nome }) {
  const ref = useRef(null), motor = useRef(null), espera = parte == null, alvo = parte ?? 0;
  const [g] = useState(() => ({ pos: alvo, alvo, quadro: 0 }));
  useLayoutEffect(() => {
    const el = ref.current, m = motor.current = traco([el], () => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }), { direto: true });
    const ro = new ResizeObserver(() => m.desenha());
    ro.observe(el);
    return () => {
      cancelAnimationFrame(g.quadro);
      g.quadro = 0;
      ro.disconnect();
      m.fim();
      motor.current = null;
    };
  }, [g]);
  useLayoutEffect(() => {
    g.alvo = alvo;
    if (espera || quieto()) g.pos = alvo;
    if (espera || g.pos === alvo) {
      cancelAnimationFrame(g.quadro);
      g.quadro = 0;
      motor.current?.vai(espera ? "nada" : alvo);
      return;
    }
    if (g.quadro) return;
    let antes;
    const quadro = (agora) => {
      const ms = antes === void 0 ? 16 : Math.min(50, agora - antes), falta = g.alvo - g.pos;
      antes = agora;
      g.pos = Math.abs(falta) < 2e-3 ? g.alvo : g.pos + falta * (1 - Math.exp(-ms / SEGUE));
      motor.current?.vai(g.pos);
      g.quadro = g.pos === g.alvo ? 0 : requestAnimationFrame(quadro);
    };
    g.quadro = requestAnimationFrame(quadro);
  }, [alvo, espera, g]);
  const cem = espera ? void 0 : Math.round(parte * 100);
  return /* @__PURE__ */ jsx("div", { className: "ob-barra", "data-espera": espera || void 0, children: /* @__PURE__ */ jsx("div", { ref, className: "ob-barra__trilho", role: "progressbar", "aria-label": nome, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": cem }) });
}
const estadoDe = ({ status, error, loaded, size }) => status ?? (error ? "error" : loaded == null || size != null && loaded >= size ? "done" : "uploading");
export function FileItem({ name, file, size, loaded, status, error, src, secondsLeft, onOpen, onRemove, onRetry, className, style }) {
  useLocale();
  const estado = estadoDe({ status, error, loaded, size }), enviando = estado === "uploading", [base, tipo] = separa(name);
  const medida = useFalta(loaded, size, enviando), falta = secondsLeft ?? medida;
  const parte = estado === "waiting" ? 0 : estado === "done" ? 1 : size > 0 && loaded != null ? entre(loaded / size, 0, 1) : enviando ? null : 0;
  const [vista2, setVista] = useState(null), [ve, setVe] = useState(null), modo = comoAbre(name, file, src);
  const abre = onOpen ? () => onOpen() : modo === "aba" ? () => naAba(name, file) : modo === "texto" || modo === "imagem" && (src || vista2 === file) ? () => setVe(true) : null;
  const [antes, setAntes] = useState(estado), [mudou, setMudou] = useState(false);
  if (antes !== estado) {
    setAntes(estado);
    setMudou(true);
  }
  const total = size != null && tamanho(size);
  const meta = {
    waiting: [total, t("aui.file.waiting")],
    uploading: [total && loaded != null ? t("aui.file.sent", { sent: parteDe(Math.min(loaded, size), size), total }) : total || t("aui.file.uploading"), falta > 0 && faltam(falta)],
    done: [total, /* @__PURE__ */ jsxs("span", { className: "ob-arquivo__feito", children: [
      /* @__PURE__ */ jsx(Icone, { nome: "check", size: 12, grosso: 2.6 }),
      t("aui.file.done")
    ] }, "feito")],
    error: [/* @__PURE__ */ jsx("span", { className: "ob-arquivo__erro", children: error || t("aui.file.failed") }, "erro")]
  }[estado].filter(Boolean);
  const troca = /* @__PURE__ */ jsxs("span", { className: "ob-arquivo__troca", children: [
    /* @__PURE__ */ jsx(Icone, { nome: "x" }),
    /* @__PURE__ */ jsx(Icone, { nome: "check", grosso: 2.4 })
  ] });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: junta("ob-arquivo", className), style, role: "group", "aria-label": name, "data-estado": estado, children: [
      abre && /* @__PURE__ */ jsx("button", { type: "button", className: "ob-arquivo__abre", "aria-label": t("aui.file.open", { name }), "aria-haspopup": onOpen || modo === "aba" ? void 0 : "dialog", onClick: abre }),
      /* @__PURE__ */ jsx("span", { className: "ob-arquivo__marca", "aria-hidden": "true", children: /* @__PURE__ */ jsx(Marca, { nome: name, file, src, aoVer: setVista }) }),
      /* @__PURE__ */ jsxs("div", { className: "ob-arquivo__texto", children: [
        /* @__PURE__ */ jsxs("p", { className: "ob-arquivo__nome", children: [
          /* @__PURE__ */ jsx("span", { children: base }),
          /* @__PURE__ */ jsx("span", { children: tipo }),
          parte != null && estado !== "error" && /* @__PURE__ */ jsx("span", { className: "ob-arquivo__parte", "aria-hidden": "true", children: formatNumber(parte, { style: "percent", maximumFractionDigits: 0 }) })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "ob-arquivo__meta", "data-entra": mudou || void 0, children: meta.flatMap((m, i) => i ? [" · ", m] : [m]) }, estado),
        /* @__PURE__ */ jsx("div", { className: "ob-arquivo__barra", "aria-hidden": enviando ? void 0 : true, children: /* @__PURE__ */ jsx(Barra, { parte, nome: name }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ob-arquivo__acoes", children: [
        estado === "error" && onRetry && /* @__PURE__ */ jsx(IconButton, { icon: /* @__PURE__ */ jsx(Icone, { nome: "refresh" }), label: t("aui.file.retry", { name }), onClick: () => onRetry() }),
        onRemove ? /* @__PURE__ */ jsx(IconButton, { className: "ob-arquivo__botao", icon: troca, label: t(enviando || estado === "waiting" ? "aui.file.cancel" : "aui.file.remove", { name }), onClick: () => onRemove() }) : /* @__PURE__ */ jsx("span", { className: "ob-arquivo__botao ob-arquivo__selo", "aria-hidden": "true", children: troca })
      ] })
    ] }),
    ve != null && /* @__PURE__ */ jsx(Dialog, { className: "ob-visor", size: "lg", open: ve, onOpenChange: setVe, title: name, description: total || void 0, children: modo === "texto" ? /* @__PURE__ */ jsx(Texto, { file, nome: name }) : src ? /* @__PURE__ */ jsx("img", { src, alt: name }) : modo === "imagem" && /* @__PURE__ */ jsx(Imagem, { file, nome: name }) })
  ] });
}
const ENTRA = "cubic-bezier(0.22, 1, 0.36, 1)", VAZIO = [];
function Linha({ sai, pronta, aoSair, children }) {
  const ref = useRef(null);
  const fechada = (el, transform) => ({ marginBottom: -(el.offsetHeight + parseFloat(getComputedStyle(el).marginTop)) + "px", opacity: 0, transform });
  useLayoutEffect(() => {
    if (pronta.current && !quieto()) ref.current.animate([fechada(ref.current, "translateY(-10px) scale(0.97)"), {}], { duration: 420, easing: ENTRA });
  }, []);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!sai) return;
    if (el.contains(document.activeElement)) {
      const vizinha = (passo) => {
        let x = el[passo];
        while (x && x.inert) x = x[passo];
        return x?.querySelector(".ob-arquivo__acoes button");
      };
      (vizinha("nextElementSibling") ?? vizinha("previousElementSibling") ?? el.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({ preventScroll: true });
    }
    el.inert = true;
    if (quieto()) return aoSair();
    const a = el.animate([{}, { opacity: 0, transform: `translateX(${isRtl() ? -28 : 28}px)`, offset: 0.45 }, fechada(el, `translateX(${isRtl() ? -28 : 28}px)`)], { duration: 380, easing: ENTRA, fill: "forwards" });
    const vigia = setTimeout(aoSair, 900);
    a.onfinish = aoSair;
    return () => {
      clearTimeout(vigia);
      a.onfinish = null;
      a.cancel();
      el.inert = false;
    };
  }, [sai]);
  return /* @__PURE__ */ jsx("li", { ref, children });
}
export function vista(antes, files) {
  const nova = files.map((file) => ({ file, sai: false })), onde = (id) => nova.findIndex((x) => x.file.id === id);
  antes.forEach(({ file }, i) => {
    if (onde(file.id) < 0) nova.splice(i ? onde(antes[i - 1].file.id) + 1 : 0, 0, { file, sai: true });
  });
  return nova;
}
export function FileUpload({
  files = VAZIO,
  onAdd,
  onReject,
  onOpen,
  onRemove,
  onRetry,
  title,
  description,
  label,
  hint,
  accept,
  maxSize,
  multiple = true,
  disabled,
  error,
  onDone,
  done = false,
  doneLabel,
  doneMessage,
  className,
  style,
  "aria-label": nome
}) {
  useLocale();
  const id = useId(), pronta = useRef(false), estados = useRef(null), [dito, setDito] = useState("");
  const [antes, setAntes] = useState(files), [linhas, setLinhas] = useState(() => vista([], files));
  if (antes !== files) {
    setAntes(files);
    setLinhas(vista(linhas, files));
  }
  useEffect(() => {
    pronta.current = true;
  }, []);
  useEffect(() => {
    const novos = new Map(files.map((f) => [f.id, estadoDe(f)])), velhos = estados.current;
    estados.current = novos;
    if (!velhos) return;
    const fala = files.filter((f) => velhos.has(f.id) && velhos.get(f.id) !== novos.get(f.id)).map((f) => ({ done: `${t("aui.file.done")}: ${f.name}`, error: `${f.name}: ${f.error || t("aui.file.failed")}` })[novos.get(f.id)]).filter(Boolean);
    if (fala.length) setDito(fala.join(". "));
  }, [files]);
  const titulo = title === void 0 ? t("aui.file.title") : title, ocupado = files.some((f) => ["waiting", "uploading"].includes(estadoDe(f)));
  const apoio = description === void 0 ? files.length ? t("aui.file.count", { count: files.length }) : t("aui.file.help") : description;
  return /* @__PURE__ */ jsxs("section", { className: junta("ob-envio", className), style, "aria-labelledby": nome || titulo == null ? void 0 : id, "aria-label": nome, children: [
    titulo != null && /* @__PURE__ */ jsx("h2", { id, className: "ob-envio__titulo", children: titulo }),
    apoio != null && /* @__PURE__ */ jsx("p", { className: "ob-envio__apoio", "aria-live": "polite", children: apoio }),
    /* @__PURE__ */ jsx(Dropzone, { onFiles: onAdd, onReject, accept, maxSize, multiple, disabled, label, hint, error }),
    /* @__PURE__ */ jsx("ul", { className: "ob-envio__lista", children: linhas.map(({ file: { id: id2, ...resto }, sai }) => /* @__PURE__ */ jsx(Linha, { sai, pronta, aoSair: () => setLinhas((l) => l.filter((x) => !(x.sai && x.file.id === id2))), children: /* @__PURE__ */ jsx(FileItem, { ...resto, onOpen: onOpen && (() => onOpen(id2)), onRemove: onRemove && (() => onRemove(id2)), onRetry: onRetry && (() => onRetry(id2)) }) }, id2)) }),
    /* @__PURE__ */ jsx("span", { className: "ob-oculto", role: "status", children: dito }),
    onDone && /* @__PURE__ */ jsx(Button, { className: "ob-envio__fim", variant: "primary", size: "lg", disabled: ocupado || disabled, "data-feito": done || void 0, "aria-disabled": done || void 0, icon: done ? /* @__PURE__ */ jsx(Icone, { nome: "check", grosso: 2.4 }) : void 0, onClick: () => {
      if (!done) onDone();
    }, children: done ? doneMessage ?? t("aui.file.allDone") : doneLabel ?? t("aui.file.finish") })
  ] });
}
