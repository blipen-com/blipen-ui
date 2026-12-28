import { mkdirSync, readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, PECAS, UI } from "./comum";
// Cada peça no Next.js e a prévia da documentação, lado a lado, nos dois temas: o desenho tem de ser o mesmo.
const FORA = join(__dirname, "../test-results/visual"), LARGURA = 900;
const DIFERENCA = 0.002; // até 0,2% dos pontos: arcos que andam (Spinner, Dial) param em lugares um pouco diferentes
// A prévia é uma página solta. Aqui ela recebe, no <head>, o que o design system põe nela: tokens, CSS, React e o pacote.
const CABECA = `<link rel="stylesheet" href="/dist/tokens.css"><link rel="stylesheet" href="/dist/blipen-ui.css"><script src="/build/react/react.production.min.js"></script><script src="/build/react/react-dom.production.min.js"></script><script src="/dist/blipen-ui.js"></script>`;

async function foto(page: Page) {
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(700);
  await page.mouse.move(899, 0);
  return page.screenshot({ animations: "disabled", caret: "hide", mask: [page.getByRole("timer")] }); // o relógio anda entre uma foto e a outra
}
/** A parte dos pontos que difere além do que a suavização das bordas explica. */
const difere = (page: Page, a: Buffer, b: Buffer) => page.evaluate(async ([x, y]) => {
  const le = async (s: string) => { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const g = c.getContext("2d")!; g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height); };
  const p = await le(x), q = await le(y);
  if (p.width !== q.width || p.height !== q.height) return 1;
  let n = 0;
  for (let i = 0; i < p.data.length; i += 4) if (Math.max(Math.abs(p.data[i] - q.data[i]), Math.abs(p.data[i + 1] - q.data[i + 1]), Math.abs(p.data[i + 2] - q.data[i + 2])) > 12) n++;
  return n / (p.data.length / 4);
}, [a.toString("base64"), b.toString("base64")]);

for (const nome of PECAS) test(`${nome}: igual à prévia, no escuro e no claro`, async ({ browser }) => {
  const html = readFileSync(join(UI, "components", nome, "preview.html"), "utf8"), altura = Number(/height=(\d+)/.exec(html)![1]);
  const contexto = await browser.newContext({ viewport: { width: LARGURA, height: Math.max(altura, 300) }, locale: "pt-BR", reducedMotion: "reduce" });
  const previa = await contexto.newPage(), pagina = await contexto.newPage(), regua = await contexto.newPage();
  mkdirSync(FORA, { recursive: true });
  for (const tema of ["dark", "light"]) {
    await previa.route("http://previas.test/**", (r) => {
      const onde = new URL(r.request().url()).pathname;
      if (onde === "/") return r.fulfill({ contentType: "text/html", body: html.replace("<html ", `<html data-mode="${tema}" `).replace("<head>", "<head>" + CABECA) });
      return onde === "/favicon.ico" ? r.abort() : r.fulfill({ path: join(UI, onde) });
    });
    await biscoitos(pagina, { tema, idioma: "pt-BR" });
    await Promise.all([previa.goto("http://previas.test/"), pagina.goto("http://127.0.0.1:3330/pecas/" + nome).then(() => hidratada(pagina))]);
    // uma aba escondida não anima: cada foto com a sua à frente
    await previa.bringToFront(); const a = await foto(previa);
    await pagina.bringToFront(); const b = await foto(pagina);
    const parte = await difere(regua, a, b);
    writeFileSync(join(FORA, `${nome}-${tema}-previa.png`), a); writeFileSync(join(FORA, `${nome}-${tema}-next.png`), b);
    if (parte) console.log(`${nome} ${tema}: ${(parte * 100).toFixed(3)}%`);
    expect.soft(parte, `${nome}, tema ${tema}`).toBeLessThan(DIFERENCA);
    await previa.unroute("http://previas.test/**");
  }
  await contexto.close();
});
