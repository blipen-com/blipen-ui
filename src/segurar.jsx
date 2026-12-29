// HoldButton: só faz se a pessoa segurar até o fim. Peça da Blipen UI, escrita aqui. O disco corre no sulco com a linha
// laranja atrás, e soltar antes volta tudo. Quem usa o leitor de tela confirma com dois toques.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t, useLocale } from "./i18n.jsx";
import { Desenho, Espera, Gaveta, junta } from "./miudos.jsx";
import { traco } from "./traco.js";

const MENOR = 600, VOLTA = 380; // ms: o mínimo que se segura, e a volta de quem soltou
const TOQUE = 350, DICA = 1800; // ms: até onde é um toque, e quanto a explicação fica
const PEDE = 6000, REPIQUE = 400; // ms: quanto o segundo toque é esperado, e o que ainda é o mesmo toque
const SALTO = 100; // ms: o que um quadro pode somar. Com a página parada pelo navegador, o tempo não corre sozinho até o fim
// o toque que o leitor de tela inventa não tem dedo: chega sem tamanho ou sem pressão
const inventado = (e) => (e.width === 0 && e.height === 0) || (e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse");
const tecla = (e) => e.key === " " || e.key === "Enter";

/** Um botão que confirma ao ser segurado até o fim. */
export function HoldButton({ children, icon = "send", onConfirm, duration = 1300, busyLabel, doneLabel, hintLabel, againLabel, errorText, retryLabel, disabled = false, className, style, ref, ...rest }) {
  useLocale();
  const [fase, setFase] = useState("livre"), [erro, setErro] = useState(null), [dica, setDica] = useState(false), [pede, setPede] = useState(false);
  const no = useRef(null), linha = useRef(null), motor = useRef(null), confirma = useRef(onConfirm);
  const [m] = useState(() => ({ v: 0, quadro: 0, preso: false, ocupado: false, desde: 0, dica: 0, pede: 0, pediu: 0, virtual: false, vivo: true }));
  useEffect(() => { confirma.current = onConfirm; });

  const pinta = (v) => { m.v = v; no.current?.style.setProperty("--v", v.toFixed(4)); motor.current?.vai(v); };
  const corre = (ate, ms, fim) => {
    cancelAnimationFrame(m.quadro);
    const de = m.v;
    let antes = 0, foi = 0;
    const anda = (agora) => {
      foi += antes ? Math.min(SALTO, agora - antes) : 0; antes = agora;
      const u = Math.min(1, foi / Math.max(1, ms));
      pinta(de + (ate - de) * (ate ? u : 1 - (1 - u) ** 3));
      if (u < 1) m.quadro = requestAnimationFrame(anda); else fim?.();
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
      setErro((typeof errorText === "function" ? errorText(e) : errorText) ?? t("aui.ask.failed")); setFase("livre"); corre(0, VOLTA);
    }
  };
  const desce = () => {
    if (disabled || m.ocupado || m.preso) return;
    m.preso = true; m.desde = performance.now(); esquece(); setErro(null); setDica(false); setFase("segura");
    corre(1, Math.max(MENOR, duration) * (1 - m.v), faz);
  };
  const solta = (explica) => {
    if (!m.preso) return;
    m.preso = false; setFase("livre"); corre(0, VOLTA);
    if (explica !== true || performance.now() - m.desde > TOQUE) return;
    setDica(true); clearTimeout(m.dica); m.dica = setTimeout(() => setDica(false), DICA);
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
    const some = () => { if (document.hidden) solta(); }; // outra aba, outro app: ninguém está segurando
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
            onPointerDown={(e) => { if (e.button) return; m.virtual = inventado(e.nativeEvent); if (m.virtual) return; try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* o ponteiro já saiu */ } desce(); }}
            onPointerUp={() => solta(true)} onPointerCancel={solta} onLostPointerCapture={solta} onBlur={() => { solta(); esquece(); }} onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => { if (!tecla(e)) return; e.preventDefault(); if (!e.repeat) desce(); }} onKeyUp={(e) => { if (tecla(e)) { e.preventDefault(); solta(true); } }}
            onClick={clica}
          >
            <span className="ob-prende__texto"><span key={String(fase === "segura" ? "livre" : fase) + pede + dica + Boolean(erro)}>{fase === "feito" && <Desenho nome="check" />}<span>{texto}</span></span></span>
            <span ref={linha} className="ob-prende__linha" aria-hidden="true" />
            <span className="ob-prende__disco" aria-hidden="true">{fase === "faz" ? <Espera /> : <Desenho nome={icon} size={20} />}</span>
          </button>
        </div>
      </Gaveta>
    </div>
  );
}
