// WaterSurface: a base ondula, como água vista de lado, e responde ao ponteiro e ao toque. Peça da Blipen UI, escrita aqui.
// O desenho é um só, em WebGL, com as duas cores de relevo dos tokens e a luz de sempre, de cima e da esquerda. Sem WebGL, a base fica lisa.
import { useEffect, useRef } from "react";
import { classes } from "./gesto.jsx";
import { junta } from "./miudos.jsx";

const ONDAS = 10, INCLINA = 2.05, FUNDO = 0.16; // quantas ondas de toque cabem ao mesmo tempo; o quanto a água é vista de lado
const PASSO = 90, RASTRO = 0.014, TOQUE = 0.06, MEIO = [0.5, 0.5]; // px entre duas ondas do ponteiro; a força de cada uma
const MAIOR = 2.6e6; // pontos desenhados, no máximo: uma área enorme fica um pouco menos nítida, e não lenta
const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 tela,centro;uniform float t,unid,calma,ganho,borda;uniform vec4 luz,sombra;uniform vec4 ondas[${ONDAS}];
vec2 plano(vec2 p){vec2 q=(p-centro)/unid;q.y*=${INCLINA};return q/max(1.+${FUNDO}*q.y,.25);}
float alt(vec2 p){
  vec2 q=plano(p);float r=sqrt(dot(q,q)+.004),h=calma*cos(r*21.-t*1.5)*exp(-r*1.75);
  for(int i=0;i<${ONDAS};i++){vec4 g=ondas[i];if(g.w<=0.)continue;float a=t-g.z;if(a<0.||a>6.)continue;
    float d=sqrt(dot(q-g.xy,q-g.xy)+.002),x=d-a*.62;h+=g.w*cos(x*24.)*exp(-x*x*(x>0.?46.:9.))*exp(-a*.75)*smoothstep(0.,.12,a);}
  return h;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,tela.y-gl_FragCoord.y);float e=1.6;
  vec2 g=vec2(alt(p+vec2(e,0.))-alt(p-vec2(e,0.)),alt(p+vec2(0.,e))-alt(p-vec2(0.,e)))/(2.*e)*unid;
  float s=.6*g.x+.8*g.y;s=s/(1.+abs(s)*.55);
  vec4 c=s>0.?luz:sombra;float k=min(abs(s)*(s>0.?ganho:1.),1.);
  vec2 b=min(p,tela-p)/borda;k*=smoothstep(0.,1.,min(b.x,b.y));
  float o=c.a*k;gl_FragColor=vec4(c.rgb*o,o);}`;

// a cor vem de `color` e `border-color` do canvas, já resolvida pelo navegador: o token pode chegar como rgba() ou, encurtado na montagem do projeto, como #rrggbbaa
const numeros = (v) => { const n = (v.match(/[\d.]+/g) ?? [0, 0, 0, 0]).map(Number); return [n[0] / 255, n[1] / 255, n[2] / 255, n[3] ?? 1]; };

/** Liga a água de `tela`, dentro de `caixa`. `opcoes()` devolve as propriedades de agora; `muda` as lê de novo. */
function liga(caixa, tela, opcoes) {
  let gl = null, u = null, w = 0, h = 0, escala = 1, unid = 1, centro = MEIO, t = 4, antes = 0, raf = 0, visivel = true, vez = 0, ultimo = null, teto = 1.5, lento = 0;
  const ondas = new Float32Array(ONDAS * 4), menos = matchMedia("(prefers-reduced-motion: reduce)");

  const prepara = () => {
    gl = tela.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl || gl.isContextLost()) { gl = null; return; }
    const programa = gl.createProgram();
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); gl.attachShader(programa, s); }
    gl.bindAttribLocation(programa, 0, "a"); gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(programa);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    u = Object.fromEntries(["tela", "centro", "t", "unid", "calma", "ganho", "borda", "luz", "sombra", "ondas"].map((n) => [n, gl.getUniformLocation(programa, n)]));
  };
  const pinta = () => {
    if (!gl || !w) return;
    const css = getComputedStyle(tela), luz = numeros(css.color), o = opcoes();
    gl.uniform2f(u.tela, w, h); gl.uniform2f(u.centro, centro[0] * w, centro[1] * h); gl.uniform1f(u.t, t); gl.uniform1f(u.unid, unid);
    gl.uniform1f(u.calma, o.strength); gl.uniform1f(u.borda, Math.max(1, o.fade * escala));
    gl.uniform1f(u.ganho, luz[3] < 0.5 ? 1.6 : 1); // no escuro a luz do relevo é fraca: sobe mais depressa
    gl.uniform4fv(u.luz, luz); gl.uniform4fv(u.sombra, numeros(css.borderTopColor)); gl.uniform4fv(u.ondas, ondas);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const anda = (agora) => {
    const passou = agora - antes; antes = agora; t += Math.min(0.1, Math.max(0, passou) / 1000);
    lento = passou > 40 ? lento + 1 : Math.max(0, lento - 1);
    if (lento > 12 && teto > 0.5) { teto *= 0.7; lento = 0; mede(); } else pinta(); // o aparelho não acompanha: desenha menos pontos, e a água continua lisa
    raf = requestAnimationFrame(anda);
  };
  const segue = () => {
    if (menos.matches) { ondas.fill(0); t = 4; } // quem pede menos movimento vê sempre a mesma água, parada
    if (gl && visivel && !menos.matches && !opcoes().paused) { if (!raf) { antes = performance.now(); raf = requestAnimationFrame(anda); } }
    else { cancelAnimationFrame(raf); raf = 0; pinta(); }
  };
  const mede = () => {
    const cw = tela.clientWidth, ch = tela.clientHeight, o = opcoes();
    if (!cw || !ch) { w = 0; return; }
    escala = Math.min(devicePixelRatio || 1, teto, Math.sqrt(MAIOR / (cw * ch)));
    const nw = Math.max(1, Math.round(cw * escala)), nh = Math.max(1, Math.round(ch * escala));
    if (nw !== tela.width) tela.width = nw;
    if (nh !== tela.height) tela.height = nh;
    w = nw; h = nh; centro = typeof o.center === "function" ? o.center(cw, ch) : o.center; unid = Math.max(1, o.size * Math.max(w * 0.62, h * 0.9));
    gl?.viewport(0, 0, w, h);
    pinta();
  };
  const onda = (e, forca) => {
    if (!raf || !w) return;
    const r = tela.getBoundingClientRect(), k = w / r.width, x = ((e.clientX - r.left) * k - centro[0] * w) / unid, y = (((e.clientY - r.top) * k - centro[1] * h) / unid) * INCLINA, p = 1 / Math.max(1 + FUNDO * y, 0.25);
    ondas.set([x * p, y * p, t, forca], vez * 4); vez = (vez + 1) % ONDAS;
  };
  const passa = (e) => { if (!opcoes().interactive || (ultimo && Math.hypot(e.clientX - ultimo[0], e.clientY - ultimo[1]) < PASSO)) return; ultimo = [e.clientX, e.clientY]; onda(e, RASTRO); };
  const aperta = (e) => { if (opcoes().interactive) onda(e, TOQUE); };
  const perde = (e) => { e.preventDefault(); gl = null; segue(); }, volta = () => { prepara(); mede(); segue(); };

  const ro = new ResizeObserver(mede), io = new IntersectionObserver((l) => { visivel = l[l.length - 1].isIntersecting; segue(); });
  // andando, a cor é lida a cada quadro; parada, a troca de tema redesenha na hora, antes de a tela nova aparecer
  const tema = new MutationObserver(pinta);
  prepara(); ro.observe(tela); io.observe(tela); tema.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  caixa.addEventListener("pointermove", passa, { passive: true }); caixa.addEventListener("pointerdown", aperta, { passive: true }); menos.addEventListener("change", segue);
  tela.addEventListener("webglcontextlost", perde); tela.addEventListener("webglcontextrestored", volta);
  return {
    muda() { mede(); segue(); },
    fim() {
      cancelAnimationFrame(raf); raf = 0; ro.disconnect(); io.disconnect(); tema.disconnect();
      caixa.removeEventListener("pointermove", passa); caixa.removeEventListener("pointerdown", aperta); menos.removeEventListener("change", segue);
      tela.removeEventListener("webglcontextlost", perde); tela.removeEventListener("webglcontextrestored", volta);
    },
  };
}

/** A água fica atrás do conteúdo e não recebe toque: quem escuta o ponteiro é a caixa inteira. */
export function WaterSurface({ center = MEIO, size = 0.5, strength = 0.055, fade = 60, interactive = true, paused = false, className, children, ref, ...rest }) {
  const caixa = useRef(null), tela = useRef(null), motor = useRef(null), agora = useRef(null);
  if (!agora.current) agora.current = { center, size, strength, fade, interactive, paused };
  useEffect(() => { const m = (motor.current = liga(caixa.current, tela.current, () => agora.current)); return () => { m.fim(); motor.current = null; }; }, []);
  useEffect(() => { agora.current = { center, size, strength, fade, interactive, paused }; motor.current?.muda(); });
  return <div {...rest} ref={junta(caixa, ref)} className={classes("ob-agua", className)}><canvas ref={tela} className="ob-agua__tela" aria-hidden="true" />{children}</div>;
}
