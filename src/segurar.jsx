// HoldButton: só faz se a pessoa arrastar o disco até o fim. Peça da Blipen UI, escrita aqui. O disco segue o dedo no sulco,
// com a linha laranja atrás, e soltar antes volta tudo. Quem usa o teclado ou o leitor de tela confirma com dois toques.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t, useLocale } from "./i18n.jsx";
import { Desenho, Espera, Gaveta, junta } from "./miudos.jsx";
import { traco } from "./traco.js";

const VOLTA = 380; // ms: a volta de quem soltou
const TOQUE = 8, FOLGA = 4; // px: até onde o dedo anda e ainda é um toque, e a que distância do fim já é o fim
const DICA = 1800; // ms: quanto a explicação fica
const PEDE = 6000, REPIQUE = 400; // ms: quanto o segundo toque é esperado, e o que ainda é o mesmo toque
// o toque que o leitor de tela inventa não tem dedo: chega sem tamanho ou sem pressão
const inventado = (e) => (e.width === 0 && e.height === 0) || (e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse");
const tecla = (e) => e.key === " " || e.key === "Enter";

/** Um botão que confirma quando o disco é arrastado até o fim. */
export function HoldButton({ children, icon = "send", onConfirm, busyLabel, doneLabel, hintLabel, againLabel, errorText, retryLabel, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [fase, setFase] = useState("livre"), [erro, setErro] = useState(null), [dica, setDica] = useState(false), [pede, setPede] = useState(false);
  const no = useRef(null), linha = useRef(null), disco = useRef(null), motor = useRef(null), confirma = useRef(onConfirm);
  const [m] = useState(() => ({ v: 0, quadro: 0, preso: false, ocupado: false, dedo: null, dica: 0, pede: 0, pediu: 0, virtual: false, vivo: true }));
  useEffect(() => { confirma.current = onConfirm; });

  const pinta = (v) => { m.v = v; no.current?.style.setProperty("--v", v.toFixed(4)); motor.current?.vai(v); };
  const volta = () => {
    cancelAnimationFrame(m.quadro);
    const de = m.v;
    let desde = 0;
    const anda = (agora) => {
      desde ||= agora;
      const u = Math.min(1, (agora - desde) / VOLTA);
      pinta(de * (1 - u) ** 3);
      if (u < 1) m.quadro = requestAnimationFrame(anda);
    };
    m.quadro = requestAnimationFrame(anda);
  };
  const esquece = () => { clearTimeout(m.pede); setPede(false); };
  const faz = async () => {
    m.preso = false; m.ocupado = true; pinta(1); esquece(); setErro(null); setDica(false); setFase("faz");
    try {
      await confirma.current?.();
      if (m.vivo) setFase("feito"); // fica ocupado: o que foi confirmado não se confirma de novo
    } catch (e) {
      m.ocupado = false;
      if (!m.vivo) return;
      setErro((typeof errorText === "function" ? errorText(e) : errorText) ?? t("aui.ask.failed")); setFase("livre"); volta();
    }
  };
  // só o disco se arrasta: o dedo no resto do sulco não o move
  const desce = (e) => {
    if (disabled || m.ocupado || m.preso) return;
    const b = no.current.getBoundingClientRect(), d = disco.current.getBoundingClientRect(), margem = d.top - b.top;
    m.dedo = { id: e.pointerId, x: e.clientX, de: m.v, curso: Math.max(1, b.width - d.width - 2 * margem), lado: getComputedStyle(no.current).direction === "rtl" ? -1 : 1, foi: 0 };
    if (Math.abs(e.clientX - d.left - d.width / 2) > d.width / 2 + margem) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* o ponteiro já saiu */ }
    cancelAnimationFrame(m.quadro);
    m.preso = true; esquece(); setErro(null); setDica(false); setFase("arrasta");
  };
  const leva = (e) => {
    const q = m.dedo;
    if (q?.id !== e.pointerId) return;
    const foi = (e.clientX - q.x) * q.lado, x = q.de * q.curso + foi;
    q.foi = Math.max(q.foi, Math.abs(foi));
    if (!m.preso) return;
    if (x >= q.curso - FOLGA) faz(); else pinta(Math.max(0, x / q.curso));
  };
  const solta = (e) => {
    const q = m.dedo;
    if (e?.pointerId !== undefined && q?.id !== e.pointerId) return; // outro dedo
    m.dedo = null;
    if (m.preso) { m.preso = false; setFase("livre"); volta(); }
    if (e?.type !== "pointerup" || disabled || m.ocupado || q.foi > TOQUE) return;
    esquece(); setErro(null); setDica(true); clearTimeout(m.dica); m.dica = setTimeout(() => setDica(false), DICA);
  };
  const clica = (e) => {
    const semDedo = m.virtual || e.detail === 0;
    m.virtual = false;
    if (!semDedo || disabled || m.ocupado || m.preso) return;
    if (!pede) { m.pediu = performance.now(); setErro(null); setPede(true); clearTimeout(m.pede); m.pede = setTimeout(() => setPede(false), PEDE); }
    else if (performance.now() - m.pediu > REPIQUE) faz();
  };

  useLayoutEffect(() => {
    const el = linha.current, x = (motor.current = traco([el], () => ({ comprimento: el.clientWidth, alto: el.clientHeight, grosso: 4, borda: 2 }), { direto: true, prende: true })), ro = new ResizeObserver(() => x.desenha());
    ro.observe(el);
    return () => { ro.disconnect(); x.fim(); motor.current = null; };
  }, []);
  useEffect(() => {
    m.vivo = true;
    const some = () => { if (document.hidden) solta(); }; // outra aba, outro app: ninguém está arrastando
    document.addEventListener("visibilitychange", some);
    return () => { m.vivo = false; m.preso = false; document.removeEventListener("visibilitychange", some); cancelAnimationFrame(m.quadro); clearTimeout(m.dica); clearTimeout(m.pede); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (disabled) { solta(); esquece(); } }, [disabled]); // eslint-disable-line react-hooks/exhaustive-deps

  const pronto = doneLabel ?? t("aui.ask.done"), indo = busyLabel ?? t("aui.hold.busy"), explica = hintLabel ?? t("aui.hold.hint"), denovo = againLabel ?? t("aui.hold.again");
  const texto = fase === "feito" ? pronto : fase === "faz" ? indo : pede ? denovo : dica ? explica : erro ? retryLabel ?? t("aui.hold.retry") : children;
  return (
    <div className={["ob-prende", className].filter(Boolean).join(" ")} style={style}>
      <span className="ob-sr" role="status">{erro ?? (fase === "feito" ? pronto : fase === "faz" ? indo : pede ? denovo : dica ? explica : "")}</span>
      <Gaveta erro={erro}>
        <div className="ob-prende__tampa">
          <button
            {...rest} ref={junta(no, ref)} type="button" className="ob-prende__botao" data-fase={fase} disabled={disabled} aria-busy={fase === "faz" || undefined} aria-disabled={fase === "faz" || fase === "feito" || undefined}
            onPointerDown={(e) => { if (e.button) return; m.virtual = inventado(e.nativeEvent); if (!m.virtual) desce(e); }}
            onPointerMove={leva} onPointerUp={solta} onPointerCancel={solta} onLostPointerCapture={solta} onBlur={() => { solta(); esquece(); }} onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => { if (e.repeat && tecla(e)) e.preventDefault(); /* a tecla presa não vale por dois toques */ }}
            onClick={clica}
          >
            <span className="ob-prende__texto"><span key={String(fase === "arrasta" ? "livre" : fase) + pede + dica + Boolean(erro)}>{fase === "feito" && <Desenho nome="check" />}<span>{texto}</span></span></span>
            <span ref={linha} className="ob-prende__linha" aria-hidden="true" />
            <span ref={disco} className="ob-prende__disco" aria-hidden="true">{fase === "faz" ? <Espera /> : <Desenho nome={icon} size={20} />}</span>
          </button>
        </div>
      </Gaveta>
    </div>
  );
}
