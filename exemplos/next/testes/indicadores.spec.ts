import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, IDIOMAS, ouve } from "./comum";
// StatCard e TrendChart, nas páginas de prévia: leitura dos valores, medidas e largura fluida.
const abre = async (page: Page, peca: string) => { await page.goto("/pecas/" + peca); await hidratada(page); };
const NOTA = "Nota de segurança por mês";

test("gráfico: o ponteiro marca o ponto mais próximo e, ao sair, volta ao destacado", async ({ page }) => {
  await abre(page, "TrendChart");
  const area = page.getByRole("slider", { name: NOTA }), etiqueta = page.locator(".ob-grafico").first().locator(".ob-grafico__etiqueta"), c = (await area.boundingBox())!;
  await expect(etiqueta).toContainText("set"); // initialPoint
  await page.mouse.move(c.x + c.width * (2.3 / 11), c.y + 20);
  await expect(etiqueta).toHaveText("mar202660 pontos202554 pontos");
  await page.mouse.move(c.x + c.width * (4 / 11), c.y + 20);
  await expect(etiqueta).toHaveText("mai2026sem valor202555 pontos");
  await page.mouse.move(c.x + c.width / 2, c.y - 300 < 0 ? c.y + c.height + 80 : c.y - 300);
  await expect(etiqueta).toContainText("set");
});
test("gráfico: o teclado anda, vai às pontas e sai, e o leitor de tela recebe os valores", async ({ page }) => {
  await abre(page, "TrendChart");
  const area = page.getByRole("slider", { name: NOTA }), ouvido = (v: string) => expect(area).toHaveAttribute("aria-valuetext", v);
  await page.keyboard.press("Tab"); await expect(area).toBeFocused();
  expect(await area.evaluate((e) => getComputedStyle(e).outlineStyle)).toBe("solid");
  await ouvido("set: 2026 75 pontos, 2025 59 pontos");
  await page.keyboard.press("ArrowRight"); await ouvido("out: 2026 74 pontos, 2025 62 pontos");
  await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); await ouvido("ago: 2026 71 pontos, 2025 60 pontos");
  await page.keyboard.press("Home"); await page.keyboard.press("ArrowLeft"); await ouvido("jan: 2026 58 pontos, 2025 49 pontos");
  await page.keyboard.press("End"); await page.keyboard.press("ArrowRight"); await ouvido("dez: 2026 82 pontos, 2025 63 pontos");
  await page.keyboard.press("Escape"); await ouvido("set: 2026 75 pontos, 2025 59 pontos");
  const tabela = page.getByRole("table", { name: NOTA });
  await expect(tabela.getByRole("row")).toHaveCount(13); await expect(tabela.getByRole("row", { name: "mai" })).toContainText("sem valor");
});
test("miniatura: a etiqueta só aparece no uso, e o toque a deixa aberta", async ({ browser }) => {
  const contexto = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 800 }, locale: "pt-BR", baseURL: "http://127.0.0.1:3330" }), page = await contexto.newPage();
  await abre(page, "StatCard");
  const mini = page.locator(".ob-grafico").first(), etiqueta = mini.locator(".ob-grafico__etiqueta"), c = (await mini.locator(".ob-grafico__area").boundingBox())!;
  await expect(etiqueta).toHaveCount(0); await expect(mini.locator("[data-marcado]")).toHaveCount(1);
  await page.touchscreen.tap(c.x + 2, c.y + 20);
  await expect(etiqueta).toHaveText("jul64 pontos");
  await page.touchscreen.tap(200, 790); await expect(etiqueta).toHaveCount(0);
  await contexto.close();
});
test("cartões na mesma linha: mesma altura e rodapé na mesma posição", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 }); await abre(page, "StatCard");
  const caixas = await page.locator(".ob-indicador").evaluateAll((l) => l.map((e) => { const r = e.getBoundingClientRect(), p = e.querySelector(".ob-indicador__pe")?.getBoundingClientRect(); return { topo: Math.round(r.top), alto: Math.round(r.height), pe: p && Math.round(p.bottom) }; }));
  const primeira = caixas.filter((c) => c.topo === caixas[0].topo);
  expect(primeira).toHaveLength(3); expect(new Set(primeira.map((c) => c.alto)).size).toBe(1); expect(new Set(primeira.map((c) => c.pe)).size).toBe(1);
});
test("cartão: carregar não muda o tamanho", async ({ page }) => {
  await abre(page, "StatCard");
  // fora da grade, cada um com a sua altura: rótulo, valor, variação e rodapé, com e sem o esqueleto
  const alturas = await page.evaluate(() => ["Senhas repetidas", "Dispositivos"].map((nome) => {
    const c = [...document.querySelectorAll<HTMLElement>(".ob-indicador")].find((e) => e.textContent!.startsWith(nome))!, copia = c.cloneNode(true) as HTMLElement;
    copia.style.cssText = "position:absolute;width:260px"; document.querySelector(".ob")!.append(copia); const alto = copia.getBoundingClientRect().height; copia.remove(); return alto;
  }));
  expect(alturas[0]).toBe(alturas[1]);
});
for (const largura of [320, 768]) test(`a ${largura}px nada passa da tela, também com o ponto da ponta marcado`, async ({ page }) => {
  await page.setViewportSize({ width: largura, height: 800 });
  for (const peca of ["StatCard", "TrendChart"]) {
    await abre(page, peca);
    for (const tecla of ["Home", "End"]) {
      const area = page.getByRole("slider").first(); await area.focus(); await page.keyboard.press(tecla);
      const c = (await page.locator(".ob-grafico__etiqueta").first().boundingBox())!;
      expect(c.x).toBeGreaterThanOrEqual(0); expect(c.x + c.width).toBeLessThanOrEqual(largura);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(largura);
    }
  }
});
test("as duas peças nos seis idiomas, sem aviso de hidratação", async ({ page, request }) => {
  const SUBIU: Record<string, string> = { "pt-BR": "subiu 6", en: "up 6", es: "subió 6", fr: "en hausse de 6", de: "um 6 pontos gestiegen", it: "in aumento di 6" };
  const VAZIO: Record<string, string> = { "pt-BR": "Ainda não há valores", en: "No values yet", es: "Todavía no hay valores", fr: "Aucune valeur pour l", de: "Noch keine Werte", it: "Non ci sono ancora valori" };
  const queixas = ouve(page);
  for (const idioma of IDIOMAS) {
    await biscoitos(page, { idioma });
    for (const [peca, texto] of [["StatCard", SUBIU[idioma]], ["TrendChart", VAZIO[idioma]]]) {
      expect(await (await request.get("/pecas/" + peca, { headers: { cookie: "idioma=" + idioma } })).text()).toContain(texto);
      await abre(page, peca); await expect(page.locator("#previa")).toContainText(texto);
    }
  }
  expect(queixas).toEqual([]);
});
