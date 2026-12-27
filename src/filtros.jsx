// SegmentedControl da Blipen UI. É o item do affectUI até as opções soltas (`buttons`) não caberem na largura. Daí em diante
// a fileira rola de lado sem cortar ninguém: quem não cabe vira uma bolinha na ponta e cresce até ser botão ao arrastar.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SegmentedControl as AuiSegmentedControl } from "@ui/segmented-control-clean";
import { quieto } from "./movimento.js";

const FOLGA = 10, BOLINHA = 12, PAD = 13, DURA = 620;
const mix = (a, b, t) => a + (b - a) * t;
const limita = (v, a, b) => Math.min(b, Math.max(a, v));
const assenta = (t) => 1 - (1 - t) ** 4;

/** As posições em que a fileira pode parar. Em cada uma só há botões inteiros, que dividem a largura; os vizinhos são bolinhas. */
function paradas(nat, W, H) {
  const N = nat.length, todas = [];
  for (let i = 0; i < N; i++) {
    const ini = i ? BOLINHA + FOLGA : 0;
    let n = 0, soma = 0;
    while (i + n < N && (!n || soma + nat[i + n] + n * FOLGA <= W - ini - (i + n + 1 < N ? BOLINHA + FOLGA : 0))) soma += nat[i + n++];
    const fim = i + n >= N, sobra = (W - ini - (fim ? 0 : BOLINHA + FOLGA) - soma - (n - 1) * FOLGA) / n;
    let x = ini;
    const p = nat.map((w, j) => {
      if (j < i) return { x: 0, w: BOLINHA, h: BOLINHA, s: j === i - 1 ? 1 : 0 };
      if (j >= i + n) return { x: W - BOLINHA, w: BOLINHA, h: BOLINHA, s: j === i + n ? 1 : 0 };
      const c = { x, w: w + sobra, h: H, s: 1 };
      x += c.w + FOLGA;
      return c;
    });
    todas.push(Object.assign(p, { n }));
    if (fim) break;
  }
  return todas;
}

