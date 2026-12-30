// ScrollRuler: em que ponto de uma lista longa a pessoa está, e o jeito de ir depressa a outro. Peça da Blipen UI, escrita aqui.
// Uma régua de riscos do lado da lista: a lista rola, o risco laranja anda; arrastar a régua rola a lista.
import { useImperativeHandle, useLayoutEffect, useRef, useState } from "react";

const PASSO = 11;  // px de um risco ao outro
const FOLGA = 14;  // px antes do primeiro risco e depois do último: o dedo pega um pouco além da ponta
const TELAS = 2;   // com menos que isto para rolar, a régua não aparece
const prende = (n) => Math.min(1, Math.max(0, n));

/** A régua de rolagem de uma lista longa. `target` é a área que rola. */
export function ScrollRuler({ target, label, tip, className, style, ref, ...resto }) {
  const no = useRef(null), dica = useRef(null), mao = useRef(false), [alto, setAlto] = useState(0);
  const quantos = alto > 0 ? Math.floor(alto / PASSO) + 1 : 0, ultimo = Math.max(1, quantos - 1);
  useImperativeHandle(ref, () => no.current);

  const desenha = () => {
    const area = target.current, regua = no.current;
    if (!area || !regua) return;
    const sobra = area.scrollHeight - area.clientHeight, parte = sobra > 0 ? prende(area.scrollTop / sobra) : 0;
    const aqui = Math.round(parte * ultimo), texto = tip?.(parte) ?? "";
    regua.toggleAttribute("data-curta", area.scrollHeight < TELAS * area.clientHeight);
    regua.setAttribute("aria-valuenow", String(Math.round(parte * 100)));
    regua.setAttribute("aria-valuetext", texto || Math.round(parte * 100) + "%");
    regua.style.setProperty("--aqui", (FOLGA + (aqui * alto) / ultimo).toFixed(2) + "px");
    if (dica.current && dica.current.textContent !== texto) dica.current.textContent = texto;
    regua.querySelectorAll(".ob-rolagem__risco").forEach((r, i) => { r.toggleAttribute("data-cheio", i < aqui); r.toggleAttribute("data-aqui", i === aqui); });
  };
  const agora = useRef(desenha);
  useLayoutEffect(() => { agora.current = desenha; desenha(); });
  useLayoutEffect(() => {
    const area = target.current, regua = no.current;
    if (!area) return;
    const vai = () => agora.current(), mede = new ResizeObserver(() => { setAlto(Math.max(0, regua.clientHeight - 2 * FOLGA)); vai(); });
    // a lista cresce por dentro: quem muda de tamanho são os filhos dela
    const olha = () => { for (const f of area.children) mede.observe(f); }, filhos = new MutationObserver(() => { olha(); vai(); });
    mede.observe(regua); mede.observe(area); olha(); filhos.observe(area, { childList: true });
    // a roda em cima da régua rola a lista; no fim dela, a página
    const roda = (e) => { const antes = area.scrollTop; area.scrollBy({ top: e.deltaY * (e.deltaMode ? 16 : 1), behavior: "instant" }); if (area.scrollTop !== antes) e.preventDefault(); };
    area.addEventListener("scroll", vai, { passive: true }); regua.addEventListener("wheel", roda, { passive: false });
    return () => { mede.disconnect(); filhos.disconnect(); area.removeEventListener("scroll", vai); regua.removeEventListener("wheel", roda); };
  }, [target]);

  const leva = (parte) => { const area = target.current; if (area) area.scrollTo({ top: prende(parte) * (area.scrollHeight - area.clientHeight), behavior: "instant" }); };
  const segue = (e) => { const r = no.current.getBoundingClientRect(); leva((((e.clientY - r.top) / r.height) * (alto + 2 * FOLGA) - FOLGA) / alto); };
  const larga = () => { mao.current = false; no.current?.removeAttribute("data-pega"); };
  const tecla = (e) => {
    const area = target.current;
    if (!area || e.altKey || e.ctrlKey || e.metaKey) return;
    const sobra = area.scrollHeight - area.clientHeight, tela = area.clientHeight, y = area.scrollTop;
    const vai = { ArrowDown: y + sobra / ultimo, ArrowRight: y + sobra / ultimo, ArrowUp: y - sobra / ultimo, ArrowLeft: y - sobra / ultimo, PageDown: y + tela, PageUp: y - tela, Home: 0, End: sobra }[e.key];
    if (vai === undefined || sobra <= 0) return;
    e.preventDefault(); leva(vai / sobra);
  };
  return (
    <div
      {...resto} ref={no} className={["ob-rolagem", className].filter(Boolean).join(" ")} style={style} role="slider" tabIndex={0} aria-label={label} aria-orientation="vertical"
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} data-curta="" onKeyDown={tecla}
      onPointerDown={(e) => { if (e.button || !alto) return; e.currentTarget.setPointerCapture(e.pointerId); mao.current = true; e.currentTarget.setAttribute("data-pega", ""); segue(e); }}
      onPointerMove={(e) => mao.current && segue(e)} onPointerUp={larga} onPointerCancel={larga} onLostPointerCapture={larga}
    >
      {Array.from({ length: quantos }, (_, i) => <i key={i} className="ob-rolagem__risco" style={{ top: FOLGA + (i * alto) / ultimo }}><b /></i>)}
      {tip && <span ref={dica} className="ob-rolagem__dica" aria-hidden="true" />}
    </div>
  );
}
