// LoadMore: o fim de uma lista que vem do servidor em partes. Peça da Blipen UI, escrita aqui. As linhas e a busca são do
// produto; a peça cuida da conta, do botão, da falha, do foco e do que o leitor de tela ouve.
import { useEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";

/** A conta e o botão que busca a próxima parte. */
export function LoadMore({ onMore, hasMore, count, total, label, retryLabel, errorText, countText, addedText, endText, className, ...rest }) {
  useLocale();
  const [buscando, setBuscando] = useState(false), [falha, setFalha] = useState(null), [dito, setDito] = useState("");
  // `antes`: quantas linhas havia no toque, até a chegada das novas ser dita
  const preso = useRef(false), antes = useRef(null), noBotao = useRef(false), fim = useRef(null);
  const busca = async () => {
    if (preso.current) return; // dois toques no mesmo instante: o estado ainda não mudou
    preso.current = true; antes.current = count; setDito(""); setBuscando(true);
    try { await onMore(); setFalha(null); }
    catch (erro) { antes.current = null; setFalha((f) => ({ erro, vez: (f?.vez ?? 0) + 1 })); }
    finally { preso.current = false; setBuscando(false); }
  };
  useEffect(() => { // as linhas podem chegar à tela um pouco depois de a promessa terminar
    if (buscando || antes.current === null) return;
    const novas = count - antes.current;
    if (novas || !hasMore) antes.current = null;
    if (novas > 0) setDito(addedText?.(novas) ?? t("aui.more.added", { count: novas }));
  }, [buscando, count, hasMore]);
  useEffect(() => { // o botão sumiu com o foco nele: quem segue é o fim da lista
    if (hasMore || !noBotao.current) return;
    noBotao.current = false; fim.current?.focus({ preventScroll: true });
  }, [hasMore]);
  const erro = hasMore ? falha : null;
  // um total que não combina com o resto está velho: melhor sem conta do que com uma errada
  const conta = !erro && total != null && (hasMore ? total > count : total === count);
  return (
    <div {...rest} className={["ob-mais", className].filter(Boolean).join(" ")} data-so={(!erro && !conta) || undefined}>
      <span className="ob-sr" role="status">{dito}</span>
      {/* outra falha é outro elemento: a mesma frase é dita de novo */}
      {erro && <p key={erro.vez} role="alert" className="ob-mais__falha"><Desenho nome="alert" size={16} /><span>{(typeof errorText === "function" ? errorText(erro.erro) : errorText) ?? t("aui.more.failed")}</span></p>}
      {(conta || !hasMore) && <p ref={fim} tabIndex={hasMore ? undefined : -1} className={conta ? "ob-mais__conta" : "ob-sr"}>{conta ? countText?.(count, total) ?? t("aui.more.count", { count, total: formatNumber(total) }) : endText ?? t("aui.more.end")}</p>}
      {hasMore && <Button variant="secondary" loading={buscando} onClick={busca} onFocus={() => { noBotao.current = true; }} onBlur={() => { noBotao.current = false; }}>{erro ? retryLabel ?? t("aui.action.retry") : label ?? t("aui.more.show")}</Button>}
    </div>
  );
}
