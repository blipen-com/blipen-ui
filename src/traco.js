// O traço laranja das barras de progresso, com o movimento medido quadro a quadro no vídeo de referência:
// uma linha fina que corre dentro de um sulco largo. O mesmo motor desenha o anel, a barra reta e as quatro barras da força da senha.
const NS = "http://www.w3.org/2000/svg";

/** cubic-bezier como a do CSS, de 0 a 1. */
const curva = (x1, y1, x2, y2) => (x) => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let a = 0, b = 1, m = x;
  for (let i = 0; i < 22; i++) { m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; }
  return 3 * (1 - m) ** 2 * m * y1 + 3 * (1 - m) * m * m * y2 + m ** 3;
};
const NASCE = [curva(0.4, 0.1, 0.2, 1), 0.7]; // o arco aparece no alto
const FECHA = [curva(0.5, 0, 0.2, 1), 0.7]; // corre até o valor, ou fecha o círculo
const RECOLHE = [curva(0.4, 0, 0.5, 1), 0.55]; // volta para um valor menor, ou some

const MOVES = [NASCE, FECHA, RECOLHE];

// Arcos que andam: quanto do círculo cobrem e quantas voltas dão por segundo.
const ANDA = { repouso: { comp: 0.18, giro: 0.1 }, espera: { comp: 0.27, giro: 1 / 0.6 } };

// O degradê do traço, também medido no vídeo: forte no alto à direita e embaixo à esquerda, e pela metade nos outros dois cantos.
// Só existe enquanto o traço se move: aparece na partida, corre pela linha e some quando ela assenta, que volta ao laranja liso.
const FRACO = 0.5;
const ONDA = { menor: 90, maior: 170, passo: 1.1 }; // na reta: tamanho da onda em px e ondas por segundo
const ACENDE = 0.15, APAGA = 0.45; // segundos para o degradê aparecer e sumir
let serie = 0;

const quieto = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const solta = (u) => (1 - (1 - Math.min(1, u)) ** 3) / 3; // embalo que se gasta: sai na velocidade em que estava e para

/**
 * @param partes elementos que recebem o desenho; várias partes dividem um traço só, em sequência
 * @param chapado sem degradê nem em movimento
 * @param comeco onde o anel começa, em graus a partir do alto. Gire por aqui, não o elemento: um quadrado girado passa da própria caixa
 * @param ritmo quanto cada movimento (nasce, fecha, recolhe) dura em relação ao normal
 * @param medida () => ({ grosso, raio }) no anel, ou () => ({ grosso, comprimento, borda, fim }) na reta
 */
