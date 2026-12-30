import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// ScrollRuler em uso: a lista leva o risco, a régua leva a lista, teclado, roda e lista curta.
async function abre(page: Page) {
  await biscoitos(page, { tema: "light", idioma: "pt-BR" });
  await page.setViewportSize({ width: 600, height: 700 });
  await page.goto("/pecas/ScrollRuler"); await hidratada(page);
  const regua = page.getByRole("slider", { name: "Rolar a lista" }), lista = page.getByRole("group", { name: "Itens" });
  await expect(regua).toBeVisible();
  return { regua, lista, caixa: (await regua.boundingBox())!, aceso: regua.locator("[data-aqui]"), dica: regua.locator(".ob-rolagem__dica"), parte: () => lista.evaluate((e) => e.scrollTop / (e.scrollHeight - e.clientHeight)) };
}
test("a lista leva o risco: um só aceso, os de trás sobem", async ({ page }) => {
  const { regua, lista, aceso } = await abre(page), todos = await regua.locator(".ob-rolagem__risco").count();
  expect(todos).toBe(Math.floor((500 - 28) / 11) + 1);
  await expect(aceso).toHaveCount(1); await expect(regua.locator("[data-cheio]")).toHaveCount(0);
  await lista.evaluate((e) => e.scrollTo(0, (e.scrollHeight - e.clientHeight) / 2));
  await expect(regua).toHaveAttribute("aria-valuenow", "50"); await expect(regua.locator("[data-cheio]")).toHaveCount(Math.round((todos - 1) / 2));
  await expect(aceso).toHaveCount(1);
});
test("arrastar leva a lista até a ponta, com a letra ao lado do dedo", async ({ page }) => {
  const { caixa: c, dica, parte, regua } = await abre(page), x = c.x + c.width / 2;
  await expect(dica).toHaveCSS("opacity", "0");
  await page.mouse.move(x, c.y + c.height / 2); await page.mouse.down(); await expect.poll(parte).toBeCloseTo(0.5, 1);
  await expect(dica).toHaveCSS("opacity", "1"); await expect(dica).not.toHaveText("");
  await page.mouse.move(x - 90, c.y + c.height + 60, { steps: 8 }); await expect.poll(parte).toBeCloseTo(1, 2);
  await expect(dica).toHaveText("Z"); await expect(regua).toHaveAttribute("aria-valuetext", "Z");
  await page.mouse.up(); await expect(dica).toHaveCSS("opacity", "0");
  await page.mouse.move(x, c.y + 20); expect(await parte()).toBeCloseTo(1, 2);
});
test("teclado e roda", async ({ page }) => {
  const { regua, parte, caixa: c } = await abre(page);
  await regua.focus(); await page.keyboard.press("End"); await expect.poll(parte).toBeCloseTo(1, 2);
  await page.keyboard.press("Home"); await expect.poll(parte).toBe(0);
  await page.keyboard.press("ArrowDown"); await expect(regua.locator("[data-cheio]")).toHaveCount(1);
  await page.keyboard.press("PageDown"); await expect.poll(parte).toBeGreaterThan(0.04);
  await expect(regua).toHaveCSS("outline-style", "solid");
  const antes = await parte(); await page.mouse.move(c.x + 20, c.y + 200); await page.mouse.wheel(0, 300); await expect.poll(parte).toBeGreaterThan(antes);
});
test("lista curta não tem régua, e ela volta quando a lista cresce", async ({ page }) => {
  const { regua, lista } = await abre(page);
  await lista.evaluate((e) => { e.firstElementChild!.setAttribute("data-antes", ""); (e.firstElementChild as HTMLElement).style.cssText += ";height:300px;overflow:hidden"; });
  await expect(regua).toBeHidden(); expect((await page.locator(".ob-rolagem").boundingBox())!.width).toBe(40);
  await lista.evaluate((e) => { (e.firstElementChild as HTMLElement).style.height = "auto"; }); await expect(regua).toBeVisible();
});
