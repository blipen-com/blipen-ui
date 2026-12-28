// Trocar de aba troca a página de lugar com a outra: a nova entra pelo lado da aba tocada e a anterior sai pelo outro, no
// mesmo tempo e na mesma curva do sulco da barra (useMarca, em pecas.jsx). Quem chama é o observador de movimento.js.
// As páginas ficam em uma fita: tocar em outra aba no meio do caminho continua de onde a fita está, sem salto.
const JUNTO = { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const BARRA = ".ob-tabbar", HERDA = ["--safe-top", "--safe-bottom", "--topo"];
const fitas = new WeakMap(); // .ob-app → a troca que ainda está no caminho

const temBarra = (no) => no.nodeType === 1 && !no.hasAttribute("data-copia") && (no.matches(BARRA) || Boolean(no.querySelector(BARRA)));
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
 * `saem` e `entram` são os filhos de `app` que mudaram. `copia` faz a cópia sem uso de quem saiu. Os `registros` dizem como a
 * moldura estava antes: quem troca de aba costuma soltar o topo (`data-rolou`) no mesmo instante.
 */
export function trocaPagina(app, lado, registros, saem, entram, copia) {
  const largura = app.clientWidth, antes = fitas.get(app);
  // onde a página que sai estava na tela, e as que ainda iam embora
  const x = antes ? antes.de * (1 - (antes.anda.effect.getComputedTiming().progress ?? 1)) : 0, de = x + lado * largura;
  const fita = [];
  for (const { el, casa } of antes?.fita ?? []) {
    if (el.isConnected && casa !== lado) fita.push({ el, casa: casa - lado });
    else el.remove(); // o lugar dela agora é o da página nova
  }

  // a que sai precisa da mesma moldura para manter o desenho: uma .ob-app vazia, com a cópia dela e o vão da barra
  const el = app.cloneNode(false), estilo = getComputedStyle(app);
  el.removeAttribute("id");
  el.setAttribute("aria-hidden", "true"); el.setAttribute("data-copia", ""); el.inert = true;
  for (const r of registros.filter((r) => r.type === "attributes" && r.target === app).reverse()) { if (r.oldValue === null) el.removeAttribute(r.attributeName); else el.setAttribute(r.attributeName, r.oldValue); }
  for (const nome of HERDA) if (estilo.getPropertyValue(nome)) el.style.setProperty(nome, estilo.getPropertyValue(nome));
  const copias = saem.map(copia), vao = copia([...app.children].find(temBarra));
  vao.style.visibility = "hidden";
  el.append(...copias, vao);
  app.append(el); // no fim, para quem procura a página na .ob-app achar primeiro a verdadeira
  for (const c of copias) c.rolar();
  fita.push({ el, casa: -lado });

  const quadros = (casa) => [{ translate: de + casa * largura + "px 0" }, { translate: casa * largura + "px 0" }];
  for (const p of fita) { for (const a of p.el.getAnimations()) a.cancel(); p.el.animate(quadros(p.casa), { ...JUNTO, fill: "forwards" }); }
  const andam = entram.map((no) => no.animate(quadros(0), JUNTO)), [anda] = andam;
  const esta = { de, anda, fita };
  fitas.set(app, esta);
  const fim = () => { if (fitas.get(app) !== esta) return; fitas.delete(app); for (const p of fita) p.el.remove(); for (const a of andam) a.finish(); };
  anda.onfinish = fim;
  setTimeout(fim, JUNTO.duration * 3); // se o navegador parar a animação, a página chega ao lugar mesmo assim
}
