"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Redondo, classes } from "../interno/gesto.mjs";
import { t, useLocale } from "../interno/idiomas.mjs";
import { Desenho } from "../interno/miudos.mjs";
const ondas = /* @__PURE__ */ jsxs("span", { className: "ob-chamada__ondas", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsx("i", {}),
  /* @__PURE__ */ jsx("i", {}),
  /* @__PURE__ */ jsx("i", {})
] });
export const relogio = (s) => [s >= 3600 && Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].filter((x) => x !== false).map((x, i, l) => i || l.length === 2 ? String(x).padStart(2, "0") : x).join(":");
const ms = (d) => d == null ? null : Number(d);
const Acao = ({ rotulo, nome = rotulo, icone, grande, tom, ...r }) => /* @__PURE__ */ jsxs("div", { className: "ob-chamada__acao", children: [
  /* @__PURE__ */ jsx(Redondo, { rotulo: nome, tom, "data-grande": grande || void 0, ...r, children: /* @__PURE__ */ jsx(Desenho, { nome: icone, size: grande ? 28 : 24 }) }),
  /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: rotulo })
] });
export function CallPanel({ state, name, detail, icon = "person", picture, startedAt, onAnswer, onDecline, onHangUp, muted = false, onMutedChange, speaker = false, onSpeakerChange, footer, titleAs: T = "h2", className, ...rest }) {
  useLocale();
  const [s, setS] = useState(0), [toca, setToca] = useState(null), relogios = useRef(0), falando = state === "talking", tocando = state === "ringing", viva = falando || tocando;
  const desde = ms(startedAt);
  useEffect(() => {
    if (tocando) setS(0);
    if (!falando) return;
    const de = desde ?? Date.now(), conta = () => setS(Math.max(0, Math.floor((Date.now() - de) / 1e3)));
    conta();
    const id = setInterval(conta, 500);
    return () => clearInterval(id);
  }, [falando, tocando, desde]);
  useEffect(() => {
    setToca(null);
    return () => clearTimeout(relogios.current);
  }, [state]);
  const aperta = (qual, faz) => ({ "data-toca": toca === qual || void 0, onClick: async () => {
    if (toca === qual) return;
    setToca(qual);
    try {
      await faz?.();
    } finally {
      relogios.current = setTimeout(() => setToca(null), 600);
    }
  } });
  return /* @__PURE__ */ jsxs("section", { ...rest, "aria-label": rest["aria-label"] ?? name, className: classes("ob-chamada", className), "data-fase": state, "data-tocou": toca || void 0, children: [
    /* @__PURE__ */ jsxs("div", { className: "ob-chamada__quem", children: [
      detail && /* @__PURE__ */ jsx("small", { children: detail }),
      /* @__PURE__ */ jsx(T, { children: name }),
      /* @__PURE__ */ jsxs("p", { children: [
        /* @__PURE__ */ jsx("span", { role: "status", children: t("aui.call." + state) }),
        (falando || state === "ended" && s > 0) && /* @__PURE__ */ jsxs("span", { className: "ob-num", role: "timer", children: [
          " · ",
          relogio(s)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "ob-chamada__meio", children: /* @__PURE__ */ jsxs("span", { className: "ob-chamada__foto", children: [
      viva && ondas,
      viva ? picture ?? /* @__PURE__ */ jsx(Desenho, { nome: icon, size: 40 }) : /* @__PURE__ */ jsx(Desenho, { nome: "phone-off", size: 40 })
    ] }, viva ? "viva" : "fim") }),
    /* @__PURE__ */ jsx("div", { className: "ob-chamada__pe", children: tocando ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(Acao, { rotulo: t("aui.call.decline"), icone: "phone-off", grande: true, tom: "ruim", ...aperta("nao", onDecline) }),
      /* @__PURE__ */ jsx(Acao, { rotulo: t("aui.call.answer"), icone: "phone", grande: true, tom: "bom", ...aperta("sim", onAnswer) })
    ] }) : falando ? /* @__PURE__ */ jsxs(Fragment, { children: [
      onMutedChange && /* @__PURE__ */ jsx(Acao, { rotulo: t(muted ? "aui.call.muted" : "aui.call.mic"), nome: t("aui.call.mute"), icone: "mic", "aria-pressed": muted, "data-riscado": muted || void 0, onClick: () => onMutedChange(!muted) }),
      /* @__PURE__ */ jsx(Acao, { rotulo: t("aui.call.hangUp"), icone: "phone-off", grande: true, tom: "ruim", ...aperta("fim", onHangUp) }),
      onSpeakerChange && /* @__PURE__ */ jsx(Acao, { rotulo: t("aui.call.speaker"), icone: speaker ? "volume" : "volume-off", "aria-pressed": speaker, onClick: () => onSpeakerChange(!speaker) })
    ] }) : footer }, viva ? state : "fim")
  ] });
}
