// Movimento do que sai e do que troca. Os itens do affectUI tiram menus, dicas e etiquetas da tela de uma vez, e trocam o
// ícone de um botão num piscar. Aqui um observador só cuida disso: quem saiu deixa uma cópia sem uso, que some aos poucos.
import { useLayoutEffect, useRef } from "react";
import { empilhaPagina, ladoDaTroca, subiuNaPilha, temBarra, trocaPagina } from "./pagina.js";

export const quieto = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const anima = (el, quadros, opcoes) => (typeof el?.animate === "function" ? el.animate(quadros, opcoes) : null);

const FLUTUA = ".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt";
const FOLHA = ".ob-sheet, .ob-scrim", ETAPA = ".ob-etapa";
const SAI = "cubic-bezier(0.4, 0, 0.7, 0.4)", CHEGA = "cubic-bezier(0.22, 1, 0.36, 1)";
// para onde a peça volta: na direção de quem a abriu
// onde uma tela dá lugar a outra
const TELA = ".ob-app, .ob-shell, .ob-shell__detail";
// o que fica por cima da página, ou não é página, e por isso não anda com ela
const FORA = FLUTUA + ", " + FOLHA + ", " + ETAPA + ", .ob-tabbar, .ob-doca, .ob-aba-grande, .ui-dlgc, style, script";
const VOLTA = { top: "0 4px", bottom: "0 -4px", left: "4px 0", right: "-4px 0" };

// a rolagem se perde quando o elemento sai da página: guarda a última de cada um
const rolagem = new WeakMap();
function copia(no) {
  const c = no.cloneNode(true);
  const de = [no, ...no.querySelectorAll("*")], para = [c, ...c.querySelectorAll("*")];
  de.forEach((x, i) => { if ("value" in x && x.localName !== "button" && x.localName !== "li") para[i].value = x.value; if (x.checked) para[i].checked = true; });
  c.rolar = () => de.forEach((x, i) => { if (rolagem.get(x)) para[i].scrollTop = rolagem.get(x); });
  for (const x of [c, ...c.querySelectorAll("[id]")]) x.removeAttribute("id");
  for (const x of c.querySelectorAll(".ob-traco :is(line, circle)")) x.style.stroke = "currentColor"; // o degradê do traço se achava pelo id
  c.setAttribute("aria-hidden", "true");
  c.setAttribute("data-copia", "");
  c.inert = true;
  return c;
}
function tira(c, quadros, ms, curva = SAI) {
  const a = anima(c, quadros, { duration: ms, easing: curva, fill: "forwards" });
  const fim = () => c.remove();
  if (!a) return fim();
  a.onfinish = fim;
  setTimeout(fim, ms * 3); // se o navegador parar a animação, a cópia sai mesmo assim
}
function saiFlutuante(no, pai) {
  const c = copia(no);
  pai.appendChild(c);
  if (c.hasAttribute("popover") && "showPopover" in c) c.showPopover();
  c.rolar();
  tira(c, [{ opacity: 1, translate: "0 0", scale: 1 }, { opacity: 0, translate: VOLTA[no.dataset.side] ?? VOLTA.bottom, scale: 0.98 }], no.matches(".ui-tipc") ? 110 : 160);
}
// a folha do celular desce por onde subiu; o véu atrás dela clareia junto. Se foi arrastada (folha.js), parte de onde o dedo
// a soltou, na velocidade dele
export const solta = new WeakMap();
function saiFolha(no, pai) {
  const c = copia(no), veu = no.matches(".ob-scrim");
  pai.appendChild(c);
  c.rolar();
  const s = solta.get(no);
  tira(c, veu ? [{ opacity: no.style.opacity || 1 }, { opacity: 0 }] : [{ translate: no.style.translate || "0 0" }, { translate: "0 105%" }], s?.ms ?? (veu ? 240 : 260), s?.curva);
}
// o diálogo de etapa sai por onde veio: no toque desce como a folha; na janela, some como o Dialog. O que ele tinha atrás clareia
function saiEtapa(no, pai) {
  const c = copia(no), ficha = c.querySelector(".ob-step"), toque = (no.matches(ETAPA) ? no : pai).classList.contains("ob-touch");
  pai.appendChild(c);
  c.rolar();
  if (ficha) {
    ficha.style.setProperty("animation", "none", "important");
    if (toque) anima(ficha, [{ translate: "0 0" }, { translate: "0 calc(100% + 48px)" }], { duration: 260, easing: SAI, fill: "forwards" });
    else anima(ficha, [{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.98 }], { duration: 150, easing: "ease-in", fill: "forwards" });
  }
  for (const x of c.children) if (!x.matches(".ob-etapa__rola") && !c.matches(".ob-etapa__rola")) { x.style.animation = "none"; anima(x, [{ opacity: 1 }, { opacity: 0 }], { duration: toque ? 240 : 180, easing: SAI, fill: "forwards" }); }
  // só conta o tempo. Não pode ser opacidade: animada no pai, ela apaga na hora o borrão do véu, em vez de deixá-lo clarear
  tira(c, [{ visibility: "visible" }, { visibility: "visible" }], toque ? 260 : 180);
}
function saiEtiqueta(no, pai, depois) {
  const c = copia(no);
  pai.insertBefore(c, depois && depois.parentNode === pai ? depois : null);
  const largura = c.offsetWidth, vao = parseFloat(getComputedStyle(pai).columnGap) || 0;
  c.style.overflow = "hidden"; c.style.minWidth = "0";
  tira(c, [{ width: largura + "px", opacity: 1, scale: 1 }, { opacity: 0, offset: 0.6 }, { width: "0px", paddingInline: "0px", marginInlineEnd: -vao + "px", opacity: 0, scale: 0.9 }], 220);
}

