"use client";
/*! Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE */
// Gerado por `npm run build` na blipen-ui. Não edite aqui.
const JUNTO = { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const BARRA = ".ob-tabbar", HERDA = ["--safe-top", "--safe-bottom", "--topo"];
const trocas = /* @__PURE__ */ new WeakMap();
export const temBarra = (no) => no.nodeType === 1 && !no.hasAttribute("data-copia") && (no.matches(BARRA) || Boolean(no.querySelector(BARRA)));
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
function moldura(app, registros, saem, copia, barra, antesDe = null) {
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
  const copias = saem.map(copia);
  el.append(...copias);
  if (barra) {
    const vao = copia(barra);
    vao.style.visibility = "hidden";
    el.append(vao);
  }
  app.insertBefore(el, antesDe);
  for (const c of copias) c.rolar();
  return el;
}
const faltaEm = (troca) => 1 - (troca.anda.effect.getComputedTiming().progress ?? 1);
function guarda(app, troca, andam, ms, tira) {
  troca.anda = andam[0];
  troca.fim = () => {
    tira();
    if (trocas.get(app) === troca) trocas.delete(app);
    for (const a of andam) a.finish();
  };
  trocas.set(app, troca);
  andam[0].onfinish = troca.fim;
  setTimeout(troca.fim, ms * 3);
}
function noCaminho(app, deAba) {
  const antes = trocas.get(app);
  if (antes && !antes.fita === deAba) return void antes.fim();
  return antes;
}
export function trocaPagina(app, lado, registros, saem, entram, copia) {
  const largura = app.clientWidth, antes = noCaminho(app, true);
  const x = antes ? antes.de * faltaEm(antes) : 0, de = x + lado * largura;
  const fita = [];
  for (const { el: el2, casa } of antes?.fita ?? []) {
    if (el2.isConnected && casa !== lado) fita.push({ el: el2, casa: casa - lado });
    else el2.remove();
  }
  const el = moldura(app, registros, saem, copia, [...app.children].find(temBarra));
  fita.push({ el, casa: -lado });
  const quadros = (casa) => [{ translate: de + casa * largura + "px 0" }, { translate: casa * largura + "px 0" }];
  for (const p of fita) {
    for (const a of p.el.getAnimations()) a.cancel();
    p.el.animate(quadros(p.casa), { ...JUNTO, fill: "forwards" });
  }
  const troca = { de, fita };
  guarda(app, troca, entram.map((no) => no.animate(quadros(0), JUNTO)), JUNTO.duration, () => {
    if (trocas.get(app) === troca) for (const p of fita) p.el.remove();
  });
}
const PILHA = { duration: 420, easing: JUNTO.easing }, RECUO = 0.3;
export function subiuNaPilha(app, registros) {
  const r = registros.find((r2) => r2.target === app && r2.attributeName === "data-nivel");
  return r ? Math.sign((Number(app.dataset.nivel) || 0) - (Number(r.oldValue) || 0)) : 0;
}
export function empilhaPagina(app, abre, registros, saem, entram, copia) {
  const antes = noCaminho(app, false), falta = antes ? faltaEm(antes) : 0;
  const x = antes ? antes.de * falta : 0, sombra = antes ? antes.veu * falta : 0;
  antes?.camada.remove();
  if (!abre && antes?.abre) antes.el.remove();
  const barra = [...app.children].find((no) => temBarra(no) && !entram.includes(no));
  const el = moldura(app, registros, saem, copia, barra, abre ? null : app.querySelector(':scope > [data-pilha="cima"]'));
  el.setAttribute("data-pilha", abre ? "baixo" : "cima");
  const poe = (nome, em) => {
    const c = document.createElement("div");
    c.className = "ob-app__" + nome;
    c.setAttribute("aria-hidden", "true");
    c.setAttribute("data-copia", "");
    em.append(c);
    return c;
  };
  const largura = app.clientWidth * (getComputedStyle(app).direction === "rtl" ? -1 : 1), opcoes = { ...PILHA, fill: "forwards" };
  const quadros = (de2, ate) => [{ translate: de2 * largura + "px 0" }, { translate: ate * largura + "px 0" }];
  const veu = abre ? 0 : 1 - Math.max(0, x), de = abre ? 1 : -RECUO * veu;
  el.animate(quadros(x, abre ? -RECUO : 1), opcoes);
  poe("escuro", el).animate([{ opacity: sombra }, { opacity: +abre }], opcoes);
  const camada = poe(abre ? "fundo" : "escuro", app);
  camada.animate(abre ? quadros(de, 0) : [{ opacity: veu }, { opacity: 0 }], opcoes);
  const andam = entram.map((no) => no.animate(quadros(de, 0), PILHA));
  if (barra) andam.push(barra.animate([{ zIndex: 5 }, { zIndex: 5 }], PILHA));
  guarda(app, { abre, de, veu, el, camada }, andam, PILHA.duration, () => {
    el.remove();
    camada.remove();
  });
}
