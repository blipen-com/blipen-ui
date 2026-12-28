// CodeScanner: a janela da câmera que lê um código. Peça da Blipen UI, escrita aqui. A câmera e a leitura são do produto: a
// peça mostra a imagem, diz o que fazer e tem sempre uma saída para quem não consegue ler.
import { useEffect, useRef } from "react";
import { Button } from "@ui/button-clean";
import { classes } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";

/** A câmera em uma janela afundada, com a linha que varre. */
export function CodeScanner({ state = "scanning", stream, children, hint, foundText, onType, typeLabel, onSettings, blockedTitle, blockedText, className, ...rest }) {
  useLocale();
  const video = useRef(null), leu = state === "found";
  useEffect(() => { const v = video.current; if (!v) return; v.srcObject = stream ?? null; return () => { v.srcObject = null; }; }, [stream, state === "blocked"]); // eslint-disable-line react-hooks/exhaustive-deps
  const digita = onType && <Button size={state === "blocked" ? "md" : "sm"} variant="secondary" onClick={onType}>{typeLabel ?? t("aui.scan.type")}</Button>;
  if (state === "blocked") return (
    <div {...rest} className={classes("ob-leitor", className)} data-estado={state}>
      <span className="ob-prazo__icone"><Desenho nome="camera" size={28} /></span>
      <h3>{blockedTitle ?? t("aui.scan.blocked")}</h3><p>{blockedText ?? t(onType ? "aui.scan.blockedType" : "aui.scan.blockedText")}</p>
      {(onSettings || onType) && <div className="ob-leitor__pe">{onSettings && <Button onClick={onSettings}>{t("aui.scan.settings")}</Button>}{digita}</div>}
    </div>
  );
  return (
    <div {...rest} className={classes("ob-leitor", className)} data-estado={state}>
      <div className="ob-leitor__janela">
        <div className="ob-leitor__camera" aria-hidden="true">{children ?? <video ref={video} autoPlay muted playsInline tabIndex={-1} />}</div>
        {leu ? <span className="ob-leitor__ok"><Desenho nome="check" size={30} /></span> : <span className="ob-leitor__varre" aria-hidden="true"><i /></span>}
      </div>
      <p role="status">{leu ? <b>{foundText ?? t("aui.scan.found")}</b> : hint ?? t("aui.scan.hint")}</p>
      {digita && <div className="ob-leitor__pe">{digita}</div>}
    </div>
  );
}
