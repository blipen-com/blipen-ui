// Trocar de aba troca a página de lugar com a outra: a nova entra pelo lado da aba tocada e a anterior sai pelo outro, no
// mesmo tempo e na mesma curva do sulco da barra (useMarca, em pecas.jsx). Quem chama é o observador de movimento.js.
// As páginas ficam em uma fita: tocar em outra aba no meio do caminho continua de onde a fita está, sem salto.
const JUNTO = { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const BARRA = ".ob-tabbar", HERDA = ["--safe-top", "--safe-bottom", "--topo"];
const trocas = new WeakMap(); // .ob-app → a troca que ainda está no caminho, de aba (com `fita`) ou na pilha

export const temBarra = (no) => no.nodeType === 1 && !no.hasAttribute("data-copia") && (no.matches(BARRA) || Boolean(no.querySelector(BARRA)));
const abas = (no) => [...no.querySelectorAll(".ob-tab")];
const aberta = (no) => abas(no).findIndex((a) => a.getAttribute("aria-current") === "page");

/** Para que lado a aba aberta andou nestes registros: 1 para a direita, -1 para a esquerda, 0 se ela não mudou. */
export function ladoDaTroca(app, registros) {
  const barra = [...app.children].find(temBarra);
  if (!barra) return 0;
  const velha = registros.flatMap((r) => (r.target === app ? [...r.removedNodes] : [])).find(temBarra);
  const deixou = registros.find((r) => r.attributeName === "aria-current" && r.oldValue === "page" && barra.contains(r.target));
  const de = velha ? aberta(velha) : deixou ? abas(barra).indexOf(deixou.target) : -1, para = aberta(barra);
  if (de < 0 || para < 0) return 0;
  return Math.sign(para - de) * (getComputedStyle(app).direction === "rtl" ? -1 : 1);
}

/**
 * Quem sai precisa da mesma moldura para manter o desenho: uma .ob-app vazia, com a cópia do que saiu e o vão da barra que ficou.
 * Os `registros` dizem como a moldura estava antes. Entra em `app` antes de `antesDe` ou, sem ele, no fim.
 */
function moldura(app, registros, saem, copia, barra, antesDe = null) {
  const el = app.cloneNode(false), estilo = getComputedStyle(app);
  el.removeAttribute("id");
  el.setAttribute("aria-hidden", "true"); el.setAttribute("data-copia", ""); el.inert = true;
  for (const r of registros.filter((r) => r.type === "attributes" && r.target === app).reverse()) { if (r.oldValue === null) el.removeAttribute(r.attributeName); else el.setAttribute(r.attributeName, r.oldValue); }
  for (const nome of HERDA) if (estilo.getPropertyValue(nome)) el.style.setProperty(nome, estilo.getPropertyValue(nome));
  const copias = saem.map(copia);
  el.append(...copias);
  if (barra) { const vao = copia(barra); vao.style.visibility = "hidden"; el.append(vao); }
  app.insertBefore(el, antesDe); // no fim, para quem procura a página na .ob-app achar primeiro a verdadeira
  for (const c of copias) c.rolar();
  return el;
}

/** Quanto falta para a troca chegar ao fim, de 1 a 0. */
const faltaEm = (troca) => 1 - (troca.anda.effect.getComputedTiming().progress ?? 1);
/** Guarda a troca. No fim, tira as cópias, e a página chega ao lugar mesmo que o navegador pare a animação. */
function guarda(app, troca, andam, ms, tira) {
  troca.anda = andam[0];
  troca.fim = () => { tira(); if (trocas.get(app) === troca) trocas.delete(app); for (const a of andam) a.finish(); };
  trocas.set(app, troca);
  andam[0].onfinish = troca.fim;
  setTimeout(troca.fim, ms * 3);
}
/** A troca do mesmo tipo que ainda está no caminho, para continuar dela. A do outro tipo termina já. */
function noCaminho(app, deAba) {
  const antes = trocas.get(app);
  if (antes && !antes.fita === deAba) return void antes.fim();
  return antes;
}

/**
 * `saem` e `entram` são os filhos de `app` que mudaram. `copia` faz a cópia sem uso de quem saiu. Os `registros` dizem como a
 * moldura estava antes: quem troca de aba costuma soltar o topo (`data-rolou`) no mesmo instante.
 */
export function trocaPagina(app, lado, registros, saem, entram, copia) {
  const largura = app.clientWidth, antes = noCaminho(app, true);
  // onde a página que sai estava na tela, e as que ainda iam embora
  const x = antes ? antes.de * faltaEm(antes) : 0, de = x + lado * largura;
  const fita = [];
  for (const { el, casa } of antes?.fita ?? []) {
    if (el.isConnected && casa !== lado) fita.push({ el, casa: casa - lado });
    else el.remove(); // o lugar dela agora é o da página nova
  }

  const el = moldura(app, registros, saem, copia, [...app.children].find(temBarra));
  fita.push({ el, casa: -lado });
  const quadros = (casa) => [{ translate: de + casa * largura + "px 0" }, { translate: casa * largura + "px 0" }];
  for (const p of fita) { for (const a of p.el.getAnimations()) a.cancel(); p.el.animate(quadros(p.casa), { ...JUNTO, fill: "forwards" }); }
  const troca = { de, fita };
  // se outra aba entrou no meio, as cópias já são dela
  guarda(app, troca, entram.map((no) => no.animate(quadros(0), JUNTO)), JUNTO.duration, () => { if (trocas.get(app) === troca) for (const p of fita) p.el.remove(); });
}

// Abrir uma página por cima e voltar, como na pilha de telas de um app. Ao abrir, a nova vem da direita e cobre a anterior, que
// recua um pouco e escurece; ao voltar, a de cima sai pela direita e descobre a de baixo. Quem diz a altura da página é o app,
// em `data-nivel`, na .ob-app: sem ele, ou 0, é a primeira; cada página aberta por cima soma 1.
const PILHA = { duration: 420, easing: JUNTO.easing }, RECUO = 0.3; // o quanto a de baixo recua, em larguras

/** 1 se uma página abriu por cima nestes registros, -1 se voltou, 0 se a altura é a mesma. */
export function subiuNaPilha(app, registros) {
  const r = registros.find((r) => r.target === app && r.attributeName === "data-nivel"); // o primeiro guarda o valor de antes de tudo
  return r ? Math.sign((Number(app.dataset.nivel) || 0) - (Number(r.oldValue) || 0)) : 0;
}

/**
 * `saem` e `entram` são os filhos de `app` que mudaram, com a barra, se ela saiu ou entrou junto. Quem abre ou volta no meio do
 * caminho continua de onde a página está.
 */
export function empilhaPagina(app, abre, registros, saem, entram, copia) {
  const antes = noCaminho(app, false), falta = antes ? faltaEm(antes) : 0;
  const x = antes ? antes.de * falta : 0, sombra = antes ? antes.veu * falta : 0; // onde a página que sai estava, e o quanto escura
  antes?.camada.remove();
  if (!abre && antes?.abre) antes.el.remove(); // a cópia da de baixo dá o lugar à verdadeira

  const barra = [...app.children].find((no) => temBarra(no) && !entram.includes(no)); // a que ficou nas duas páginas
  const el = moldura(app, registros, saem, copia, barra, abre ? null : app.querySelector(':scope > [data-pilha="cima"]')); // a que já ia embora fica por cima
  el.setAttribute("data-pilha", abre ? "baixo" : "cima");
  const poe = (nome, em) => { const c = document.createElement("div"); c.className = "ob-app__" + nome; c.setAttribute("aria-hidden", "true"); c.setAttribute("data-copia", ""); em.append(c); return c; };
  const largura = app.clientWidth * (getComputedStyle(app).direction === "rtl" ? -1 : 1), opcoes = { ...PILHA, fill: "forwards" };
  const quadros = (de, ate) => [{ translate: de * largura + "px 0" }, { translate: ate * largura + "px 0" }];

  const veu = abre ? 0 : 1 - Math.max(0, x), de = abre ? 1 : -RECUO * veu;
  el.animate(quadros(x, abre ? -RECUO : 1), opcoes);
  poe("escuro", el).animate([{ opacity: sombra }, { opacity: +abre }], opcoes);
  // a que entra não tem fundo próprio: por cima, leva um com ela; por baixo, clareia
  const camada = poe(abre ? "fundo" : "escuro", app);
  camada.animate(abre ? quadros(de, 0) : [{ opacity: veu }, { opacity: 0 }], opcoes);
  const andam = entram.map((no) => no.animate(quadros(de, 0), PILHA));
  if (barra) andam.push(barra.animate([{ zIndex: 5 }, { zIndex: 5 }], PILHA)); // não anda: as páginas passam por trás
  guarda(app, { abre, de, veu, el, camada }, andam, PILHA.duration, () => { el.remove(); camada.remove(); });
}