function Fileira({ options, current, onPick, size, kind, disabled, className, aoCaber, ...rotulo }) {
  const raiz = useRef(null), m = useRef(null);
  m.current ??= { p: 0, alvo: 0, L: [], nat: [], W: 0, H: 0, anim: 0, roda: 0, dedo: null, arrastou: false };
  const ativo = options.findIndex((o) => o.value === current);
  const vivo = useRef(null);
  vivo.current = { options, ativo, onPick, aoCaber };
  const opcoes = () => [...raiz.current.querySelectorAll(":scope > .ob-fil__opt")];
  const max = () => m.current.L.length - 1;

  const pinta = () => {
    const { L, nat, W, H, p } = m.current, vao = W - 2 * (BOLINHA + FOLGA);
    if (!L.length) return;
    const q = limita(p, 0, max()), a = Math.floor(q), b = Math.min(max(), a + 1), t = q - a;
    const puxa = p < 0 ? -p * 26 : p > max() ? (max() - p) * 26 : 0;
    opcoes().forEach((el, j) => {
      const c = L[a][j], d = L[b][j];
      if (!c || !d) return;
      const w = mix(c.w, d.w, t), h = mix(c.h, d.h, t), s = mix(c.s, d.s, t), u = limita(w / nat[j], 0, 1), txt = el.firstElementChild;
      // aberto: o quanto do maior tamanho que o botão pode ter aqui. Um nome maior que a fileira encolhe, mas não apaga.
      const aberto = limita(w / Math.min(nat[j], vao), 0, 1);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.transform = `translate(${mix(c.x, d.x, t) + puxa}px, ${(H - h) / 2}px) scale(${s})`;
      el.style.opacity = s < 0.02 ? "0" : "1";
      el.style.pointerEvents = s < 0.5 ? "none" : "";
      el.toggleAttribute("data-bolinha", aberto < 0.5);
      txt.style.transform = `translate(-50%, -50%) scale(${u})`;
      txt.style.opacity = limita((aberto - 0.5) / 0.4, 0, 1);
    });
  };
  const vai = (i, ja) => {
    const g = m.current, de = g.p, t0 = performance.now();
    g.alvo = limita(i, 0, max());
    cancelAnimationFrame(g.anim);
    if (ja || quieto() || de === g.alvo) { g.p = g.alvo; pinta(); return; }
    const passo = (t) => {
      const u = limita((t - t0) / DURA, 0, 1);
      g.p = mix(de, g.alvo, assenta(u));
      pinta();
      if (u < 1) g.anim = requestAnimationFrame(passo);
    };
    g.anim = requestAnimationFrame(passo);
  };
  /** Deixa a opção à vista. Na ponta, traz junto a vizinha: dá para ver que há mais. */
  const mostra = (j, ja) => {
    const g = m.current, i = Math.round(g.alvo), n = g.L[i]?.n ?? 1;
    if (j < 0) return vai(i, ja);
    // a vizinha só vem junto se a escolhida também couber inteira: um nome longo pode ocupar a fileira sozinho
    const k = limita(j - 1, 0, max()), junto = j < k + (g.L[k]?.n ?? 1);
    vai(j > i && j < i + n - 1 ? i : junto ? k : j, ja);
  };

  useLayoutEffect(() => {
    const el = raiz.current, g = m.current;
    const mede = () => {
      const W = el.clientWidth, H = el.clientHeight, nat = opcoes().map((o) => o.firstElementChild.offsetWidth + 2 * PAD);
      if (!W || !nat.length) return;
      // cabe tudo no tamanho normal: volta a ser o item de sempre
      const px = parseFloat(getComputedStyle(el).getPropertyValue("--ob-fil-px")) || 14;
      if (nat.reduce((s, w) => s + w - 2 * PAD + 2 * px, 0) + (nat.length - 1) * FOLGA <= W) return vivo.current.aoCaber();
      if (W === g.W && H === g.H && nat.join() === g.nat.join()) return;
      const primeira = !g.L.length;
      Object.assign(g, { W, H, nat, L: paradas(nat, W, H) });
      g.alvo = limita(Math.round(g.alvo), 0, max());
      if (primeira) mostra(vivo.current.ativo, true); else vai(g.alvo, true);
    };
    mede();
    let quadro = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(mede); });
    ro.observe(el);
    opcoes().forEach((o) => ro.observe(o.firstElementChild));
    return () => { ro.disconnect(); cancelAnimationFrame(quadro); cancelAnimationFrame(g.anim); clearTimeout(g.roda); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.map((o) => o.value).join("\n")]);

  const antes = useRef(current);
  useLayoutEffect(() => {
    if (antes.current === current) return;
    antes.current = current;
    mostra(ativo);
    if (raiz.current.contains(document.activeElement)) opcoes()[ativo]?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  // o dedo, o mouse e o trackpad: a fileira acompanha e, ao soltar, para na posição inteira mais próxima
  useEffect(() => {
    const el = raiz.current, g = m.current;
    // quanto andar para sair de uma posição é a largura do botão que sai: a fileira gruda no dedo
    const passo = () => { const i = limita(Math.floor(g.p), 0, max()); return (g.L[i]?.[i]?.w ?? 90) + FOLGA; };
    const desce = (e) => {
      g.arrastou = false;
      if (e.button || disabled) return;
      g.dedo = { id: e.pointerId, x: e.clientX, u: e.clientX, t: e.timeStamp, v: 0, anda: false };
    };
    const move = (e) => {
      const d = g.dedo;
      if (!d || d.id !== e.pointerId) return;
      if (!d.anda) {
        if (Math.abs(e.clientX - d.x) < 6) return;
        d.anda = g.arrastou = true; d.u = e.clientX;
        cancelAnimationFrame(g.anim);
        try { el.setPointerCapture(d.id); } catch { /* sem captura, segue pelo próprio elemento */ }
      }
      const dx = e.clientX - d.u, fora = g.p < 0 || g.p > max();
      d.v = mix(d.v, dx / Math.max(1, e.timeStamp - d.t), 0.5); d.u = e.clientX; d.t = e.timeStamp;
      g.p = limita(g.p - dx / passo() / (fora ? 3 : 1), -0.7, max() + 0.7);
      pinta();
    };
    const solta = (e) => {
      const d = g.dedo;
      if (!d || d.id !== e.pointerId) return;
      g.dedo = null;
      if (d.anda) vai(Math.round(g.p - (e.timeStamp - d.t > 80 ? 0 : d.v * 2.2)));
    };
    const roda = (e) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx || disabled) return;
      e.preventDefault();
      cancelAnimationFrame(g.anim);
      g.p = limita(g.p + dx / passo(), -0.3, max() + 0.3);
      pinta();
      clearTimeout(g.roda);
      g.roda = setTimeout(() => vai(Math.round(g.p)), 130);
    };
    el.addEventListener("pointerdown", desce); el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", solta); el.addEventListener("pointercancel", solta);
    el.addEventListener("wheel", roda, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", desce); el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", solta); el.removeEventListener("pointercancel", solta);
      el.removeEventListener("wheel", roda);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled]);

  const aoTocar = (e, j) => {
    if (m.current.arrastou) return;
    // tocar na bolinha traz os próximos; pelo teclado e pelo leitor de tela, a opção é escolhida
    if (e.detail && e.currentTarget.hasAttribute("data-bolinha")) {
      const i = Math.round(m.current.alvo), n = m.current.L[i].n;
      return vai(j < i ? i - n : i + Math.max(1, n - 1));
    }
    onPick(options[j]);
  };
  const aoTeclar = (e) => {
    const livres = options.filter((o) => !o.disabled), at = livres.findIndex((o) => o.value === current), n = livres.length;
    if (!n || disabled) return;
    const passo = { ArrowRight: 1, ArrowLeft: -1, ...(kind === "tabs" ? {} : { ArrowDown: 1, ArrowUp: -1 }) }[e.key];
    const alvo = passo ? livres[(at + passo + n) % n] : e.key === "Home" ? livres[0] : e.key === "End" ? livres[n - 1] : null;
    if (!alvo) return;
    e.preventDefault();
    if (alvo.value === current) mostra(ativo); else onPick(alvo);
    opcoes()[options.indexOf(alvo)]?.focus({ preventScroll: true });
  };
  const abas = kind === "tabs", parada = ativo >= 0 ? ativo : options.findIndex((o) => !o.disabled);
  return (
    <div ref={raiz} className={["ob-fil", className].filter(Boolean).join(" ")} data-size={size} data-disabled={disabled || undefined}
      role={abas ? "tablist" : "radiogroup"} aria-disabled={disabled || undefined} onKeyDown={aoTeclar} {...rotulo}>
      {options.map((o, j) => (
        <button key={String(o.value)} type="button" className="ob-fil__opt" role={abas ? "tab" : "radio"}
          aria-checked={abas ? undefined : j === ativo} aria-selected={abas ? j === ativo : undefined} aria-controls={abas ? o.controls : undefined}
          aria-label={o.ariaLabel} data-active={j === ativo || undefined} disabled={o.disabled || disabled} tabIndex={j === parada ? 0 : -1}
          onClick={(e) => aoTocar(e, j)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && mostra(j)}>
          <span className="ob-fil__txt">{o.icon}{(o.label ?? !o.icon) !== false && <span className="ob-fil__nome">{o.label ?? String(o.value)}</span>}{o.count != null && o.count !== "" && <small>{o.count}</small>}{o.badge}</span>
        </button>
      ))}
    </div>
  );
}

