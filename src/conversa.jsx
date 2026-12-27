// Conversation: as mensagens trocadas, com o campo embaixo. Peça da Blipen UI, escrita aqui. As mensagens são do produto; a
// peça cuida do lugar de cada uma, da rolagem, da espera e do campo.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@ui/button-clean";
import { t, useLocale } from "./i18n.jsx";
import { Envia, Gaveta, junta } from "./miudos.jsx";
import { quieto } from "./movimento.js";

function Balao({ de, quem, nova, children }) {
  const [entra] = useState(nova); // as que já estavam na abertura não se movem
  return <div className="ob-conversa__balao" data-de={de} data-entra={entra || undefined}><span className="ob-sr">{quem} </span>{children}</div>;
}

/** Uma conversa em balões: o que a pessoa disse fica no fundo, à direita; a resposta, em relevo, à esquerda. */
export function Conversation({ messages, onSend, waiting = false, theirName, label, suggestions = [], onDictate, dictating = false, value, defaultValue = "", onChange, placeholder, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [dentro, setDentro] = useState(defaultValue), texto = value ?? dentro, atual = useRef(texto);
  const [ocupado, setOcupado] = useState(false), [falhou, setFalhou] = useState(false), [pronta, setPronta] = useState(false);
  const rola = useRef(null), campo = useRef(null), envio = useRef(null), preso = useRef(false), colado = useRef(true), topo = useRef(0), antes = useRef(null);
  useEffect(() => { atual.current = texto; });
  useEffect(() => setPronta(true), []);
  const escreve = (v) => { atual.current = v; if (value === undefined) setDentro(v); onChange?.(v); };

  // Fica no fim enquanto a pessoa estiver no fim. Se ela subiu para reler, só a mensagem dela mesma a traz de volta.
  const ultima = messages.at(-1), marca = messages.length + "|" + (ultima?.id ?? "") + "|" + waiting;
  useLayoutEffect(() => {
    const el = rola.current, nova = antes.current !== null && antes.current !== marca, minha = nova && ultima?.from === "me" && antes.current.split("|")[1] !== String(ultima.id);
    if (colado.current || minha) { colado.current = true; el.scrollTo({ top: el.scrollHeight, behavior: nova && !quieto() ? "smooth" : "auto" }); }
    antes.current = marca;
  });
  const aoRolar = (e) => {
    const el = e.currentTarget, noFim = el.scrollHeight - el.clientHeight - el.scrollTop < 24;
    if (noFim) colado.current = true; else if (el.scrollTop < topo.current) colado.current = false;
    topo.current = el.scrollTop;
  };

  // se o envio falhar, o texto volta para o campo, antes do que já tiver sido escrito depois
  const envia = async (mensagem) => {
    const vai = mensagem.trim();
    if (!vai || preso.current || disabled) return;
    preso.current = true; setFalhou(false); escreve("");
    try {
      const r = onSend(vai);
      if (typeof r?.then === "function") { setOcupado(true); await r; }
    } catch { escreve([vai, atual.current].filter(Boolean).join(" ")); setFalhou(true); } finally { preso.current = false; setOcupado(false); }
  };
  const vazio = !texto.trim();
  return (
    <div className={["ob-conversa", className].filter(Boolean).join(" ")} style={style}>
      <div ref={rola} className="ob-conversa__rola" role="log" aria-label={label ?? t("aui.chat.label")} tabIndex={0} onScroll={aoRolar}>
        {messages.map((m) => <Balao key={m.id} de={m.from} nova={pronta} quem={m.from === "me" ? t("aui.chat.mine") : theirName ? theirName + ":" : t("aui.chat.theirs")}>{m.text}</Balao>)}
        {waiting && <div className="ob-conversa__balao" data-de="them" data-entra={pronta || undefined}><span className="ob-sr">{t("aui.chat.waiting")}</span><span className="ob-conversa__espera" aria-hidden="true"><i /><i /><i /></span></div>}
      </div>
      <span className="ob-sr" role="status">{falhou ? t("aui.chat.failed") : ""}</span>
      <Gaveta erro={falhou ? t("aui.chat.failed") : null}>
        <form className="ob-pede__campo ob-conversa__campo" onSubmit={(e) => { e.preventDefault(); if (vazio) return; envia(texto); campo.current.focus({ preventScroll: true }); }}>
          <input {...rest} disabled={disabled} ref={junta(campo, ref)} type="text" autoComplete="off" enterKeyHint="send" aria-invalid={falhou || undefined} aria-label={t("aui.chat.message")} placeholder={placeholder ?? t("aui.chat.placeholder")} value={texto} onChange={(e) => { setFalhou(false); escreve(e.target.value); }} />
          <Envia botao={envio} rotulo={t("aui.chat.send")} vazio={vazio} parado={disabled || vazio || ocupado} espera={ocupado} onDictate={onDictate} dictating={dictating} disabled={disabled} />
        </form>
      </Gaveta>
      {suggestions.length > 0 && (
        <div className="ob-pede__ideias">{suggestions.map((s) => <Button key={s} size="sm" variant="secondary" disabled={disabled} onClick={() => { envio.current.focus({ preventScroll: true }); envia(s); }}>{s}</Button>)}</div>
      )}
    </div>
  );
}
