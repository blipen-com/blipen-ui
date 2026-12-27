import { expect, test } from "@playwright/test";
import { biscoitos, hidratada, IDIOMAS, ouve, PECAS } from "./comum";

test("são 61 peças", () => { expect(PECAS).toHaveLength(61); });
for (const nome of PECAS) test(`${nome}: o servidor desenha e o navegador assume sem aviso`, async ({ page, request }) => {
  const html = await (await request.get("/pecas/" + nome)).text();
  expect(html, "o HTML já traz a peça").toMatch(/<div id="previa"><[a-z]/);
  const queixas = ouve(page);
  // quem pede menos movimento recebe outro desenho no navegador: as duas formas têm de bater com o servidor
  for (const reducedMotion of ["reduce", "no-preference"] as const) { await page.emulateMedia({ reducedMotion }); await page.goto("/pecas/" + nome); await hidratada(page); await page.waitForTimeout(300); }
  expect(queixas).toEqual([]);
});
for (const idioma of IDIOMAS) test(`página do servidor em ${idioma}, clara e escura, sem aviso`, async ({ page }) => {
  const queixas = ouve(page);
  for (const tema of ["dark", "light"]) {
    await page.emulateMedia({ reducedMotion: tema === "dark" ? "reduce" : "no-preference" });
    await biscoitos(page, { idioma, tema });
    await page.goto("/"); await hidratada(page); await page.waitForTimeout(300);
    expect(await page.locator("html").getAttribute("lang")).toBe(idioma);
    expect(await page.locator("html").getAttribute("data-theme")).toBe(tema);
  }
  expect(queixas).toEqual([]);
});
