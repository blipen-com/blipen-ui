// CallPanel: uma chamada, do toque ao fim. Peça da Blipen UI, escrita aqui. A ligação é do produto; a peça mostra em que pé
// ela está, conta o tempo e oferece os botões de cada momento.
import { useEffect, useRef, useState } from "react";
import { Redondo, classes } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";

const ondas = <span className="ob-chamada__ondas" aria-hidden="true"><i /><i /><i /></span>;
/** 75 segundos são "01:15"; passada uma hora, "1:00:15". */
export const relogio = (s) => [s >= 3600 && Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].filter((x) => x !== false).map((x, i, l) => (i || l.length === 2 ? String(x).padStart(2, "0") : x)).join(":");
const ms = (d) => (d == null ? null : Number(d));

const Acao = ({ rotulo, nome = rotulo, icone, grande, tom, ...r }) => <div className="ob-chamada__acao"><Redondo rotulo={nome} tom={tom} data-grande={grande || undefined} {...r}><Desenho nome={icone} size={grande ? 28 : 24} /></Redondo><span aria-hidden="true">{rotulo}</span></div>;

/** Chamada recebida, em andamento ou encerrada. */
export function CallPanel({ state, name, detail, icon = "person", picture, startedAt, onAnswer, onDecline, onHangUp, muted = false, onMutedChange, speaker = false, onSpeakerChange, footer, titleAs: T = "h2", className, ...rest }) {
  useLocale();
  const [s, setS] = useState(0), [toca, setToca] = useState(null), relogios = useRef(0), falando = state === "talking", tocando = state === "ringing", viva = falando || tocando;
  const desde = ms(startedAt);
  useEffect(() => {
    if (tocando) setS(0);
    if (!falando) return;
    const de = desde ?? Date.now(), conta = () => setS(Math.max(0, Math.floor((Date.now() - de) / 1000)));
    conta();
    const id = setInterval(conta, 500);
    return () => clearInterval(id);
  }, [falando, tocando, desde]);
  // o botão fica afundado até a chamada mudar de fase
  useEffect(() => { setToca(null); return () => clearTimeout(relogios.current); }, [state]);
  const aperta = (qual, faz) => ({ "data-toca": toca === qual || undefined, onClick: async () => { if (toca === qual) return; setToca(qual); try { await faz?.(); } finally { relogios.current = setTimeout(() => setToca(null), 600); } } });
  return (
    <section {...rest} aria-label={rest["aria-label"] ?? name} className={classes("ob-chamada", className)} data-fase={state} data-tocou={toca || undefined}>
      <div className="ob-chamada__quem">
        {detail && <small>{detail}</small>}<T>{name}</T>
        <p><span role="status">{t("aui.call." + state)}</span>{(falando || (state === "ended" && s > 0)) && <span className="ob-num" role="timer"> · {relogio(s)}</span>}</p>
      </div>
      <div className="ob-chamada__meio"><span className="ob-chamada__foto" key={viva ? "viva" : "fim"}>{viva && ondas}{viva ? picture ?? <Desenho nome={icon} size={40} /> : <Desenho nome="phone-off" size={40} />}</span></div>
      <div className="ob-chamada__pe" key={viva ? state : "fim"}>
        {tocando ? <><Acao rotulo={t("aui.call.decline")} icone="phone-off" grande tom="ruim" {...aperta("nao", onDecline)} /><Acao rotulo={t("aui.call.answer")} icone="phone" grande tom="bom" {...aperta("sim", onAnswer)} /></>
          : falando ? <>
            {onMutedChange && <Acao rotulo={t(muted ? "aui.call.muted" : "aui.call.mic")} nome={t("aui.call.mute")} icone="mic" aria-pressed={muted} data-riscado={muted || undefined} onClick={() => onMutedChange(!muted)} />}
            <Acao rotulo={t("aui.call.hangUp")} icone="phone-off" grande tom="ruim" {...aperta("fim", onHangUp)} />
            {onSpeakerChange && <Acao rotulo={t("aui.call.speaker")} icone={speaker ? "volume" : "volume-off"} aria-pressed={speaker} onClick={() => onSpeakerChange(!speaker)} />}
          </> : footer}
      </div>
    </section>
  );
}