const chega = (el) => anima(el, el.matches(".ob-topo, .ob-appbar") ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }], { duration: 320, easing: CHEGA });

const pagina = (no) => no.nodeType === 1 && !no.hasAttribute("data-copia") && !no.matches(FORA);
// o gesto de voltar do navegador já levou a página: nada anda de novo
let doNavegador = -Infinity;
if (typeof addEventListener === "function") addEventListener("popstate", (e) => { doNavegador = e.hasUAVisualTransition ? performance.now() : -Infinity; }, true);
// outra aba da barra de baixo, ou outra altura na pilha, outra página: as que andaram de lado não sobem também
function troca(registros) {
  const andaram = new Set();
  for (const app of new Set(registros.filter((r) => r.type === "childList" && r.target.isConnected && r.target.matches?.(".ob-app:not([data-copia])")).map((r) => r.target))) {
    const daqui = registros.filter((r) => r.target === app), entrou = new Set(daqui.flatMap((r) => [...r.addedNodes]));
    const saem = daqui.flatMap((r) => [...r.removedNodes]).filter((no) => pagina(no) && !no.isConnected && !entrou.has(no)), entram = [...entrou].filter((no) => pagina(no) && no.parentNode === app);
    if (!saem.length || !entram.length || typeof app.animate !== "function") continue;
    const lado = ladoDaTroca(app, registros), sobe = lado ? 0 : subiuNaPilha(app, daqui);
    if (lado) trocaPagina(app, lado, registros, saem, entram, copia);
    else if (sobe && performance.now() - doNavegador > 500) {
      // a barra que só existe em uma das duas páginas anda com ela
      const barras = daqui.flatMap((r) => [...r.removedNodes]).filter((no) => temBarra(no) && !no.isConnected && !saem.includes(no));
      empilhaPagina(app, sobe > 0, registros, [...saem, ...barras], [...entram, ...[...entrou].filter((no) => temBarra(no) && no.parentNode === app && !entram.includes(no))], copia);
    }
    if (lado || sobe) andaram.add(app);
  }
  return andaram;
}

