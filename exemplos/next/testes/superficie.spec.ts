import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// WaterSurface, ReliefText e LitText na página de prévia de cada uma.
const abre = async (page: Page, peca: string, tema: "light" | "dark" = "light") => { await biscoitos(page, { tema, idioma: "pt-BR" }); await page.goto("/pecas/" + peca); await hidratada(page); await page.waitForTimeout(400); };
const foto = async (page: Page) => (await page.locator(".ob-agua").screenshot()).toString("base64");

test("WaterSurface: ondula sozinha, ocupa a caixa e não rouba o toque do botão", async ({ page }) => {
  await page.setViewportSize({ width: 480, height: 540 }); await page.emulateMedia({ reducedMotion: "no-preference" }); // sem placa de vídeo, uma área grande demora
  const queixas = ouve(page); await abre(page, "WaterSurface");
  const a = await foto(page); await page.waitForTimeout(500); expect(await foto(page)).not.toBe(a);
  const [caixa, tela] = [await page.locator(".ob-agua").boundingBox(), await page.locator(".ob-agua__tela").boundingBox()]; expect(tela).toEqual(caixa);
  await page.evaluate(() => { document.querySelector(".ob-agua button")!.addEventListener("click", () => { document.title = "apertou"; }); });
  await page.locator(".ob-agua button").click(); expect(await page.title()).toBe("apertou"); expect(queixas).toEqual([]);
});
test("WaterSurface: com movimento reduzido fica parada, também ao toque, e troca de cor com o tema", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await abre(page, "WaterSurface");
  await page.mouse.move(880, 5); const a = await foto(page);
  await page.mouse.click(500, 300); await page.mouse.move(880, 5); await page.waitForTimeout(400); expect(await foto(page)).toBe(a);
  await page.evaluate(() => { document.documentElement.dataset.theme = "dark"; }); await page.waitForTimeout(400); const b = await foto(page); expect(b).not.toBe(a);
  await page.evaluate(() => { document.documentElement.dataset.theme = "light"; }); await page.waitForTimeout(400); expect(await foto(page)).toBe(a);
});
test("WaterSurface: volta a desenhar depois de perder a placa de vídeo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await abre(page, "WaterSurface"); const a = await foto(page);
  await page.locator(".ob-agua__tela").evaluate(async (c: HTMLCanvasElement) => { const x = c.getContext("webgl")!.getExtension("WEBGL_lose_context")!; x.loseContext(); await new Promise((r) => setTimeout(r, 200)); x.restoreContext(); });
  await page.waitForTimeout(400); expect(await foto(page)).toBe(a);
});
test("ReliefText: enche a largura, até o limite, sem passar dela", async ({ page }) => {
  await abre(page, "ReliefText");
  for (const largura of [1600, 900, 320]) {
    await page.setViewportSize({ width: largura, height: 700 }); await page.waitForTimeout(150);
    for (const m of await page.locator(".ob-letras").evaluateAll((l) => l.map((e) => { const s = e.firstElementChild!; return { caixa: e.clientWidth, letra: s.getBoundingClientRect().width, tamanho: parseFloat(getComputedStyle(s).fontSize) }; }))) {
      expect(m.letra).toBeLessThanOrEqual(m.caixa); expect(m.tamanho).toBeLessThanOrEqual(292);
      if (m.tamanho < 292) expect(m.letra / m.caixa).toBeGreaterThan(0.95);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(largura);
  }
});
test("ReliefText: a medida da letra é a mesma, em qualquer largura em que a página abra", async ({ page }) => {
  const medidas = new Set<string>();
  for (const largura of [1600, 900, 480, 320]) { await page.setViewportSize({ width: largura, height: 700 }); await abre(page, "ReliefText"); medidas.add((await page.locator(".ob-letras").evaluateAll((l) => l.map((e) => (e as HTMLElement).style.getPropertyValue("--larga")))).join(" ")); }
  expect([...medidas]).toHaveLength(1);
});
test("LitText: acende ao rolar, apaga ao voltar, e a palavra apagada passa de 4,5:1", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const tema of ["light", "dark"] as const) {
    await abre(page, "LitText", tema); const acesas = page.locator(".ob-acende > [data-on]"), todas = await page.locator(".ob-acende > span").count(), rola = (y: number) => page.locator(".ob-acende").evaluate((e, y) => { e.parentElement!.parentElement!.scrollTop = y; }, y);
    const antes = await acesas.count(); expect(antes).toBeLessThan(todas);
    const razao = await page.locator(".ob-acende > :not([data-on])").last().evaluate((e) => {
      const luz = (c: string) => { const [r, g, b] = c.match(/[\d.]+/g)!.map(Number).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const [a, b] = [luz(getComputedStyle(e).color), luz(getComputedStyle(document.body).backgroundColor)].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05);
    });
    expect(razao).toBeGreaterThanOrEqual(4.5);
    await rola(9999); await expect(acesas).toHaveCount(todas); await rola(0); await expect(acesas).toHaveCount(antes);
  }
  await page.emulateMedia({ reducedMotion: "reduce" }); await abre(page, "LitText");
  expect(await page.locator(".ob-acende").evaluate((e) => [...e.children].every((x) => getComputedStyle(x).color === getComputedStyle(e).color))).toBe(true);
});
