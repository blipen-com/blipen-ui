import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// ScrollSelect em uso: arrastar, rolar, teclado, limites e o que muda por fora.
async function abre(page: Page) {
  await biscoitos(page, { tema: "light", idioma: "pt-BR" });
  await page.setViewportSize({ width: 760, height: 900 });
  await page.goto("/pecas/ScrollSelect"); await hidratada(page);
  const peca = page.locator(".ob-roda").first(), campo = peca.getByRole("slider"), r = (await peca.boundingBox())!;
  /** um ponto da peça: graus a partir do alto, no sentido do relógio, e distância do meio, de 0 a 1 */
  const em = (graus: number, d: number) => [r.x + r.width / 2 + Math.sin(graus * Math.PI / 180) * d * r.width / 2, r.y + r.height / 2 - Math.cos(graus * Math.PI / 180) * d * r.height / 2] as const;
  return { peca, campo, em, numero: peca.locator("strong") };
}
test("arrastar segue a mão sem saltar, para no fim e espera por ela na volta", async ({ page }) => {
  const { campo, em, numero, peca } = await abre(page);
  await expect(campo).toHaveValue("30"); await expect(campo).toHaveAccessibleName("Raio");
  await page.mouse.move(...em(90, 0.5)); await page.mouse.down(); await expect(campo).toHaveValue("30");
  for (let a = 90; a <= 144; a += 6) await page.mouse.move(...em(a, 0.5));
  await expect(campo).toHaveValue("50"); await expect(numero).toHaveText("50");
  for (let a = 150; a <= 144 + 135 + 27; a += 6) await page.mouse.move(...em(a, 0.5));
  await expect(campo).toHaveValue("100");
  for (let a = 300; a >= 252; a -= 6) await page.mouse.move(...em(a, 0.5));
  await expect(campo).toHaveValue("90"); await page.mouse.up();
  await page.mouse.move(...em(0, 0.5)); await expect(campo).toHaveValue("90");
  await expect(peca.locator(".ob-roda__risco[data-cheio]")).toHaveCount(45);
});
test("só o botão recebe o gesto: nos riscos, tocar, arrastar e rolar não mudam nada", async ({ page }) => {
  const { campo, em, peca } = await abre(page); await page.setViewportSize({ width: 760, height: 620 });
  for (const d of [0.7, 0.92]) {
    await page.mouse.click(...em(0, d)); await page.mouse.move(...em(90, d)); await page.mouse.down();
    for (let a = 90; a <= 144; a += 6) await page.mouse.move(...em(a, d));
    await expect(peca.locator("[data-pega]")).toHaveCount(0); await page.mouse.up();
  }
  await page.mouse.click(...em(20, 0.5)); await expect(campo).toHaveValue("30");
  // o arrasto que começou no botão vale também quando a mão passa pelos riscos
  await page.mouse.move(...em(90, 0.66)); await page.mouse.down(); await page.mouse.move(...em(90, 0.92));
  for (let a = 96; a <= 144; a += 6) await page.mouse.move(...em(a, 0.92));
  await expect(campo).toHaveValue("50"); await page.mouse.up();
  await page.waitForTimeout(300); await page.mouse.move(...em(0, 0.92)); await page.mouse.wheel(0, 60);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0); await expect(campo).toHaveValue("50");
});
test("teclado: setas, Page Up, Home e End, com o anel de foco só para quem usa teclado", async ({ page }) => {
  const { campo, em, peca } = await abre(page), anel = peca.locator(".ob-roda__sulco");
  await page.mouse.click(...em(90, 0.5)); await expect(campo).toBeFocused(); await expect(anel).toHaveCSS("outline-style", "none");
  await page.keyboard.press("ArrowRight"); await expect(campo).toHaveValue("31"); await expect(anel).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("End"); await expect(campo).toHaveValue("100"); await page.keyboard.press("Home"); await expect(campo).toHaveValue("0");
  await page.keyboard.press("PageUp"); await expect(campo).toHaveValue("10");
});
test("rolar por cima muda o valor; no fim, e quando o gesto vem de fora, a página rola", async ({ page }) => {
  const { campo, em } = await abre(page); await page.setViewportSize({ width: 760, height: 620 });
  const y = () => page.evaluate(() => scrollY);
  await page.mouse.move(...em(0, 0.5)); await page.mouse.wheel(0, -200); await expect(campo).toHaveValue("40"); expect(await y()).toBe(0);
  await page.waitForTimeout(300); await page.mouse.wheel(0, 2000); await expect(campo).toHaveValue("0"); expect(await y()).toBe(0);
  await page.waitForTimeout(300); await page.mouse.wheel(0, 60); await expect.poll(y).toBeGreaterThan(0); await expect(campo).toHaveValue("0");
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
  await page.mouse.move(3, 300); await page.mouse.wheel(0, 20); await page.mouse.move(...em(0, 0.5)); await page.mouse.wheel(0, -20); await expect(campo).toHaveValue("0");
});
test("trocar o que se ajusta muda nome e valor; passos quebrados, palavras e desligado", async ({ page }) => {
  const { campo, numero } = await abre(page);
  await page.getByRole("radio", { name: "Sombra" }).or(page.getByRole("button", { name: "Sombra" })).first().click();
  await expect(campo).toHaveAccessibleName("Sombra"); await expect(campo).toHaveValue("60"); await expect(numero).toHaveText("60");
  const volume = page.getByRole("slider", { name: "Volume" }), qualidade = page.getByRole("slider", { name: "Qualidade" }), minutos = page.getByRole("slider", { name: "Minutos" });
  await volume.focus(); await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight");
  await expect(volume).toHaveValue("0.65"); await expect(volume).toHaveAttribute("aria-valuetext", "65%");
  await qualidade.focus(); await page.keyboard.press("ArrowRight"); await expect(qualidade).toHaveAttribute("aria-valuetext", "Alta");
  await expect(minutos).toBeDisabled(); const m = (await page.locator(".ob-roda").last().boundingBox())!;
  await page.mouse.move(m.x + m.width * 0.75, m.y + m.height / 2); await page.mouse.down(); await page.mouse.move(m.x + m.width / 2, m.y + m.height * 0.75, { steps: 8 }); await page.mouse.up(); await expect(minutos).toHaveValue("10");
});
test.describe("com movimento", () => {
  test.use({ reducedMotion: "no-preference" } as object);
  test("a marca viaja até o valor, deixa rastro e assenta com um risco só", async ({ page }) => {
    const { em, numero, peca } = await abre(page), acesos = () => peca.locator(".ob-roda__risco > b").evaluateAll((l) => l.filter((b) => +(b as HTMLElement).style.opacity > 0).length);
    await page.evaluate(() => { const w = window as unknown as { visto: string[]; max: number }; w.visto = []; w.max = 0; const no = document.querySelector(".ob-roda")!; const olha = () => { w.visto.push(no.querySelector("strong")!.textContent!); w.max = Math.max(w.max, [...no.querySelectorAll<HTMLElement>(".ob-roda__risco > b")].filter((b) => +b.style.opacity > 0).length); requestAnimationFrame(olha); }; olha(); });
    await page.getByRole("radio", { name: "Sombra" }).or(page.getByRole("button", { name: "Sombra" })).first().click(); await expect(numero).toHaveText("60"); await expect.poll(acesos).toBe(1);
    const v = await page.evaluate(() => { const w = window as unknown as { visto: string[]; max: number }; return { n: new Set(w.visto).size, max: w.max }; });
    expect(v.n).toBeGreaterThan(5); expect(v.max).toBeGreaterThan(4);
    await expect(peca.locator(".ob-roda__risco[data-cheio]")).toHaveCount(30);
  });
});
