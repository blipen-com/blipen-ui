"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { t, formatNumber, useLocale } from "../interno/idiomas.mjs";
import { comUnidade, ehNumero } from "../interno/medida.mjs";
const ALTURA = 200, ALTURA_MINI = 48;
const FOLGA_MINI = 5;
const LARGURAS = { p: 200, m: 380, g: 620 };
const LETRA = 7, DATA_MAX = 140, VAO = 14;
function marcas(valores) {
  let menor = Math.min(...valores), maior = Math.max(...valores);
  if (menor === maior) {
    const folga = Math.abs(menor) >= 1 ? Math.max(1, Math.abs(menor) * 0.1) : Math.abs(menor) || 1;
    menor = menor >= 0 ? Math.max(0, menor - folga) : menor - folga;
    maior += folga;
  }
  const certo = (v) => Number(v.toPrecision(15));
  const bruto = certo((maior - menor) / 3), base = 10 ** Math.floor(Math.log10(bruto));
  let passo = [1, 2, 5, 10].map((m) => certo(m * base)).find((p) => p >= bruto) ?? 10 * base;
  if (valores.every(Number.isInteger)) passo = Math.max(1, passo);
  const de = Math.floor(certo(menor / passo)), ate = Math.ceil(certo(maior / passo));
  return Array.from({ length: ate - de + 1 }, (_, i) => certo((de + i) * passo));
}
function textosDoEixo(lista, unidade) {
  if (unidade === "%") return lista.map((n) => comUnidade(n, "%"));
  if (Math.max(...lista.map(Math.abs)) >= 1e4) {
    const curtos = lista.map((n) => formatNumber(n, { notation: "compact", maximumFractionDigits: 2 }));
    if (new Set(curtos).size === curtos.length) return curtos;
  }
  return lista.map((n) => formatNumber(n, { maximumFractionDigits: 20 }));
}
function pulos(rotulos) {
  const letras = Math.max(...rotulos.map((r) => String(r).length)), cada = Math.min(DATA_MAX, letras * LETRA);
  return Object.entries(LARGURAS).map(([nome, largura]) => [nome, Math.max(1, Math.ceil((cada + VAO) * (rotulos.length - 1) / (largura - cada)))]);
}
function trechos(serie) {
  const saida = [];
  serie.forEach((v, i) => {
    if (v === null) return;
    if (i > 0 && serie[i - 1] !== null) saida.at(-1).push(i);
    else saida.push([i]);
  });
  return saida;
}
export function TrendChart({ label, labels, current, previous, currentLabel, previousLabel, unit, height, compact = false, initialPoint, className, ...rest }) {
  useLocale();
  const [ativo, setAtivo] = useState(null);
  const n = labels.length, alto = height ?? (compact ? ALTURA_MINI : ALTURA);
  const limpa = (serie) => labels.map((_, i) => ehNumero(serie?.[i]) ? serie[i] : null);
  const series = [{ nome: currentLabel ?? t("aui.trend.current"), tipo: "atual", valores: limpa(current) }];
  if (previous) series.push({ nome: previousLabel ?? t("aui.trend.previous"), tipo: "anterior", valores: limpa(previous) });
  const todos = series.flatMap((s) => s.valores).filter((v) => v !== null);
  const classe = ["ob-grafico", compact && "ob-grafico--mini", className].filter(Boolean).join(" ");
  if (!todos.length)
    return /* @__PURE__ */ jsx("div", { ...rest, className: classe, role: "group", "aria-label": label, children: /* @__PURE__ */ jsx("p", { className: "ob-grafico__vazio", style: { height: alto }, children: t("aui.trend.empty") }) });
  const eixo = compact ? [] : marcas(todos), textos = compact ? [] : textosDoEixo(eixo, unit);
  const baixo = compact ? Math.min(...todos) : eixo[0], cima = compact ? Math.max(...todos) : eixo.at(-1), folga = compact ? FOLGA_MINI : 0;
  const x = (i) => n === 1 ? 50 : Number((i / (n - 1) * 100).toFixed(3));
  const y = (v) => Number((cima === baixo ? alto / 2 : folga + (cima - v) / (cima - baixo) * (alto - folga * 2)).toFixed(2));
  const inicio = Number.isInteger(initialPoint) && initialPoint >= 0 && initialPoint < n ? initialPoint : null;
  const mexendo = ativo !== null && ativo < n;
  const marcado = mexendo ? ativo : inicio;
  const entrada = inicio ?? labels.findLastIndex((_, i) => series.some((s) => s.valores[i] !== null));
  const valor = (s, i) => s.valores[i] === null ? t("aui.noValue") : comUnidade(s.valores[i], unit);
  const lido = marcado ?? entrada;
  const frase = `${labels[lido]}: ` + series.map((s) => (series.length > 1 ? s.nome + " " : "") + valor(s, lido)).join(", ");
  const aponta = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (r.width) setAtivo(Math.max(0, Math.min(n - 1, Math.round((e.clientX - r.left) / r.width * (n - 1)))));
  };
  const tecla = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape") {
      if (!mexendo) return;
      setAtivo(null);
      e.stopPropagation();
    } else {
      const vai = { ArrowRight: lido + 1, ArrowUp: lido + 1, ArrowLeft: lido - 1, ArrowDown: lido - 1, Home: 0, End: n - 1 }[e.key];
      if (vai === void 0) return;
      setAtivo(Math.max(0, Math.min(n - 1, vai)));
    }
    e.preventDefault();
  };
  const alturas = marcado === null ? [] : series.map((s) => s.valores[marcado]).filter((v) => v !== null).map(y);
  const alta = alturas.length ? Math.min(...alturas) : alto / 2, funda = alturas.length ? Math.max(...alturas) : alto / 2;
  const deLado = (i) => ({ left: x(i) + "%", "--desliza": -x(i) + "%" });
  const ondeEtiqueta = alta >= alto - funda ? { bottom: alto - alta + 14 } : { top: funda + 14 };
  const datas = compact ? [] : pulos(labels);
  return /* @__PURE__ */ jsxs("div", { ...rest, className: classe, children: [
    !compact && series.length > 1 && /* @__PURE__ */ jsx("div", { className: "ob-grafico__legenda", "aria-hidden": "true", children: series.map((s) => /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("i", { className: "ob-grafico__amostra", "data-serie": s.tipo }),
      s.nome
    ] }, s.tipo)) }),
    /* @__PURE__ */ jsxs("div", { className: "ob-grafico__corpo", children: [
      !compact && /* @__PURE__ */ jsx("div", { className: "ob-grafico__valores", "aria-hidden": "true", style: { height: alto }, children: eixo.map((m, i) => /* @__PURE__ */ jsx("span", { style: { top: y(m) }, suppressHydrationWarning: true, children: textos[i] }, m)) }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "ob-grafico__area",
          "data-mexendo": mexendo || void 0,
          style: { height: alto },
          tabIndex: 0,
          role: "slider",
          "aria-label": label,
          "aria-orientation": "horizontal",
          "aria-valuemin": 1,
          "aria-valuemax": n,
          "aria-valuenow": lido + 1,
          "aria-valuetext": frase,
          onPointerMove: aponta,
          onPointerDown: aponta,
          onPointerLeave: (e) => {
            if (e.pointerType !== "touch") setAtivo(null);
          },
          onFocus: () => setAtivo((a) => a ?? entrada),
          onBlur: () => setAtivo(null),
          onKeyDown: tecla,
          children: [
            eixo.map((m) => /* @__PURE__ */ jsx("span", { className: "ob-grafico__apoio", "data-zero": m === 0 && baixo < 0 || void 0, style: { top: y(m) } }, m)),
            marcado !== null && (mexendo || !compact) && /* @__PURE__ */ jsx("span", { className: "ob-grafico__guia", style: { left: x(marcado) + "%" } }),
            /* @__PURE__ */ jsx("svg", { className: "ob-grafico__linhas", viewBox: `0 0 100 ${alto}`, preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [...series].reverse().map((s) => /* @__PURE__ */ jsx("path", { "data-serie": s.tipo, vectorEffect: "non-scaling-stroke", d: trechos(s.valores).filter((p) => p.length > 1).map((p) => "M" + p.map((i) => `${x(i)} ${y(s.valores[i])}`).join("L")).join("") }, s.tipo)) }),
            [...series].reverse().flatMap((s) => trechos(s.valores).filter((p) => p.length === 1).map(([i]) => /* @__PURE__ */ jsx("span", { className: "ob-grafico__ponto", "data-serie": s.tipo, style: { left: x(i) + "%", top: y(s.valores[i]) } }, s.tipo + i))),
            marcado !== null && [...series].reverse().map((s) => s.valores[marcado] !== null && /* @__PURE__ */ jsx("span", { className: "ob-grafico__ponto", "data-marcado": "", "data-serie": s.tipo, style: { left: x(marcado) + "%", top: y(s.valores[marcado]) } }, s.tipo)),
            marcado !== null && (mexendo || !compact) && /* @__PURE__ */ jsxs("div", { className: "ob-grafico__etiqueta", "aria-hidden": "true", style: { ...deLado(marcado), ...ondeEtiqueta }, children: [
              /* @__PURE__ */ jsx("span", { className: "ob-grafico__quando", children: labels[marcado] }),
              series.map((s) => /* @__PURE__ */ jsxs("span", { className: "ob-grafico__par", children: [
                series.length > 1 && /* @__PURE__ */ jsxs("span", { className: "ob-grafico__nome", children: [
                  /* @__PURE__ */ jsx("i", { className: "ob-grafico__amostra", "data-serie": s.tipo }),
                  s.nome
                ] }),
                /* @__PURE__ */ jsx("strong", { children: valor(s, marcado) })
              ] }, s.tipo))
            ] })
          ]
        }
      ),
      !compact && /* @__PURE__ */ jsx("div", { className: "ob-grafico__datas", "aria-hidden": "true", children: labels.map((r, i) => {
        const cabe = datas.filter(([, pulo]) => (n - 1 - i) % pulo === 0).map(([nome]) => nome).join(" ");
        return cabe && /* @__PURE__ */ jsx("span", { "data-cabe": cabe, style: deLado(i), children: r }, i);
      }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "ob-sr", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("caption", { children: label }),
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("td", {}),
        series.map((s) => /* @__PURE__ */ jsx("th", { scope: "col", children: s.nome }, s.tipo))
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: labels.map((r, i) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { scope: "row", children: r }),
        series.map((s) => /* @__PURE__ */ jsx("td", { children: valor(s, i) }, s.tipo))
      ] }, i)) })
    ] }) })
  ] });
}
