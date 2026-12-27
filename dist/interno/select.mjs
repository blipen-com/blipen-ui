"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { t, useLocale } from "../interno/idiomas.mjs";
import { quieto } from "../interno/movimento.mjs";
const TAMANHOS = ["sm", "md", "lg"];
const temTexto = (v) => v != null && typeof v !== "boolean" && v !== "";
const ABRE = 340, FECHA = 240, CORRE = 360;
const CURVA = "cubic-bezier(0.3, 0.8, 0.3, 1)";
const MARCA = 24, BORDA = 8, TETO = 300;
const Seta = () => /* @__PURE__ */ jsx("span", { className: "ui-selc__chevron", "aria-hidden": "true", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: "m7 9.500 5 5 5-5" }) }) });
export function Select({ options: lista, value: deFora, defaultValue = null, onChange, placeholder, label, hint, error, optional = false, size = "md", disabled = false, name, required, id, className, "aria-label": nome, ref }) {
  useLocale();
  const options = Array.isArray(lista) ? lista : [];
  const base = useId();
  const idCampo = id ?? base + "-trigger", idLista = base + "-list", idRotulo = base + "-label", idAviso = base + "-message";
  const idOpcao = (i) => base + "-option-" + i;
  const dica = placeholder ?? t("aui.choose");
  const [proprio, setProprio] = useState(defaultValue);
  const value = deFora !== void 0 ? deFora : proprio;
  const escolhida = options.findIndex((o) => o.value === value);
  const atual = options[escolhida] ?? null;
  const [aberto, setAberto] = useState(false);
  const [saindo, setSaindo] = useState(false);
  const [ativa, setAtiva] = useState(-1);
  const [lugar, setLugar] = useState(null);
  const [marca, setMarca] = useState(null);
  const [luz, setLuz] = useState(null);
  const campo = useRef(null), peca = useRef(null), rola = useRef(null);
  const letras = useRef({ texto: "", em: 0 });
  const espera = useRef(0), anima = useRef(null);
  const invalido = Boolean(error);
  const aviso = temTexto(error) ? error : temTexto(hint) ? hint : null;
  const vale = (i) => i >= 0 && i < options.length && !options[i].disabled;
  const anda = (de, passo) => {
    for (let i = de + passo; i >= 0 && i < options.length; i += passo) if (vale(i)) return i;
    return de;
  };
  const primeira = () => anda(-1, 1), ultima = () => {
    const i = anda(options.length, -1);
    return i === options.length ? -1 : i;
  };
  const abre = () => {
    if (disabled || !options.length) return;
    clearTimeout(espera.current);
    if (saindo) {
      anima.current?.cancel();
      setLugar(null);
    }
    setSaindo(false);
    setAtiva(vale(escolhida) ? escolhida : primeira());
    setAberto(true);
  };
  const some = () => {
    if (anima.current) anima.current.onfinish = null;
    clearTimeout(espera.current);
    setAberto(false);
    setSaindo(false);
    setLugar(null);
    setLuz(null);
    setMarca(null);
  };
  const fecha = (volta = true) => {
    clearTimeout(espera.current);
    if (volta) campo.current?.focus({ preventScroll: true });
    const el = peca.current;
    if (!el || quieto()) return some();
    setSaindo(true);
    const de = el.offsetHeight;
    anima.current?.cancel();
    anima.current = el.animate([{ height: de + "px" }, { height: campo.current.offsetHeight + "px" }], { duration: FECHA, easing: CURVA, fill: "forwards" });
    anima.current.onfinish = some;
    espera.current = setTimeout(some, FECHA * 2.5);
  };
  const escolhe = (i) => {
    if (!vale(i) || saindo) return;
    const o = options[i], mudou = o.value !== value;
    if (deFora === void 0) setProprio(o.value);
    if (mudou) onChange?.(o.value, o);
    if (!aberto) return;
    setAtiva(i);
    campo.current?.focus({ preventScroll: true });
    clearTimeout(espera.current);
    if (!mudou || quieto()) return fecha();
    espera.current = setTimeout(fecha, CORRE);
  };
  useEffect(() => () => clearTimeout(espera.current), []);
  const mede = (assentou = false) => {
    const c = campo.current, el = peca.current;
    if (!c || !el) return;
    const k = c.currentCSSZoom ?? 1, j = c.closest("[data-janela]")?.getBoundingClientRect();
    const emCampo = (q) => ({ top: q.top / k, bottom: q.bottom / k, left: q.left / k, right: q.right / k });
    const r = { ...emCampo(c.getBoundingClientRect()), width: c.offsetWidth, height: c.offsetHeight };
    const tela = emCampo({ top: Math.max(0, j?.top ?? 0), bottom: Math.min(window.innerHeight, j?.bottom ?? Infinity), left: Math.max(0, j?.left ?? 0), right: Math.min(window.innerWidth, j?.right ?? Infinity) });
    const cheia = r.height + rola.current.scrollHeight;
    const baixo = tela.bottom - r.top - BORDA, cima = r.bottom - tela.top - BORDA;
    const sobe = baixo < Math.min(cheia, r.height + 160) && cima > baixo;
    const width = Math.max(r.width, 180);
    const height = Math.min(cheia, r.height + TETO, Math.max(r.height + 120, sobe ? cima : baixo));
    setLugar((antes) => ({
      sobe,
      width,
      height,
      rosto: r.height,
      // a barra de rolagem só existe em lista longa, e só depois que a peça terminou de abrir
      rolavel: cheia > height + 1 && (assentou || quieto() || Boolean(antes?.rolavel)),
      // sem espaço à direita, a peça encosta no fim do campo e cresce para o outro lado
      left: Math.max(tela.left + BORDA, r.left + width <= tela.right - BORDA ? r.left : Math.min(r.right, tela.right - BORDA) - width),
      ...sobe ? { bottom: window.innerHeight / k - r.bottom } : { top: r.top }
    }));
  };
  useLayoutEffect(() => {
    if (!aberto || saindo) return;
    const el = peca.current;
    if (el && "showPopover" in el && !el.matches(":popover-open")) el.showPopover();
    mede();
    const deNovo = (e) => {
      if (!(e?.target instanceof Node && el?.contains(e.target))) mede();
    };
    window.addEventListener("resize", deNovo);
    window.addEventListener("scroll", deNovo, true);
    return () => {
      window.removeEventListener("resize", deNovo);
      window.removeEventListener("scroll", deNovo, true);
    };
  }, [aberto, saindo]);
  const pronta = Boolean(lugar);
  useLayoutEffect(() => {
    if (!aberto || !pronta || quieto()) return;
    anima.current = peca.current.animate([{ height: lugar.rosto + "px" }, { height: lugar.height + "px" }], { duration: ABRE, easing: CURVA });
    const z = setTimeout(() => mede(true), ABRE);
    return () => clearTimeout(z);
  }, [aberto, pronta]);
  useEffect(() => {
    if (!aberto) return;
    const toque = (e) => {
      if (!campo.current?.contains(e.target) && !peca.current?.contains(e.target)) fecha(false);
    };
    document.addEventListener("pointerdown", toque, true);
    return () => document.removeEventListener("pointerdown", toque, true);
  }, [aberto]);
  useLayoutEffect(() => {
    if (!aberto) return;
    const linha = (i) => rola.current?.querySelector(`[data-index="${i}"]`);
    const m = linha(escolhida), a = linha(ativa);
    if (m) setMarca(m.offsetTop + (m.offsetHeight - MARCA) / 2);
    setLuz(a ? { top: a.offsetTop, height: a.offsetHeight } : null);
    const r = rola.current, h = lugar ? lugar.height - lugar.rosto : 0;
    if (a && h) {
      if (a.offsetTop < r.scrollTop) r.scrollTop = a.offsetTop - 2;
      else if (a.offsetTop + a.offsetHeight > r.scrollTop + h) r.scrollTop = a.offsetTop + a.offsetHeight - h + 10;
    }
  }, [aberto, pronta, ativa, escolhida]);
  const digita = (tecla) => {
    const agora = Date.now(), l = letras.current;
    l.texto = agora - l.em > 700 ? tecla : l.texto + tecla;
    l.em = agora;
    const q = l.texto.toLowerCase(), de = aberto ? ativa : escolhida, n = options.length;
    for (let k = 0; k < n; k++) {
      const i = (k + de + (q.length === 1 ? 1 : 0) + n) % n;
      if (vale(i) && String(options[i].label).toLowerCase().startsWith(q)) return aberto ? setAtiva(i) : escolhe(i);
    }
  };
  const naTecla = (e) => {
    if (disabled) return;
    const letra = e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey;
    if (!aberto || saindo) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        abre();
      } else if (letra) digita(e.key);
      return;
    }
    const vai = { ArrowDown: () => setAtiva((a) => anda(a, 1)), ArrowUp: () => setAtiva((a) => anda(a, -1)), Home: () => setAtiva(primeira()), PageUp: () => setAtiva(primeira()), End: () => setAtiva(ultima()), PageDown: () => setAtiva(ultima()), Enter: () => escolhe(ativa), Escape: () => {
      e.stopPropagation();
      fecha();
    } }[e.key];
    if (vai) {
      e.preventDefault();
      vai();
    } else if (e.key === " ") {
      e.preventDefault();
      if (Date.now() - letras.current.em < 700) digita(" ");
      else escolhe(ativa);
    } else if (e.key === "Tab") fecha(false);
    else if (letra) digita(e.key);
  };
  const rosto = /* @__PURE__ */ jsxs(Fragment, { children: [
    atual?.icon && /* @__PURE__ */ jsx("span", { className: "ui-selc__icon", "aria-hidden": "true", children: atual.icon }),
    /* @__PURE__ */ jsx("span", { className: "ui-selc__value", "data-empty": atual ? void 0 : "", title: typeof atual?.label === "string" ? atual.label : void 0, children: atual ? atual.label : dica }),
    /* @__PURE__ */ jsx(Seta, {})
  ] });
  return /* @__PURE__ */ jsxs("div", { className: ["ui-selc", className].filter(Boolean).join(" "), "data-size": TAMANHOS.includes(size) ? size : "md", "data-open": aberto && !saindo || void 0, "data-invalid": invalido || void 0, "data-disabled": disabled || void 0, children: [
    label != null && /* @__PURE__ */ jsxs("div", { className: "ui-selc__head", children: [
      /* @__PURE__ */ jsx("label", { className: "ui-selc__label", id: idRotulo, htmlFor: idCampo, children: label }),
      optional && /* @__PURE__ */ jsx("span", { className: "ui-selc__optional", children: t("aui.optional") })
    ] }),
    /* @__PURE__ */ jsx(
      "button",
      {
        ref: (el) => {
          campo.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        },
        id: idCampo,
        type: "button",
        className: "ui-selc__trigger",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": aberto && !saindo,
        "aria-controls": idLista,
        "aria-activedescendant": aberto && ativa >= 0 ? idOpcao(ativa) : void 0,
        "aria-label": nome,
        "aria-labelledby": nome ? void 0 : label != null ? idRotulo + " " + idCampo : void 0,
        "aria-describedby": aviso ? idAviso : void 0,
        "aria-invalid": invalido || void 0,
        "aria-required": required || void 0,
        disabled,
        onClick: () => aberto && !saindo ? fecha() : abre(),
        onKeyDown: naTecla,
        children: rosto
      }
    ),
    name && /* @__PURE__ */ jsx("input", { type: "hidden", name, value: value ?? "" }),
    aberto && /* @__PURE__ */ jsxs(
      "div",
      {
        ref: peca,
        className: "ui-selc__list",
        popover: "manual",
        "data-up": lugar?.sobe || void 0,
        "data-saindo": saindo || void 0,
        "data-rolavel": lugar?.rolavel && !saindo || void 0,
        style: lugar ? { top: lugar.top, bottom: lugar.bottom, left: lugar.left, width: lugar.width, height: lugar.height } : { visibility: "hidden" },
        onPointerDown: (e) => e.preventDefault(),
        children: [
          /* @__PURE__ */ jsx("div", { className: "ui-selc__rosto", "aria-hidden": "true", style: { height: lugar?.rosto }, onClick: () => fecha(), children: rosto }),
          /* @__PURE__ */ jsx("div", { ref: rola, className: "ui-selc__rola", id: idLista, role: "listbox", "aria-labelledby": label != null ? idRotulo : void 0, "aria-label": label == null ? nome ?? dica : void 0, children: /* @__PURE__ */ jsxs("span", { className: "ui-selc__corpo", role: "presentation", children: [
            /* @__PURE__ */ jsx("span", { className: "ui-selc__trilho", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { className: "ui-selc__marca", "aria-hidden": "true", "data-fora": marca === null || escolhida < 0 || void 0, style: { height: MARCA, transform: `translateY(${marca ?? 0}px)` } }),
            luz && /* @__PURE__ */ jsx("span", { className: "ui-selc__glow", "aria-hidden": "true", style: { transform: `translateY(${luz.top}px)`, height: luz.height } }),
            options.map((o, i) => /* @__PURE__ */ jsxs(
              "span",
              {
                id: idOpcao(i),
                className: "ui-selc__option",
                role: "option",
                "data-index": i,
                "aria-selected": i === escolhida,
                "aria-disabled": o.disabled || void 0,
                onPointerMove: () => vale(i) && !saindo && i !== ativa && setAtiva(i),
                onClick: () => escolhe(i),
                children: [
                  o.icon && /* @__PURE__ */ jsx("span", { className: "ui-selc__icon", "aria-hidden": "true", children: o.icon }),
                  /* @__PURE__ */ jsxs("span", { className: "ui-selc__text", children: [
                    /* @__PURE__ */ jsx("span", { className: "ui-selc__option-label", children: o.label }),
                    o.description && /* @__PURE__ */ jsx("span", { className: "ui-selc__option-hint", children: o.description })
                  ] })
                ]
              },
              o.value
            ))
          ] }) })
        ]
      }
    ),
    aviso && /* @__PURE__ */ jsx("p", { className: "ui-selc__message", id: idAviso, "aria-live": temTexto(error) ? "polite" : void 0, children: aviso }, temTexto(error) ? "error" : "hint")
  ] });
}