export function traco(partes, medida, { direto = false, prende = false, chapado = false, comeco = 0, ritmo = [1, 1, 1] } = {}) {
  const luzes = [];
  const linhas = partes.map((el) => {
    const svg = document.createElementNS(NS, "svg"), linha = document.createElementNS(NS, medida().raio ? "circle" : "line");
    svg.setAttribute("class", "ob-traco"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
    if (!chapado) {
      const luz = document.createElementNS(NS, "linearGradient"), id = "ob-luz-" + ++serie, anel = !!medida().raio;
      luz.id = id; luz.setAttribute("gradientUnits", "userSpaceOnUse"); if (!anel) luz.setAttribute("spreadMethod", "repeat");
      for (let i = 0; i <= 12; i++) {
        const x = i / 12, f = anel ? (2 * x - 1) ** 2 : Math.cos(Math.PI * x) ** 2, cor = document.createElementNS(NS, "stop");
        cor.setAttribute("offset", x.toFixed(4)); cor.setAttribute("stop-color", "currentColor");
        cor.falta = (1 - FRACO) * (1 - f);
        luz.append(cor);
      }
      const defs = document.createElementNS(NS, "defs"); defs.append(luz); svg.append(defs);
      linha.style.stroke = `url(#${id})`; luzes.push(luz);
    }
    svg.append(linha); el.append(svg);
    return linha;
  });
  // `ini` é onde a cauda está, em voltas; `comp`, quanto o traço cobre, de 0 a 1.
  let ini = 0, comp = 0, giro = 0, plano = null, pedido = "", quadro = 0, vigia = 0, antes = 0, quadros = 0, onda = 0, brilho = 0, pintado = -1, mexe = 0;
  // os arcos do mostrador estão sempre andando; o círculo que fechou para, e volta ao laranja liso
  const aceso = () => !chapado && ((!!ANDA[pedido] && !quieto()) || mexe > 0);
  const vive = () => !chapado && (mexe > 0 || brilho !== (aceso() ? 1 : 0));

  const desenha = () => {
    const m = medida();
    if (brilho !== pintado) { pintado = brilho; luzes.forEach((l) => [...l.children].forEach((c) => c.setAttribute("stop-opacity", (1 - brilho * c.falta).toFixed(3)))); }
    linhas.forEach((linha, k) => {
      const parte = Math.max(0, Math.min(1, comp * linhas.length - k));
      linha.style.visibility = parte < 0.004 ? "hidden" : "visible";
      linha.setAttribute("stroke-width", m.grosso);
      if (m.raio) {
        const c = m.centro, volta = 2 * Math.PI * m.raio;
        linha.setAttribute("cx", c); linha.setAttribute("cy", c); linha.setAttribute("r", m.raio);
        linha.setAttribute("transform", `rotate(${((ini % 1) * 360 - 90 + comeco).toFixed(2)} ${c} ${c})`);
        if (luzes[k]) {
          const d = m.raio * Math.SQRT1_2;
          luzes[k].setAttribute("x1", c - d); luzes[k].setAttribute("y1", c + d); luzes[k].setAttribute("x2", c + d); luzes[k].setAttribute("y2", c - d);
          luzes[k].setAttribute("gradientTransform", `rotate(${(90 - (ini % 1) * 360).toFixed(2)} ${c} ${c})`);
        }
        if (parte > 0.9995) linha.removeAttribute("stroke-dasharray");
        else linha.setAttribute("stroke-dasharray", (parte * volta).toFixed(2) + " " + volta.toFixed(2));
      } else {
        if (luzes[k]) {
          const vao = m.comprimento + 4, t = Math.max(ONDA.menor, Math.min(ONDA.maior, (vao * linhas.length) / 2));
          luzes[k].setAttribute("x1", 0); luzes[k].setAttribute("x2", t); luzes[k].setAttribute("y1", 0); luzes[k].setAttribute("y2", 0);
          luzes[k].setAttribute("gradientTransform", `translate(${(onda * t - k * vao).toFixed(2)} 0)`);
        }
        const borda = m.borda, fim = m.fim ?? borda;
        linha.setAttribute("y1", m.alto / 2); linha.setAttribute("y2", m.alto / 2);
        linha.setAttribute("x1", borda); linha.setAttribute("x2", (borda + Math.max(0.01, (m.comprimento - fim - borda) * parte + (m.fim ? (fim - borda) * (1 - parte) : 0))).toFixed(2));
      }
    });
  };

  const aplica = (s) => {
    const { de, para, curva: c, dura } = plano, u = s / dura, f = c(u);
    comp = de.comp + (para.comp - de.comp) * f;
    if (para.giro) { // segue andando: chega à velocidade nova junto com o tamanho novo
      const g = de.comp ? Math.min(1, s / 0.3) : 1;
      giro = de.giro + (para.giro - de.giro) * g;
    } else {
      const embalo = de.giro * dura;
      ini = de.ini + embalo * solta(u) + (para.ini - de.ini - embalo / 3) * f;
      giro = u >= 1 ? 0 : de.giro * (1 - Math.min(1, u)) ** 2;
    }
  };
  const liga = () => { if (!quadro) { antes = 0; quadro = requestAnimationFrame(anda); } };
  const chega = () => { clearTimeout(vigia); if (plano) { const p = plano.para; comp = p.comp; ini = p.giro ? 0 : p.ini; giro = 0; } ini %= 1; plano = null; desenha(); if (vive()) liga(); };
  const anda = (agora) => {
    quadro = 0;
    quadros++;
    const dt = antes ? Math.min(0.1, (agora - antes) / 1000) : 0;
    antes = agora;
    if (plano) {
      plano.s += dt;
      aplica(plano.s);
      if (plano.s >= Math.max(plano.dura, 0.3)) { const p = plano.para; if (!p.giro) return chega(); plano = null; giro = p.giro; }
    }
    if (giro && (!plano || plano.para.giro)) ini += giro * dt;
    if (vive()) {
      mexe = Math.max(0, mexe - dt);
      onda = (onda + ONDA.passo * dt) % 1;
      brilho = aceso() ? Math.min(1, brilho + dt / ACENDE) : Math.max(0, brilho - dt / APAGA);
    }
    desenha();
    if (plano || giro || vive()) quadro = requestAnimationFrame(anda);
  };

  return {
    desenha,
    /** `destino`: um valor de 0 a 1, "repouso", "espera", "cheio" ou "nada". */
    vai(destino) {
      if (destino === pedido) return;
      pedido = destino;
      const novo = destino === "cheio" ? 1 : destino === "nada" ? 0 : ANDA[destino]?.comp ?? Math.max(0, Math.min(1, destino));
      const qual = novo < comp ? 2 : ANDA[destino] ? 0 : 1;
      const c = MOVES[qual][0], dura = MOVES[qual][1] * ritmo[qual];
      const passa = ini + (giro * dura) / 3;
      const para = { comp: novo, giro: ANDA[destino]?.giro ?? 0, ini: destino === "nada" || prende ? passa : Math.ceil(passa - 1e-6) };
      plano = { de: { ini, comp, giro }, para, curva: c, dura, s: 0 };
      if (quieto() || document.hidden) { mexe = 0; brilho = aceso() ? 1 : 0; return chega(); }
      mexe = direto ? 0.35 : dura;
      if (direto) return chega();
      liga();
      // página parada pelo navegador: mostra o valor certo mesmo sem animar
      const vistos = quadros; clearTimeout(vigia); vigia = setTimeout(() => { if (quadros === vistos) { mexe = 0; brilho = aceso() ? 1 : 0; chega(); } }, 600);
    },
    fim() { cancelAnimationFrame(quadro); clearTimeout(vigia); linhas.forEach((l) => l.parentNode.remove()); },
  };
}
