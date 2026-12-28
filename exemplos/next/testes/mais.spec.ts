import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// LoadMore na página de prévia: com a conta, sem total, com uma falha antes, e já no fim.
const abre = async (page: Page, tema: "light" | "dark" = "light") => { await biscoitos(page, { tema, idioma: "pt-BR" }); await page.goto("/pecas/LoadMore"); await hidratada(page); };
const lista = (page: Page, i: number) => { const s = page.locator("section").nth(i); return { linhas: s.locator(".ob-card > div"), mais: s.locator(".ob-mais"), botao: s.locator(".ob-mais button"), diz: s.locator(".ob-mais [role=status]") }; };

test("busca em partes: um pedido por vez, linhas paradas, aviso uma vez e foco no fim", async ({ page }) => {
  await abre(page); const { linhas, mais, botao, diz } = lista(page, 0);
  await expect(mais).toContainText("3 de 8"); await expect(diz).toHaveText("");
  // conta o que o leitor de tela ouviria
  await diz.evaluate((e) => { const w = window as unknown as { ditos: string[] }; w.ditos = []; new MutationObserver(() => { if (e.textContent) w.ditos.push(e.textContent); }).observe(e, { childList: true, characterData: true, subtree: true }); });
  const antes = await linhas.first().boundingBox();
  await botao.focus(); await botao.evaluate((e: HTMLElement) => { e.click(); e.click(); });
  await expect(botao).toHaveAttribute("aria-busy", "true"); await expect(botao).toBeFocused(); expect(await linhas.first().boundingBox()).toEqual(antes);
  await expect(linhas).toHaveCount(6); await expect(botao).not.toHaveAttribute("aria-busy", "true"); await expect(botao).toBeFocused(); await expect(diz).toHaveText("3 linhas novas");
  await page.waitForTimeout(1200); await expect(linhas).toHaveCount(6); // o segundo toque não buscou nada
  await page.keyboard.press("Enter"); await expect(linhas).toHaveCount(8);
  await expect(botao).toHaveCount(0); await expect(mais.locator("p")).toHaveText("8 de 8"); await expect(mais.locator("p")).toBeFocused(); await expect(diz).toHaveText("2 linhas novas");
  expect(await page.evaluate(() => (window as unknown as { ditos: string[] }).ditos)).toEqual(["3 linhas novas", "2 linhas novas"]);
});
test("sem total: só o botão, à direita, e no fim o foco vai para um texto que só o leitor de tela lê", async ({ page }) => {
  await abre(page); const { linhas, mais, botao } = lista(page, 1);
  const [a, b] = [await mais.boundingBox(), await botao.boundingBox()]; expect(Math.abs(a!.x + a!.width - b!.x - b!.width)).toBeLessThan(1);
  await expect(mais.locator("p")).toHaveCount(0);
  await botao.focus(); await page.keyboard.press("Enter"); await expect(linhas).toHaveCount(6); await expect(botao).not.toHaveAttribute("aria-busy", "true"); await page.keyboard.press("Enter");
  await expect(botao).toHaveCount(0); await expect(mais.locator("p")).toHaveText("Fim da lista"); await expect(mais.locator("p")).toBeFocused();
});
test("falha: a frase no lugar da conta, tentar de novo, e as linhas continuam", async ({ page }) => {
  await abre(page); const { linhas, mais, botao, diz } = lista(page, 2);
  await botao.focus(); await page.keyboard.press("Enter");
  await expect(mais.getByRole("alert")).toHaveText("Não deu para buscar o resto."); await expect(botao).toHaveText("Tentar de novo"); await expect(botao).toBeFocused();
  await expect(mais.locator(".ob-mais__conta")).toHaveCount(0); await expect(linhas).toHaveCount(3); await expect(diz).toHaveText("");
  await page.keyboard.press("Enter"); await expect(linhas).toHaveCount(6); await expect(mais.getByRole("alert")).toHaveCount(0); await expect(mais).toContainText("6 de 8"); await expect(botao).toHaveText("Ver mais");
});
test("quem saiu do botão não é puxado de volta quando ele some", async ({ page }) => {
  await abre(page); const { botao } = lista(page, 0), outro = lista(page, 1).botao;
  await botao.click(); await expect(botao).not.toHaveAttribute("aria-busy", "true"); await botao.click(); await outro.focus();
  await expect(botao).toHaveCount(0); await expect(outro).toBeFocused();
});
test("a 320px nada passa da tela, também na falha e com o dedo", async ({ browser }) => {
  const contexto = await browser.newContext({ viewport: { width: 320, height: 800 }, hasTouch: true, isMobile: true }), page = await contexto.newPage();
  await abre(page); const { mais, botao } = lista(page, 2);
  expect((await botao.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await botao.click(); await expect(mais.getByRole("alert")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await contexto.close();
});
