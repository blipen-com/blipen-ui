// Receipt: o comprovante, em um papel que sai da fenda. Peça da Blipen UI, escrita aqui. Diz como ficou, quanto e para quem,
// com os dados embaixo; o que não deu certo se tenta de novo ali mesmo.
import { useEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { classes } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";

const ESTADOS = ["done", "pending", "failed"];

/** O comprovante de uma operação, em três estados. */
export function Receipt({ status = "done", statusLabel, title, detail, rows = [], copyable = true, onRetry, actions, className, ...rest }) {
  useLocale();
  const estado = ESTADOS.includes(status) ? status : "done", diz = statusLabel ?? t("aui.receipt." + estado);
  const [copiou, setCopiou] = useState(null), [tenta, setTenta] = useState(false), [dito, setDito] = useState(""), relogio = useRef(0), antes = useRef(estado), vivo = useRef(true);
  useEffect(() => { vivo.current = true; return () => { vivo.current = false; clearTimeout(relogio.current); }; }, []);
  useEffect(() => { if (antes.current !== estado) { antes.current = estado; setCopiou(null); setDito([diz, title].join(": ")); } }, [estado]); // eslint-disable-line react-hooks/exhaustive-deps
  const copia = async () => {
    let foi = true;
    try { await navigator.clipboard.writeText([`${diz}: ${title}`, detail, ...rows.map((r) => `${r.label}: ${r.value}`)].filter(Boolean).join("\n")); } catch { foi = false; }
    if (!vivo.current) return;
    setCopiou(foi); setDito(t(foi ? "aui.copied" : "aui.receipt.copyFailed")); clearTimeout(relogio.current); relogio.current = setTimeout(() => { setCopiou(null); setDito(""); }, 1800);
  };
  const denovo = async () => {
    if (tenta) return;
    setTenta(true); setDito("");
    try { await onRetry(); } catch { if (vivo.current) setDito([diz, title].join(": ")); } finally { if (vivo.current) setTenta(false); }
  };
  const falhou = estado === "failed";
  return (
    <section aria-label={t("aui.receipt.label")} {...rest} className={classes("ob-recibo", className)} data-estado={estado}>
      <span className="ob-sr" role="status">{dito}</span>
      <div className="ob-recibo__fenda"><div className="ob-recibo__sai">
        <div className="ob-recibo__papel" key={estado}><div>
          <div className="ob-recibo__alto"><span>{diz}</span><strong>{title}</strong>{detail && <p>{detail}</p>}</div>
          {rows.length > 0 && <dl>{rows.map((r) => <div key={r.id ?? r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>}
        </div></div>
      </div></div>
      {((falhou ? onRetry : copyable) || actions) && (
        <div className="ob-recibo__pe">
          {falhou ? onRetry && <Button size="sm" variant="secondary" icon={<Desenho nome="refresh" size={14} />} loading={tenta} onClick={denovo}>{t("aui.action.retry")}</Button>
            : copyable && <Button size="sm" variant="secondary" icon={<Desenho nome={copiou ? "check" : "copy"} size={14} />} onClick={copia}>{copiou === null ? t("aui.receipt.copy") : t(copiou ? "aui.copied" : "aui.receipt.copyFailed")}</Button>}
          {actions}
        </div>
      )}
    </section>
  );
}
