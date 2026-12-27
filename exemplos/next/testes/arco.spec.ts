import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// ArcSlider em uso: bolinha, sulco, rolar, teclado, desligar e trocar o que se ajusta. O gesto é o da ScrollSelect (giro.js).
async function abre(page: Page) {
  await biscoitos(page, { tema: "light", idioma: "pt-BR" });
  await page.setViewportSize({ width: 960, height: 900 });
  await page.goto("/pecas/ArcSlider"); await hidratada(page);
  const peca = page.locator(".ob-arco").first(), campo = peca.getByRole("slider"), r = (await peca.boundingBox())!;
  /** um ponto da peça: graus a partir do alto, no sentido do relógio, e distância do meio, de 0 a 1 */
  const em = (graus: number, d: number) => [r.x + r.width / 2 + Math.sin(graus * Math.PI / 180) * d * r.width / 2, r.y + r.height / 2 - Math.cos(graus * Math.PI / 180) * d * r.height / 2] as const;
  return { peca, campo, em, numero: peca.locator(".ob-arco__numero > strong:not([data-copia])") };
}
const BOLA = 0.67; // a distância do meio em que a bolinha anda
test("pegar na bolinha não muda o valor; arrastar leva, para no fim e espera na volta", async ({ page }) => {
  const { campo, em, numero } = await abre(page);
  await expect(campo).toHaveValue("40"); await expect(campo).toHaveAccessibleName("Brilho"); await expect(campo).toHaveAttribute("aria-valuetext", "40%"); await expect(campo).toHaveAccessibleDescription("Luz quente");
  await page.mouse.move(...em(-27 + 7, BOLA)); await page.mouse.down(); await expect(campo).toHaveValue("40");
  for (let a = -20; a <= 7; a += 3) await page.mouse.move(...em(a, BOLA));
  await expect(campo).toHaveValue("50"); await expect(numero).toHaveText("50");
  for (let a = 10; a <= 172; a += 3) await page.mouse.move(...em(a, BOLA));
  await expect(campo).toHaveValue("100");
  for (let a = 169; a >= 115; a -= 3) await page.mouse.move(...em(a, BOLA));
  await expect(campo).toHaveValue("90"); await page.mouse.up();
  await page.mouse.move(...em(0, BOLA)); await expect(campo).toHaveValue("90");
});
test("tocar no sulco ou num risco leva até ali; clicar no meio não muda nada", async ({ page }) => {
  const { campo, em, numero } = await abre(page);
  await page.mouse.click(...em(0, BOLA)); await expect(campo).toHaveValue("50"); await expect(numero).toHaveText("50");
  await page.mouse.click(...em(134, 0.95)); await expect(campo).toHaveValue("100");
  await page.mouse.click(...em(20, 0.4)); await expect(campo).toHaveValue("100");
});
test("teclado, com o anel de foco só para quem usa teclado", async ({ page }) => {
  const { campo, em, peca } = await abre(page), anel = peca.locator(".ob-arco__prato");
  await page.mouse.click(...em(90, 0.4)); await expect(campo).toBeFocused(); await expect(anel).toHaveCSS("outline-style", "none");
  await page.keyboard.press("ArrowRight"); await expect(campo).toHaveValue("45"); await expect(anel).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("End"); await expect(campo).toHaveValue("100"); await page.keyboard.press("Home"); await expect(campo).toHaveValue("0");
});
test("rolar por cima muda o valor sem mexer na página", async ({ page }) => {
  const { campo, em } = await abre(page); await page.setViewportSize({ width: 960, height: 520 });
  await page.mouse.move(...em(0, 0.4)); await page.mouse.wheel(0, -200); await expect(campo).toHaveValue("50"); expect(await page.evaluate(() => scrollY)).toBe(0);
});
test("desligar recolhe o arco e guarda o valor; ligar o traz de volta", async ({ page }) => {
  const { campo, em, numero, peca } = await abre(page), chave = page.getByRole("switch", { name: "Sala" }), giro = () => peca.locator(".ob-arco__disco").evaluate((n) => (n as HTMLElement).style.getPropertyValue("--giro"));
  await expect(peca.locator(".ob-arco__desligado")).toHaveCSS("opacity", "0"); expect(await giro()).toBe("-27.00deg");
  await chave.click(); await expect(campo).toBeDisabled(); await expect(campo).toHaveAttribute("aria-valuetext", "Desligado"); await expect(campo).toHaveValue("40");
  await expect(peca.locator(".ob-arco__desligado")).toHaveCSS("opacity", "1"); await expect(peca.locator(".ob-arco__ligado")).toHaveCSS("opacity", "0"); expect(await giro()).toBe("-135.00deg");
  await expect(peca.locator(".ob-traco > circle")).toHaveCSS("visibility", "hidden");
  await page.mouse.click(...em(0, BOLA)); await expect(campo).toHaveValue("40");
  await chave.click(); await expect(campo).toBeEnabled(); expect(await giro()).toBe("-27.00deg"); await expect(numero).toHaveText("40");
});
test("trocar o que se ajusta muda nome, limites e unidade", async ({ page }) => {
  const { campo, numero, peca } = await abre(page);
  await page.getByRole("radio", { name: "Clima" }).or(page.getByRole("button", { name: "Clima" })).first().click();
  await expect(campo).toHaveAccessibleName("Temperatura"); await expect(campo).toHaveAttribute("min", "16"); await expect(campo).toHaveAttribute("aria-valuetext", "22°"); await expect(numero).toHaveText("22°"); await expect(peca.locator("small")).toHaveCount(0);
  await expect(page.getByRole("slider", { name: "Volume máximo" })).toBeDisabled();
});
test.describe("com movimento", () => {
  test.use({ reducedMotion: "no-preference" } as object);
  test("o arco viaja até o valor, o número rola e não sobra cópia", async ({ page }) => {
    const { em, numero, peca } = await abre(page);
    await page.evaluate(() => { const w = window as unknown as { visto: Set<string>; copias: number }; w.visto = new Set(); w.copias = 0; const no = document.querySelector(".ob-arco")!; const olha = () => { w.visto.add(no.querySelector("strong")!.textContent!); w.copias = Math.max(w.copias, no.querySelectorAll("[data-copia]").length); requestAnimationFrame(olha); }; olha(); });
    await page.mouse.click(...em(108, BOLA)); await expect(numero).toHaveText("90"); await expect(peca.locator("[data-copia]")).toHaveCount(0);
    const v = await page.evaluate(() => { const w = window as unknown as { visto: Set<string>; copias: number }; return { n: w.visto.size, copias: w.copias }; });
    expect(v.n).toBeGreaterThan(4); expect(v.copias).toBe(1);
  });
});
test("nada passa da caixa da peça, para a tela do celular não rolar de lado", async ({ page }) => {
  await abre(page);
  const sobra = await page.locator(".ob-arco").evaluateAll((pecas) => pecas.map((p) => { const c = p.getBoundingClientRect(); return Math.max(...[...p.querySelectorAll("*")].map((x) => x.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => Math.max(c.left - r.left, r.right - c.right))); }));
  expect(sobra.length).toBeGreaterThan(0); for (const s of sobra) expect(s).toBeLessThanOrEqual(0.5);
});
