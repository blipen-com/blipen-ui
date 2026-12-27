import { expect, test } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// PermissionFlow em uso: permitir, seguir, resumo, teclado e coluna estreita.
test.beforeEach(async ({ page }) => { await biscoitos(page, { tema: "dark", idioma: "pt-BR" }); await page.goto("/pecas/PermissionFlow"); await hidratada(page); });

for (const movimento of ["reduce", "no-preference"] as const) test(`permitir e seguir até o resumo (${movimento})`, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: movimento });
  const queixas = ouve(page), f = page.locator(".ob-fluxo").first(), seguir = f.getByRole("button", { name: "Continuar" });
  await expect(f.getByRole("switch")).toHaveCount(1); // as outras etapas ficam fora do alcance
  await f.getByRole("switch", { name: "Notificações" }).click();
  await expect(f.locator(".ob-permissao").first()).toContainText("Permitido"); await expect(f.locator(".ob-sinal__conta")).toHaveCSS("opacity", "1");
  await seguir.click(); await expect(f.getByRole("status")).toHaveText("Etapa 2 de 3. Veja o que há por perto");
  await expect(f.getByRole("switch", { name: "Localização" })).not.toBeChecked();
  await expect(seguir).toBeFocused(); await page.keyboard.press("Enter"); // segue sem permitir
  await f.getByRole("switch", { name: "Câmera" }).focus(); await page.keyboard.press("Space"); await expect(f.getByRole("switch", { name: "Câmera" })).toBeChecked();
  await seguir.click(); await expect(f.getByRole("status")).toHaveText("Concluído. Tudo pronto");
  await expect(f.getByRole("listitem")).toHaveText(["Notificações: Permitido", "Localização: Não permitido", "Câmera: Permitido"]);
  await expect(f.getByRole("button", { name: "Pular" })).toHaveCount(0); await expect(f.getByRole("button", { name: "Concluir" })).toBeFocused();
  await page.waitForTimeout(700); // a etapa da vez para bem no meio do cartão
  const c = (await f.boundingBox())!, e = (await f.locator(".ob-fluxo__etapa:not([data-fora])").boundingBox())!;
  expect(Math.abs(c.x - e.x)).toBeLessThan(1); expect(queixas).toEqual([]);
});
test("em coluna estreita nada sai do cartão", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.addStyleTag({ content: ".ob-fluxo { width: 100% !important; }" });
  for (const x of await page.locator(".ob-fluxo__topo, .ob-fluxo__etapa, .ob-permissao, .ob-fluxo__texto").all()) expect(await x.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
