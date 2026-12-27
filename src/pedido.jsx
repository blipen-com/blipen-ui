// AskBar: pedir com as próprias palavras. Peça da Blipen UI, escrita aqui. Quem entende o pedido é o produto, em `onAsk`; a
// peça cuida do campo, da espera e da regra: nada muda antes de a pessoa ver o que vai mudar e aplicar.
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { useLinha } from "./corre.js";
import { t, useLocale } from "./i18n.jsx";
import { ICONS } from "./icons.jsx";

const Desenho = ({ nome }) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[nome]()}</svg>;
function Espera() {
  const anel = useRef(null);
  useLinha(anel, "espera", () => ({ raio: 6.5, grosso: 2, centro: 9 }));
  return <span className="ob-giro" aria-hidden="true"><span ref={anel} className="ob-anel" style={{ "--anel": "18px" }} /></span>;
}
const junta = (...refs) => (el) => refs.forEach((r) => { if (typeof r === "function") r(el); else if (r) r.current = el; });

/** Um campo para pedir com as próprias palavras. O que o pedido muda aparece antes, para aplicar ou descartar. */
export function AskBar({ onAsk, onApply, onUndo, onDiscard, suggestions = [], value, defaultValue = "", onChange, label, placeholder, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [dentro, setDentro] = useState(defaultValue), texto = value ?? dentro;
  const [fase, setFase] = useState("livre"), [resposta, setResposta] = useState(null), [ocupado, setOcupado] = useState(false), [falhou, setFalhou] = useState(false);
  const campo = useRef(null), envio = useRef(null), desfazer = useRef(null), corrente = useRef(null), foca = useRef(null), id = useId();
  const escreve = (v) => { if (value === undefined) setDentro(v); onChange?.(v); };
  const para = () => { corrente.current?.abort(); corrente.current = null; };
  const vai = (f, r = null) => { setFase(f); setResposta(r); setFalhou(false); };
  useEffect(() => para, []);
  // o botão apertado some junto com a etapa: o foco vai para o lugar que a continua
  useEffect(() => { foca.current?.current?.focus({ preventScroll: true }); foca.current = null; }, [fase]);

  const pede = async (pedido) => {
    if (!pedido.trim() || ocupado) return;
    para();
    const meu = (corrente.current = new AbortController());
    vai("pensa");
    try {
      const r = await onAsk(pedido.trim(), { signal: meu.signal });
      if (meu.signal.aborted) return;
      if (typeof r === "string") vai("texto", { answer: r }); else if (r?.changes?.length) vai("confere", r); else vai("texto", { answer: r?.answer ?? t("aui.ask.nothing") });
    } catch {
      if (!meu.signal.aborted) vai("texto", { answer: t("aui.ask.failed") });
    }
  };
  // aplicar e desfazer podem demorar ou falhar; se falharem, a etapa continua aberta para tentar de novo
  const faz = async (acao, depois) => {
    if (ocupado) return;
    setOcupado(true); setFalhou(false);
    try { await acao?.(resposta); depois(); } catch { setFalhou(true); } finally { setOcupado(false); }
  };
  const aplica = () => faz(onApply, () => { foca.current = onUndo ? desfazer : campo; escreve(""); vai("feito", resposta); });
  const desfaz = () => faz(onUndo, () => { foca.current = campo; vai("livre"); });
  const descarta = () => { if (ocupado) return; foca.current = campo; onDiscard?.(resposta); vai("livre"); };
  const aoTeclar = (e) => {
    if (e.key !== "Escape" || (fase !== "pensa" && fase !== "confere") || ocupado) return;
    e.preventDefault(); e.stopPropagation();
    if (fase === "confere") descarta(); else { para(); vai("livre"); }
  };

  const mudas = resposta?.changes ?? [], pronto = resposta?.done ?? t("aui.ask.done"), semTexto = disabled || !texto.trim() || fase === "pensa";
  const dito = falhou ? t("aui.ask.failed") : fase === "pensa" ? t("aui.ask.thinking") : fase === "texto" ? resposta.answer : fase === "feito" ? pronto
    : fase === "confere" ? [t("aui.ask.review"), ...mudas.map((m) => `${m.label}: ${m.from != null ? m.from + " " + t("aui.ask.becomes") + " " : ""}${m.to}`)].join(". ") : "";
  return (
    <div className={["ob-pede", className].filter(Boolean).join(" ")} style={style} onKeyDown={aoTeclar}>
      <span className="ob-sr" role="status">{dito}</span>
      {fase === "confere" && (
        <div className="ob-pede__muda" role="group" aria-labelledby={id}>
          <h3 id={id}>{t("aui.ask.review")}</h3>
          <dl>{mudas.map((m, i) => <div key={m.id ?? i}><dt>{m.label}</dt><dd>{m.from != null && <><s>{m.from}</s><span className="ob-sr"> {t("aui.ask.becomes")} </span></>}{m.to}</dd></div>)}</dl>
          {falhou && <p>{t("aui.ask.failed")}</p>}
          <div className="ob-pede__botoes"><Button size="md" loading={ocupado} onClick={aplica}>{t("aui.ask.apply")}</Button><Button size="md" variant="ghost" onClick={descarta}>{t("aui.ask.discard")}</Button></div>
        </div>
      )}
      {(fase === "texto" || fase === "feito") && (
        <div className="ob-pede__resposta">
          <p>{falhou ? t("aui.ask.failed") : fase === "feito" ? pronto : resposta.answer}</p>
          {fase === "feito" && onUndo && <Button ref={desfazer} size="sm" variant="secondary" loading={ocupado} onClick={desfaz}>{t("aui.ask.undo")}</Button>}
        </div>
      )}
      <form className="ob-pede__campo" onSubmit={(e) => { e.preventDefault(); if (!semTexto) pede(texto); }}>
        <Desenho nome="wand" />
        <input {...rest} disabled={disabled} ref={junta(campo, ref)} type="text" autoComplete="off" enterKeyHint="send" aria-label={label ?? t("aui.ask.label")} placeholder={placeholder ?? t("aui.ask.placeholder")} value={texto} onChange={(e) => escreve(e.target.value)} />
        <button ref={envio} type="submit" className="ob-pede__envia" aria-label={t("aui.ask.send")} aria-disabled={semTexto || undefined}>{fase === "pensa" ? <Espera /> : <Desenho nome="arrow-right" />}</button>
      </form>
      {suggestions.length > 0 && fase !== "confere" && (
        <div className="ob-pede__ideias">{suggestions.map((s) => <Button key={s} size="sm" variant="secondary" disabled={disabled} onClick={() => { envio.current.focus({ preventScroll: true }); escreve(s); pede(s); }}>{s}</Button>)}</div>
      )}
    </div>
  );
}
