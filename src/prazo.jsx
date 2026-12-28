// TimedRequest: um pedido que espera resposta, com o prazo em um anel. Peça da Blipen UI, escrita aqui. Respondido, ou com o
// prazo no fim, o mesmo lugar diz como ficou.
import { useEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { classes } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";
import { Desenho, Gaveta } from "./miudos.jsx";

const curto = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

/** Um pedido com prazo e as respostas embaixo. */
export function TimedRequest({ title, text, actions, seconds, left = seconds, urgentAt = 20, onExpire, expiredTitle, expiredText, errorText, titleAs: T = "h2", className, ...rest }) {
  useLocale();
  const [s, setS] = useState(Math.ceil(left)), [feito, setFeito] = useState(null), [indo, setIndo] = useState(null), [erro, setErro] = useState(null), acabou = !feito && !indo && s <= 0, vence = useRef(onExpire), eu = useRef(null), foca = useRef(false);
  useEffect(() => { vence.current = onExpire; });
  useEffect(() => { if (acabou) vence.current?.(); }, [acabou]);
  // conta pelo relógio: com a tela apagada, o navegador atrasa os intervalos
  useEffect(() => {
    setS(Math.max(0, Math.ceil(left)));
    if (feito) return;
    const fim = Date.now() + left * 1000, conta = () => { const r = Math.max(0, Math.ceil((fim - Date.now()) / 1000)); setS(r); if (!r) clearInterval(id); }, id = setInterval(conta, 250);
    return () => clearInterval(id);
  }, [left, Boolean(feito)]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if ((feito || acabou) && foca.current) eu.current.focus({ preventScroll: true }); }, [feito, acabou]);
  const responde = async (a) => {
    if (indo) return;
    setIndo(a.id); setErro(null);
    try { await a.onSelect?.(); foca.current = eu.current?.contains(document.activeElement); setFeito(a); } catch (e) { setErro((typeof errorText === "function" ? errorText(e) : errorText) ?? t("aui.ask.failed")); } finally { setIndo(null); }
  };
  const fim = feito || acabou, pressa = !fim && s <= urgentAt;
  const diz = feito ? { titulo: feito.doneTitle ?? feito.label, texto: feito.doneText } : acabou ? { titulo: expiredTitle ?? t("aui.timed.expired"), texto: expiredText } : { titulo: title, texto: text };
  return (
    <section {...rest} ref={eu} tabIndex={-1} aria-label={rest["aria-label"] ?? (typeof title === "string" ? title : undefined)} className={classes("ob-prazo", className)} data-pressa={pressa || undefined}>
      <div className="ob-prazo__alto" key={fim ? "fim" : "pede"} data-fim={fim ? "" : undefined}>
        {fim ? <span className="ob-prazo__icone"><Desenho nome={feito ? "check" : "history"} size={28} /></span> : (
          <span className="ob-prazo__anel" role="timer" aria-label={t("aui.timed.left", { count: s })}><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" /><circle cx="50" cy="50" r="43" pathLength="1" strokeDasharray={`${Math.min(1, s / seconds).toFixed(4)} 2`} /></svg><b className="ob-num">{curto(s)}</b></span>
        )}
        <T>{diz.titulo}</T>{diz.texto && <p>{diz.texto}</p>}
      </div>
      <span className="ob-sr" role="status">{erro ?? (fim ? [diz.titulo, diz.texto].filter((x) => typeof x === "string").join(". ") : pressa ? t("aui.timed.left", { count: urgentAt }) : "")}</span>
      {!fim && <Gaveta erro={erro}><div className="ob-prazo__acoes">{actions.map((a) => <Button key={a.id} size="lg" variant={a.main ? "primary" : a.danger ? "destructive" : "secondary"} loading={indo === a.id} disabled={Boolean(indo) && indo !== a.id} icon={a.icon && <Desenho nome={a.icon} />} onClick={() => responde(a)}>{a.label}</Button>)}</div></Gaveta>}
    </section>
  );
}