/** O item do affectUI. Em `buttons`, quando as opções passam da largura, a fileira rola de lado com as bolinhas nas pontas. */
export function SegmentedControl(props) {
  const { options: cru, value, defaultValue, onChange, variant, fullWidth, size = "md", kind = "radio", disabled = false, className } = props;
  const solta = !fullWidth && variant !== "tray" && variant !== "underline";
  const options = (Array.isArray(cru) ? cru : []).filter((o, i, l) => o && o.value != null && l.findIndex((x) => x && x.value === o.value) === i);
  const [dentro, setDentro] = useState(() => defaultValue ?? options.find((o) => !o.disabled)?.value);
  const [passa, setPassa] = useState(false);
  const marca = useRef(null), atual = value !== undefined ? value : dentro;
  const escolhe = (v) => { if (v === atual) return; if (value === undefined) setDentro(v); onChange?.(v); };

  // o próprio item diz se passou da largura
  useLayoutEffect(() => {
    if (!solta || passa) return;
    const rola = marca.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");
    if (!rola) return;
    const ve = () => { if (rola.clientWidth && rola.scrollWidth > rola.clientWidth + 1) setPassa(true); };
    ve();
    const ro = new ResizeObserver(ve);
    ro.observe(rola);
    ro.observe(rola.firstElementChild);
    return () => ro.disconnect();
  });

  if (!solta) return <AuiSegmentedControl {...props} />;
  if (passa) return (
    <Fileira options={options} current={atual} onPick={(o) => !o.disabled && escolhe(o.value)} size={size} kind={kind} disabled={disabled} className={className}
      aria-label={props["aria-label"]} aria-labelledby={props["aria-labelledby"]} aoCaber={() => setPassa(false)} />
  );
  return (<><AuiSegmentedControl {...props} value={atual} onChange={escolhe} /><i ref={marca} hidden /></>);
}
