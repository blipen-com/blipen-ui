import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// LoadMore na página de prévia: com a conta, sem total, com uma falha antes, e já no fim.
const abre = async (page: Page, tema: "light" | "dark" = "light", idioma = "pt-BR") => { await biscoitos(page, { tema, idioma }); await page.goto("/pecas/LoadMore"); await hidratada(page); };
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
// Onde estão a frase da falha e o botão, e se alguma palavra foi partida: cada palavra tem de caber em uma linha só.
const mede = (page: Page) => page.locator(".ob-mais").nth(2).evaluate((e) => {
  const frase = e.querySelector(".ob-mais__falha > span")!, no = frase.firstChild as Text, r = document.createRange(), f = frase.getBoundingClientRect(), b = e.querySelector("button")!.getBoundingClientRect(), c = e.getBoundingClientRect();
  const topos = (de: number, ate: number) => { r.setStart(no, de); r.setEnd(no, ate); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; };
  const partidas = [...no.data.matchAll(/\S+/g)].filter((m) => topos(m.index, m.index + m[0].length) > 1).map((m) => m[0]);
  return { linhas: topos(0, no.length), partidas, aoLado: b.left >= f.right && b.top < f.bottom, embaixo: b.top >= f.bottom, sobraDireita: Math.abs(c.right - b.right), passa: document.documentElement.scrollWidth - innerWidth };
});
for (const idioma of ["pt-BR", "en", "es", "fr", "de", "it"]) test(`falha em tela estreita, ${idioma}: o botão fica à direita e a frase quebra; com letra de 200%, ele desce só se uma palavra não couber`, async ({ browser }) => {
  const contexto = await browser.newContext({ viewport: { width: 320, height: 800 }, hasTouch: true, isMobile: true }), page = await contexto.newPage();
  await abre(page, "light", idioma); const { mais, botao } = lista(page, 2); await botao.click(); await expect(mais.getByRole("alert")).toBeVisible(); await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 800 }); const m = await mede(page);
    expect(m).toMatchObject({ aoLado: true, partidas: [], passa: 0 }); expect(m.sobraDireita).toBeLessThan(1); if (width === 320) expect(m.linhas).toBeGreaterThan(1);
  }
  await page.addStyleTag({ content: ".ob .ob-mais.ob-mais { font-size: 28px; line-height: 40px; } .ob .ob-mais .ui-buttonc.ui-buttonc.ui-buttonc.ui-buttonc { font-size: 26px; }" });
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 800 }); const m = await mede(page);
    expect(m).toMatchObject({ partidas: [], passa: 0 }); expect(m.aoLado || m.embaixo).toBe(true); expect(m.sobraDireita).toBeLessThan(1);
    if (idioma === "de") expect(m.embaixo).toBe(true);
  }
  await contexto.close();
});
