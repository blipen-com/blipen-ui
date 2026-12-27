import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// GoalGauge, RankBars, StageFunnel, AskBar e PeriodPicker em uso, nas páginas de prévia.
const abre = async (page: Page, peca: string) => { await biscoitos(page, { tema: "light", idioma: "pt-BR" }); await page.goto("/pecas/" + peca); await hidratada(page); };

test("medidor: o traço vai até o valor, e a marca fica na meta", async ({ page }) => {
  await abre(page, "GoalGauge");
  const peca = page.getByRole("meter", { name: "Vendas de dezembro" }), traco = peca.locator(".ob-traco > circle");
  await expect(peca).toHaveAttribute("aria-valuetext", /70% da meta, Faltam R\$ 36 mil/);
  // 84 de 150, em dois terços de volta
  await expect.poll(async () => { const [cheio, volta] = (await traco.getAttribute("stroke-dasharray"))!.split(" ").map(Number); return Math.round((cheio / volta) * 1000); }).toBe(Math.round((84 / 150) * (2 / 3) * 1000));
});
test("ranking: as linhas trocam de lugar também na ordem de leitura", async ({ page }) => {
  await abre(page, "RankBars");
  const nomes = page.locator(".ob-ranking__nome");
  await expect(nomes).toHaveText(["Centro", "Norte", "Oeste", "Sul"]);
  await page.getByText("Trimestre", { exact: true }).click();
  await expect(nomes).toHaveText(["Norte", "Centro", "Oeste", "Sul"]);
  await expect(page.locator(".ob-ranking [data-primeiro]")).toContainText("R$ 112 mil"); await expect(page.locator(".ob-ranking [data-primeiro]")).toHaveCount(1);
});
test("pedido: mostra antes, aplica, desfaz, e o foco nunca se perde", async ({ page }) => {
  await abre(page, "AskBar");
  const campo = page.getByRole("textbox", { name: "Faça um pedido" }), envia = page.getByRole("button", { name: "Enviar pedido" }), estado = page.getByRole("status").first();
  await expect(envia).toHaveAttribute("aria-disabled", "true"); await envia.click({ force: true }); await expect(estado).toHaveText("");
  await page.getByRole("button", { name: "Preencher os dias que faltam" }).click();
  await expect(estado).toHaveText("Pensando no pedido"); await expect(campo).toHaveValue("Preencher os dias que faltam");
  const muda = page.getByRole("group", { name: "O que vai mudar" }); await expect(muda).toBeVisible(); await expect(envia).toBeFocused();
  await expect(estado).toHaveText("O que vai mudar. Terça, 22: sem dado passa a ser R$ 4 mil. Quinta, 24: sem dado passa a ser R$ 6 mil");
  await muda.getByRole("button", { name: "Aplicar" }).click();
  await expect(muda).toHaveCount(0); await expect(estado).toHaveText("Os dois dias entraram no gráfico."); await expect(campo).toHaveValue("");
  const volta = page.getByRole("button", { name: "Desfazer" }); await expect(volta).toBeFocused(); await volta.click();
  await expect(volta).toHaveCount(0); await expect(campo).toBeFocused();
});
test("pedido: resposta em texto, Esc desiste da espera e descarta a mudança", async ({ page }) => {
  await abre(page, "AskBar");
  const campo = page.getByRole("textbox"), estado = page.getByRole("status").first(), muda = page.getByRole("group", { name: "O que vai mudar" });
  await campo.fill("Comparar com novembro"); await campo.press("Enter"); await expect(estado).toHaveText("Dezembro está R$ 12 mil acima de novembro.");
  await campo.fill("Preencher os dias que faltam"); await campo.press("Enter"); await expect(estado).toHaveText("Pensando no pedido"); await campo.press("Escape"); await expect(estado).toHaveText("");
  await page.waitForTimeout(1100); await expect(muda).toHaveCount(0); // a resposta de quem desistiu não aparece
  await campo.press("Enter"); await expect(muda).toBeVisible(); await campo.press("Escape"); await expect(muda).toHaveCount(0); await expect(campo).toBeFocused(); await expect(campo).toHaveValue("Preencher os dias que faltam");
});
test("período: teclado, limites e o foco de volta no botão", async ({ page }) => {
  await abre(page, "PeriodPicker");
  const botao = page.getByRole("button", { name: /^Resultados: / }), painel = page.getByRole("dialog", { name: "Resultados" }), mes = (nome: string) => painel.getByRole("button", { name: nome });
  await expect(painel).toBeVisible(); await botao.click(); await expect(painel).toHaveCount(0);
  await botao.focus(); await page.keyboard.press("Enter"); await expect(mes("Outubro de 2026")).toBeFocused(); await expect(mes("Outubro de 2026")).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("End"); await expect(mes("Dezembro de 2026")).toBeFocused(); await page.keyboard.press("ArrowRight"); await expect(mes("Dezembro de 2026")).toBeFocused(); // o último
  await page.keyboard.press("PageUp"); await page.keyboard.press("PageUp"); await page.keyboard.press("PageUp"); await expect(mes("Março de 2024")).toBeFocused(); // o primeiro
  await expect(mes("Fevereiro de 2024")).toBeDisabled(); await expect(mes("Ano anterior")).toBeDisabled();
  await page.keyboard.press("Escape"); await expect(painel).toHaveCount(0); await expect(botao).toBeFocused(); await expect(botao).toHaveText("Outubro de 2026");
  await botao.click(); await mes("Ano anterior").click(); await mes("Maio de 2025").click();
  await expect(painel).toHaveCount(0); await expect(botao).toHaveText("Maio de 2025"); await expect(botao).toBeFocused();
  await botao.click(); await page.mouse.click(700, 280); await expect(painel).toHaveCount(0);
});
test("a 320px nada passa da tela", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const peca of ["GoalGauge", "RankBars", "StageFunnel", "AskBar", "PeriodPicker"]) {
    await abre(page, peca); expect(await page.evaluate(() => document.documentElement.scrollWidth), peca).toBeLessThanOrEqual(320);
    if (peca === "GoalGauge") expect(await page.locator(".ob-meta").first().evaluate((e) => { const c = e.getBoundingClientRect(); return [...e.querySelectorAll("span, small")].every((x) => { const r = x.getBoundingClientRect(); return r.left >= c.left - 0.5 && r.right <= c.right + 0.5; }); })).toBe(true); // nem o traço nem o nome da meta saem da peça
    if (peca === "PeriodPicker") { const c = (await page.getByRole("dialog").boundingBox())!; expect(c.x).toBeGreaterThanOrEqual(0); expect(c.x + c.width).toBeLessThanOrEqual(320); }
  }
});
test.describe("com movimento", () => {
  test.use({ reducedMotion: "no-preference" } as object);
  test("ranking: a linha desliza e o número passa pelos valores do caminho", async ({ page }) => {
    const queixas = ouve(page); await abre(page, "RankBars");
    await page.evaluate(() => { const w = window as unknown as { visto: Set<string>; maior: number }; w.visto = new Set(); w.maior = 0; const olha = () => { const li = document.querySelector<HTMLElement>('.ob-ranking [data-id="Norte"]')!; w.visto.add(li.querySelector("b")!.textContent!); w.maior = Math.max(w.maior, Math.abs(parseFloat(getComputedStyle(li).translate.split(" ")[1]) || 0)); requestAnimationFrame(olha); }; olha(); });
    await page.getByText("Trimestre", { exact: true }).click(); await expect(page.locator('.ob-ranking [data-id="Norte"] b')).toHaveText("R$ 112 mil");
    const v = await page.evaluate(() => { const w = window as unknown as { visto: Set<string>; maior: number }; return { n: w.visto.size, maior: w.maior }; });
    expect(v.n).toBeGreaterThan(4); expect(v.maior).toBeGreaterThan(20); expect(queixas).toEqual([]);
  });
});
