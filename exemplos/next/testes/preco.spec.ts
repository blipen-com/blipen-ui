import { expect, test } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// A tabela de preço em uso: as pessoas, o período, os planos que passam à frente e o cartão que vira.
test("PricingTable: escolhe o período, as pessoas e o plano", async ({ page }) => {
  await biscoitos(page, { idioma: "pt-BR", tema: "light" });
  await page.setViewportSize({ width: 900, height: 1200 });
  await page.goto("/pecas/PricingTable"); await hidratada(page);
  const fileira = page.locator(".ob-precos").first(), carrossel = page.locator(".ob-precos").nth(1), frente = carrossel.locator("[data-frente]");
  // em fileira, todos se usam; no carrossel, só o da frente, e isso só depois que a peça mede a própria largura: por isso a espera
  const parados = (t: typeof fileira) => t.locator(".ob-preco").evaluateAll((l) => l.map((e) => (e as HTMLElement).inert));
  await expect.poll(() => parados(carrossel)).toEqual([true, false, true]); expect(await parados(fileira)).toEqual([false, false, false]);
  // a barra das pessoas ocupa a largura do cartão: o nome de classe dela já foi usado por outra peça, que a encolheu para 40 px
  for (const barra of await page.locator(".ob-regua").all()) expect(await barra.evaluate((e) => (e as HTMLElement).offsetWidth / (e.parentElement as HTMLElement).clientWidth)).toBeGreaterThan(0.6);
  await fileira.getByText("Anual", { exact: true }).click();
  await expect(fileira.getByText("Cobrança anual · economia de R$ 24")).toBeVisible();
  await frente.getByRole("slider").focus(); for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
  await expect(frente.getByRole("slider")).toHaveAttribute("aria-valuetext", /5 pessoas, R\$\s95 por mês/);
  await frente.getByRole("button", { name: "Escolher Pro" }).click();
  await expect(frente.getByRole("heading", { name: "Boas-vindas ao plano Pro" })).toBeFocused();
  // o traço laranja de uma face não aparece na outra: nem o controle de pessoas no verso, nem o círculo na frente
  const tracos = (face: string) => frente.locator(face + " .ob-traco > :not(defs)").evaluateAll((l) => l.map((e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true })));
  await expect.poll(() => tracos(".ob-preco__face--verso")).toEqual([true]); expect(await tracos(".ob-preco__face:not(.ob-preco__face--verso)")).toEqual([false]);
  await frente.getByRole("button", { name: "Ver os planos" }).click();
  await expect(frente.getByRole("button", { name: "Escolher Pro" })).toBeFocused();
  expect(await tracos(".ob-preco__face:not(.ob-preco__face--verso)")).toEqual([true]); expect(await tracos(".ob-preco__face--verso")).toEqual([false]);
  await frente.getByRole("button", { name: "Escolher Pro" }).click(); await expect(carrossel.locator("[data-verso]")).toHaveCount(1);
  // passar para outro plano desvira o que ficou para trás
  await carrossel.getByRole("button", { name: "Ver o plano Equipe" }).click();
  await expect(frente.getByRole("heading", { name: "Equipe" })).toBeVisible(); await expect(carrossel.locator("[data-verso]")).toHaveCount(0);
});
