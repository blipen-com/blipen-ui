import { expect, test } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// Calendar em uso: toque, setas, teclado, troca de mês e coluna estreita.
test.beforeEach(async ({ page }) => { await biscoitos(page, { tema: "dark", idioma: "pt-BR" }); await page.goto("/pecas/Calendar"); await hidratada(page); });
const dia = (n: string) => new RegExp(`, ${n} de `);

test("tocar em um dia leva o disco, o destaque e a agenda", async ({ page }) => {
  const queixas = ouve(page), cal = page.locator(".ob-cal").first();
  await cal.getByRole("button", { name: dia("23") }).click();
  await expect(cal.locator(".ob-cal__numero")).toHaveText("23"); await expect(cal.locator(".ob-cal__nome")).toContainText("Quarta-feira");
  await expect(cal.locator(".ob-cal__agenda li")).toHaveCount(2); await expect(cal.locator(".ob-cal__agenda")).toContainText("Voo para Lisboa");
  await page.waitForTimeout(600);
  const d = (await cal.locator(".ob-cal__disco").boundingBox())!, b = (await cal.locator("[data-escolhido]").boundingBox())!;
  expect(Math.abs(d.x - b.x)).toBeLessThan(1); expect(Math.abs(d.y - b.y)).toBeLessThan(1);
  await cal.getByRole("button", { name: dia("26") }).click(); await expect(cal.locator(".ob-cal__agenda li")).toHaveCount(1);
  expect(queixas).toEqual([]);
});
test("de semana para mês o cartão cresce, e os dias escondidos ficam fora do alcance", async ({ page }) => {
  const cal = page.locator(".ob-cal").first(), antes = (await cal.boundingBox())!.height;
  await expect(cal.getByRole("button", { name: dia("10") })).toHaveCount(0);
  await cal.getByRole("radio", { name: "Mês" }).click(); await page.waitForTimeout(600);
  expect((await cal.boundingBox())!.height - antes).toBeCloseTo(4 * 44, 0);
  await expect(cal.getByRole("button", { name: dia("10") })).toBeVisible();
  const d = (await cal.locator(".ob-cal__disco").boundingBox())!, b = (await cal.locator("[data-escolhido]").boundingBox())!;
  expect(Math.abs(d.y - b.y)).toBeLessThan(1);
});
test("setas e teclado passam de mês, e o foco acompanha", async ({ page }) => {
  const cal = page.locator(".ob-cal").nth(1), nome = cal.locator(".ob-cal__nome"), numero = cal.locator(".ob-cal__numero");
  await cal.getByRole("button", { name: "Próximo mês" }).click(); await expect(nome).toContainText("Janeiro de 2027");
  await cal.getByRole("button", { name: "Mês anterior" }).click(); await expect(nome).toContainText("Dezembro de 2026");
  await cal.locator("[data-escolhido]").focus();
  await page.keyboard.press("ArrowDown"); await expect(numero).toHaveText("30");
  await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight"); await expect(numero).toHaveText("1"); await expect(nome).toContainText("Janeiro de 2027");
  await expect(cal.locator("[data-escolhido]")).toBeFocused();
  await page.keyboard.press("Home"); await expect(numero).toHaveText("27");
  await page.keyboard.press("PageUp"); await expect(nome).toContainText("Novembro de 2026"); await expect(cal.locator("[data-escolhido]")).toBeFocused();
  // um dia do mês vizinho, tocado, leva a ele
  await cal.locator("[data-outro]").last().click(); await expect(nome).toContainText("Dezembro de 2026"); await expect(cal.locator("[data-escolhido]")).toBeFocused();
});
test("em coluna estreita nada sai do cartão", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.addStyleTag({ content: ".ob-cal { width: 100% !important; }" });
  for (const x of await page.locator(".ob-cal__topo, .ob-cal__data, .ob-cal__sulco, .ob-cal__pe").all()) expect(await x.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
