"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
const JUNTO = { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const BARRA = ".ob-tabbar", HERDA = ["--safe-top", "--safe-bottom", "--topo"];
const fitas = /* @__PURE__ */ new WeakMap();
const temBarra = (no) => no.nodeType === 1 && !no.hasAttribute("data-copia") && (no.matches(BARRA) || Boolean(no.querySelector(BARRA)));
const abas = (no) => [...no.querySelectorAll(".ob-tab")];
const aberta = (no) => abas(no).findIndex((a) => a.getAttribute("aria-current") === "page");
export function ladoDaTroca(app, registros) {
  const barra = [...app.children].find(temBarra);
  if (!barra) return 0;
  const velha = registros.flatMap((r) => r.target === app ? [...r.removedNodes] : []).find(temBarra);
  const deixou = registros.find((r) => r.attributeName === "aria-current" && r.oldValue === "page" && barra.contains(r.target));
  const de = velha ? aberta(velha) : deixou ? abas(barra).indexOf(deixou.target) : -1, para = aberta(barra);
  if (de < 0 || para < 0) return 0;
  return Math.sign(para - de) * (getComputedStyle(app).direction === "rtl" ? -1 : 1);
}
export function trocaPagina(app, lado, registros, saem, entram, copia) {
  const largura = app.clientWidth, antes = fitas.get(app);
  const x = antes ? antes.de * (1 - (antes.anda.effect.getComputedTiming().progress ?? 1)) : 0, de = x + lado * largura;
  const fita = [];
  for (const { el: el2, casa } of antes?.fita ?? []) {
    if (el2.isConnected && casa !== lado) fita.push({ el: el2, casa: casa - lado });
    else el2.remove();
  }
  const el = app.cloneNode(false), estilo = getComputedStyle(app);
  el.removeAttribute("id");
  el.setAttribute("aria-hidden", "true");
  el.setAttribute("data-copia", "");
  el.inert = true;
  for (const r of registros.filter((r2) => r2.type === "attributes" && r2.target === app).reverse()) {
    if (r.oldValue === null) el.removeAttribute(r.attributeName);
    else el.setAttribute(r.attributeName, r.oldValue);
  }
  for (const nome of HERDA) if (estilo.getPropertyValue(nome)) el.style.setProperty(nome, estilo.getPropertyValue(nome));
  const copias = saem.map(copia), vao = copia([...app.children].find(temBarra));
  vao.style.visibility = "hidden";
  el.append(...copias, vao);
  app.append(el);
  for (const c of copias) c.rolar();
  fita.push({ el, casa: -lado });
  const quadros = (casa) => [{ translate: de + casa * largura + "px 0" }, { translate: casa * largura + "px 0" }];
  for (const p of fita) {
    for (const a of p.el.getAnimations()) a.cancel();
    p.el.animate(quadros(p.casa), { ...JUNTO, fill: "forwards" });
  }
  const andam = entram.map((no) => no.animate(quadros(0), JUNTO)), [anda] = andam;
  const esta = { de, anda, fita };
  fitas.set(app, esta);
  const fim = () => {
    if (fitas.get(app) !== esta) return;
    fitas.delete(app);
    for (const p of fita) p.el.remove();
    for (const a of andam) a.finish();
  };
  anda.onfinish = fim;
  setTimeout(fim, JUNTO.duration * 3);
}
