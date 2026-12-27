// ActionButton: faz uma coisa uma vez e diz, no mesmo lugar, que está feita. Peça da Blipen UI, escrita aqui. Feito, o botão
// afunda e vira a resposta, e ao lado dele se abre o Desfazer.
import { useEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { t, useLocale } from "./i18n.jsx";
import { Desenho, Espera, Gaveta, junta } from "./miudos.jsx";

/** Um botão que vira a resposta do que fez, com volta. */
export function ActionButton({ children, icon = "plus", onAction, onUndo, busyLabel, doneLabel, errorText, defaultDone = false, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [fase, setFase] = useState(defaultDone ? "feito" : "livre"), [erro, setErro] = useState(null), [mexeu, setMexeu] = useState(false);
  const caixa = useRef(null), botao = useRef(null), resposta = useRef(null), desfazer = useRef(null), preso = useRef(false), foca = useRef(false);
  const feito = fase === "feito" || fase === "desfaz";
  // o botão apertado dá lugar a outro: o foco segue para ele, se estava aqui
  useEffect(() => {
    if (!foca.current) return;
    foca.current = false;
    (feito ? desfazer.current ?? resposta.current : botao.current)?.focus({ preventScroll: true });
  }, [feito]);
  const faz = async (acao, indo, depois) => {
    if (preso.current || disabled) return;
    preso.current = true; setMexeu(true); setErro(null); setFase(indo);
    try {
      await acao?.();
      foca.current = Boolean(caixa.current?.contains(document.activeElement));
      setFase(depois);
    } catch (e) {
      setErro((typeof errorText === "function" ? errorText(e) : errorText) ?? t("aui.ask.failed"));
      setFase(indo === "faz" ? "livre" : "feito");
    } finally { preso.current = false; }
  };
  const pronto = doneLabel ?? t("aui.ask.done"), fazendo = busyLabel ?? children, tenta = erro && !feito;
  const rotulo = feito ? pronto : fase === "faz" ? fazendo : tenta ? t("aui.action.retry") : children;
  const conteudo = <span key={feito ? "feito" : fase + Boolean(tenta)} data-entra={mexeu || undefined}>{fase === "faz" ? <Espera /> : <Desenho nome={feito ? "check" : tenta ? "refresh" : icon} />}<span>{rotulo}</span></span>;
  return (
    <div ref={caixa} className={["ob-acao", className].filter(Boolean).join(" ")} style={style}>
      <span className="ob-sr" role="status">{erro ?? (!mexeu ? "" : fase === "faz" ? fazendo : fase === "feito" ? pronto : "")}</span>
      <Gaveta erro={erro}>
        <div className="ob-acao__linha" data-feito={feito || undefined}>
          {feito ? <div ref={resposta} className="ob-acao__peca" data-feito="" tabIndex={-1}>{conteudo}</div>
            : <button {...rest} ref={junta(botao, ref)} type="button" className="ob-acao__peca" disabled={disabled} aria-busy={fase === "faz" || undefined} aria-disabled={fase === "faz" || undefined} onClick={() => faz(onAction, "faz", "feito")}>{conteudo}</button>}
          {onUndo && <div className="ob-acao__desfaz"><div><Button ref={desfazer} variant="secondary" size="lg" loading={fase === "desfaz"} disabled={disabled} onClick={() => faz(onUndo, "desfaz", "livre")}>{t("aui.ask.undo")}</Button></div></div>}
        </div>
      </Gaveta>
    </div>
  );
}
