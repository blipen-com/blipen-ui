// RankBars: quem está na frente. Peça da Blipen UI, escrita aqui. As linhas se ordenam sozinhas e, quando a ordem muda, cada
// uma desliza até o lugar novo. A ordem na página é a mesma que se vê, para o leitor de tela ler certo.
import { useLayoutEffect, useRef } from "react";
import { DURA, useCorre, useLinha } from "./corre.js";
import { t, useLocale } from "./i18n.jsx";
import { ehNumero, numero } from "./medida.js";
import { quieto } from "./movimento.js";

/** Do maior para o menor. Empate fica na ordem em que veio; quem não tem valor vai para o fim. */
export const ordena = (itens) => [...itens].sort((a, b) => (ehNumero(b.value) ? b.value : -Infinity) - (ehNumero(a.value) ? a.value : -Infinity) || 0);

function Linha({ item, topo, primeiro, format }) {
  const barra = useRef(null), tem = ehNumero(item.value), mostra = useCorre(tem ? item.value : null);
  useLinha(barra, tem && topo > 0 ? Math.max(0, item.value / topo) : 0, (el) => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: el.clientHeight / 2 }));
  return (
    <li data-id={item.id} data-primeiro={primeiro || undefined}>
      <span className="ob-ranking__nome">{item.label}</span>
      <span ref={barra} className="ob-ranking__sulco" aria-hidden="true" />
      <b className="ob-ranking__valor">{tem ? format(mostra ?? item.value) : <><span aria-hidden="true">—</span><span className="ob-sr">{t("aui.noValue")}</span></>}</b>
    </li>
  );
}

/** Uma lista de nomes e valores, do maior para o menor, com uma barra em cada um. Só o primeiro é laranja. */
export function RankBars({ items, label, format = numero, className, ...rest }) {
  useLocale();
  const lista = useRef(null), alturas = useRef(new Map()), anda = useRef(new Map());
  const ordem = ordena(items), topo = ehNumero(ordem[0]?.value) ? ordem[0].value : 0, chave = JSON.stringify(ordem.map((x) => x.id));
  useLayoutEffect(() => {
    const antes = alturas.current, depois = new Map();
    for (const li of lista.current.children) {
      const id = li.dataset.id, novo = li.offsetTop;
      depois.set(id, novo);
      if (!antes.has(id) || quieto() || typeof li.animate !== "function") continue;
      // quem ainda estava a caminho parte de onde está
      const resto = parseFloat(getComputedStyle(li).translate.split(" ")[1]) || 0, de = antes.get(id) + resto - novo;
      anda.current.get(id)?.cancel();
      if (Math.abs(de) > 0.5) anda.current.set(id, li.animate([{ translate: `0 ${de}px` }, { translate: "0 0" }], { duration: DURA, easing: "cubic-bezier(0.5, 0, 0.2, 1)" }));
    }
    alturas.current = depois;
  }, [chave]);
  // a altura das linhas muda com a largura da tela: guarda a de agora, para a próxima troca partir do lugar certo
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => { alturas.current = new Map([...lista.current.children].map((li) => [li.dataset.id, li.offsetTop])); });
    ro.observe(lista.current);
    return () => ro.disconnect();
  }, []);
  return (
    <ol {...rest} ref={lista} role="list" aria-label={label} className={["ob-ranking", className].filter(Boolean).join(" ")}>
      {ordem.map((x, i) => <Linha key={x.id} item={x} topo={topo} primeiro={i === 0 && topo > 0} format={format} />)}
    </ol>
  );
}