function observa(registros) {
  if (quieto()) return;
  const andaram = troca(registros);
  const saiu = new Set(registros.filter((r) => [...r.removedNodes].some((n) => n.nodeType === 1 && !n.matches(FLUTUA + ", " + FOLHA) && !n.hasAttribute("data-copia"))).map((r) => r.target));
  const direto = registros.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1 && n.matches(".ui-tipc[data-instant]")));
  for (const r of registros) {
    const pai = r.target;
    if (!pai.isConnected) continue;
    // outro item escolhido na lista: o detalhe chega de novo
    if (r.type === "attributes") {
      if (r.attributeName === "aria-selected" && pai.getAttribute("aria-selected") === "true" && r.oldValue !== "true" && pai.matches(".ob-item")) for (const x of pai.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children ?? []) if (!x.getAnimations?.().length) chega(x);
      continue;
    }
    if (saiu.has(pai) && !andaram.has(pai) && pai.matches?.(TELA)) for (const no of r.addedNodes) if (no.nodeType === 1 && no.isConnected && !no.hasAttribute("data-copia") && !no.matches(FLUTUA + ", " + FOLHA + ", .ob-tabbar, .ui-dlgc, style, script")) chega(no);
    for (const no of r.removedNodes) {
      if (no.nodeType !== 1 || no.isConnected || no.hasAttribute("data-copia")) continue;
      if (no.matches(FLUTUA)) { if (!(direto && no.matches(".ui-tipc"))) saiFlutuante(no, pai); }
      else if (no.matches(FOLHA)) saiFolha(no, pai);
      else if (no.matches(ETAPA)) saiEtapa(no, pai);
      else if (no.querySelector(ETAPA)) saiEtapa(no.querySelector(ETAPA), pai);
      else if (no.matches(".ob-etapa__rola") && pai.matches(ETAPA)) saiEtapa(no, pai);
      else if (no.matches(".ui-tagc__chip")) saiEtiqueta(no, pai, r.nextSibling);
    }
    // um ícone deu lugar a outro dentro do mesmo botão: copiar vira feito, o olho fecha, o sol vira lua
    for (const no of r.addedNodes) {
      if (no.nodeType !== 1 || no.localName !== "svg" || !no.isConnected || !pai.closest("button") || pai.closest(".ob-item, .ob-nav, .ob-conta")) continue;
      if (registros.some((o) => o.target === pai && [...o.removedNodes].some((x) => x.localName === "svg"))) anima(no, [{ opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1 }], { duration: 260, easing: CHEGA });
    }
  }
}
if (typeof MutationObserver === "function" && typeof document === "object" && !globalThis.__obMovimento) {
  globalThis.__obMovimento = new MutationObserver(observa);
  globalThis.__obMovimento.observe(document, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ["aria-selected", "aria-current", "data-rolou", "data-nivel"] });
  document.addEventListener("scroll", (e) => { if (e.target !== document) rolagem.set(e.target, e.target.scrollTop); }, { capture: true, passive: true });
}

/** O texto que muda no lugar (senha revelada, senha nova, código novo) entra em foco em vez de saltar. */
export function useEntraEmFoco(...quando) {
  const ref = useRef(null), primeira = useRef(true);
  useLayoutEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    if (!quieto()) anima(ref.current, [{ opacity: 0, filter: "blur(5px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 280, easing: "ease-out" });
  }, quando);
  return ref;
}

/**
 * Troca o tema: o novo cresce em círculo a partir de onde a pessoa tocou (`origem`, um elemento; sem ele, vale o que está
 * com o foco). Quando quem troca é o sistema, passe `null`: sem um lugar de partida, os dois temas se fundem.
 * O desenho e o tempo estão em bundle.css, em `[data-theme-circling]`.
 */
export function trocaTema(muda, origem = document.activeElement) {
  if (typeof document.startViewTransition !== "function" || document.visibilityState !== "visible" || quieto()) return muda();
  let feito = false;
  const uma = () => { if (!feito) { feito = true; muda(); } };
  setTimeout(uma, 200); // o tema muda mesmo se o navegador atrasar a animação
  const pagina = document.documentElement, r = origem && origem !== document.body && origem !== pagina ? origem.getBoundingClientRect() : null;
  if (r?.width) {
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    pagina.style.setProperty("--theme-x", x + "px");
    pagina.style.setProperty("--theme-y", y + "px");
    pagina.style.setProperty("--theme-r", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");
    pagina.dataset.themeCircling = "";
  } else delete pagina.dataset.themeCircling;
  const v = document.startViewTransition(() => { uma(); return new Promise((r) => setTimeout(r, 30)); });
  const minha = (trocaTema.vez = v); // tocar de novo no meio começa outra: só a última limpa
  v.finished.catch(() => {}).finally(() => { if (trocaTema.vez === minha) delete pagina.dataset.themeCircling; });
  for (const p of [v.ready, v.finished, v.updateCallbackDone]) p.catch(() => {});
}
