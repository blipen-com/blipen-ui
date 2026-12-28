// ColorPicker: uma cor qualquer, em uma roda, com a claridade embaixo. Peça da Blipen UI, escrita aqui. A força da cor é
// sempre a mesma, para toda escolha combinar com as outras da tela. O ícone por cima fica escuro ou branco, o que se ler melhor.
import { useRef, useState } from "react";
import { classes, gira, limita, useValor } from "./gesto.jsx";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { Desenho } from "./miudos.jsx";

const FORCA = 72, ESCURA = 35, CLARA = 80;
const matiz = (h, l) => `hsl(${h} ${FORCA}% ${l}%)`;
/** A cor escrita: matiz de 0 a 359 e claridade em porcentagem. */
export function escreveCor(h, l) {
  const a = (FORCA / 100) * Math.min(l / 100, 1 - l / 100), f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); };
  return ("#" + f(0) + f(8) + f(4)).toUpperCase();
}
/** O matiz e a claridade mais próximos de "#4BC87A"; null se não for uma cor escrita assim. */
export function leCor(hex) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex ?? "");
  if (!m) return null;
  const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16) / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const h = !d ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: gira(Math.round(h * 60), 360), l: limita(Math.round(((max + min) / 2) * 100), ESCURA, CLARA) };
}
/** Sobre esta cor, o que se lê melhor é o branco? */
export function pedeBranco(hex) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex ?? "");
  if (!m) return false;
  const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)), luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luz + 0.05) > (luz + 0.05) / 0.0617; // 0,0617: a tinta escura (color-on-primary), mais 0,05
}
const arrasta = (pega, vai) => ({ onPointerDown: (e) => { if (e.button) return; e.preventDefault(); pega.current = true; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.querySelector('[role="slider"]').focus({ preventScroll: true }); vai(e); }, onPointerMove: (e) => { if (pega.current) vai(e); }, onPointerUp: () => { pega.current = false; }, onPointerCancel: () => { pega.current = false; } });
const seta = (e, muda) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 6, PageDown: -6 }[e.key]; if (d) { e.preventDefault(); muda(d); } };

/** Uma roda com todas as cores e uma faixa de claridade. */
export function ColorPicker({ value, defaultValue = "#4BC87A", onChange, label, icon, disabled = false, className, ...rest }) {
  useLocale();
  const [cor, setCor] = useValor(value, defaultValue, onChange), [hl, setHl] = useState(() => leCor(cor) ?? leCor("#4BC87A")), escrita = (cor ?? "").toUpperCase(), roda = useRef(false), faixa = useRef(false);
  // o arredondamento da cor escrita perderia o matiz: só relê quando ela vem de fora
  const [lida, setLida] = useState(escrita);
  if (lida !== escrita) { setLida(escrita); if (escreveCor(hl.h, hl.l) !== escrita) setHl(leCor(cor) ?? hl); }
  const { h, l } = hl, a = (h * Math.PI) / 180, nome = t("aui.color.names").split(",")[Math.round(h / 30) % 12];
  const poe = (novo) => { const x = { ...hl, ...novo }; if (x.h === h && x.l === l) return; setHl(x); setCor(escreveCor(x.h, x.l)); };
  const gira1 = (e) => { const r = e.currentTarget.getBoundingClientRect(); poe({ h: gira(Math.round((Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180) / Math.PI), 360) }); };
  const corre = (e) => { const r = e.currentTarget.getBoundingClientRect(); poe({ l: Math.round(ESCURA + limita((e.clientX - r.left - 16) / (r.width - 32), 0, 1) * (CLARA - ESCURA)) }); };
  const bola = { role: "slider", tabIndex: disabled ? -1 : 0, "aria-disabled": disabled || undefined }, casas = (x) => Math.round(x * 100) / 100, parte = (l - ESCURA) / (CLARA - ESCURA), miolo = escreveCor(h, l) === escrita || !leCor(cor) ? matiz(h, l) : cor;
  return (
    <div {...rest} role="group" aria-label={label ?? t("aui.color.label")} aria-disabled={disabled || undefined} className={classes("ob-cor", className)}>
      <div className="ob-cor__roda" {...(disabled ? {} : arrasta(roda, gira1))}>
        <span className="ob-cor__anel" aria-hidden="true" /><span className="ob-cor__meio" data-branco={pedeBranco(leCor(cor) ? cor : escreveCor(h, l)) || undefined} style={{ background: miolo }}><Desenho nome={icon} size={34} /></span>
        <span {...bola} className="ob-cor__bola" aria-label={t("aui.color.hue")} aria-valuemin={0} aria-valuemax={359} aria-valuenow={h} aria-valuetext={`${nome}, ${escrita}`} style={{ left: casas(50 + 42 * Math.sin(a)) + "%", top: casas(50 - 42 * Math.cos(a)) + "%", "--c": matiz(h, l) }} onKeyDown={(e) => { if (!disabled) seta(e, (d) => poe({ h: gira(h + d * 5, 360) })); }} />
      </div>
      <div className="ob-cor__faixa" {...(disabled ? {} : arrasta(faixa, corre))}>
        <i style={{ background: `linear-gradient(90deg, ${matiz(h, ESCURA)}, ${matiz(h, CLARA)})` }} aria-hidden="true" />
        <span {...bola} className="ob-cor__bola" aria-label={t("aui.color.light")} aria-valuemin={ESCURA} aria-valuemax={CLARA} aria-valuenow={l} aria-valuetext={formatNumber(l / 100, { style: "percent" })} style={{ left: `calc(16px + (100% - 32px) * ${casas(parte)})`, "--c": matiz(h, l) }} onKeyDown={(e) => { if (!disabled) seta(e, (d) => poe({ l: limita(l + d * 2, ESCURA, CLARA) })); }} />
      </div>
      <b className="ob-num" aria-hidden="true">{escrita}</b>
    </div>
  );
}
