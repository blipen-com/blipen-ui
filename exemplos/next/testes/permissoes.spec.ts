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
test("negada, o ícone se cala, fica riscado e o risco sai ao pedir de novo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const queixas = ouve(page), f = page.locator(".ob-fluxo").first(), disco = f.locator(".ob-sinal").nth(1), risco = disco.locator(".ob-sinal__risco"), chave = f.getByRole("switch", { name: "Localização" });
  // anota cada animação quando ela começa: olhar as que estão no ar depende de chegar a tempo, e máquina lenta não chega
  await disco.evaluate((e) => { const w = window as unknown as { comecou: string[] }; w.comecou = []; e.addEventListener("animationstart", (a) => w.comecou.push((a as AnimationEvent).animationName)); });
  await f.getByRole("button", { name: "Continuar" }).click(); await expect(risco).toHaveCount(0); // sem pedir, sem risco
  for (const vez of [1, 2]) {
    await page.evaluate(() => { (window as unknown as { comecou: string[] }).comecou = []; });
    await chave.click(); await expect(f.locator(".ob-permissao").nth(1)).toContainText("Aguardando"); await expect(risco).toHaveCount(0);
    await expect(disco, `vez ${vez}`).toHaveAttribute("data-cala", "true");
    await expect.poll(() => page.evaluate(() => (window as unknown as { comecou: string[] }).comecou)).toEqual(expect.arrayContaining(["ob-sinal-tomba", "ob-sinal-risca"]));
    await expect(risco).toHaveCount(1); await expect(chave).not.toBeChecked(); await expect(f.locator(".ob-permissao").nth(1)).toContainText("Não permitido");
  }
  await page.emulateMedia({ reducedMotion: "reduce" }); expect(await disco.evaluate((e) => e.getAnimations({ subtree: true }).filter((a) => a instanceof CSSAnimation).length)).toBe(0);
  await expect(risco.locator("path").last()).toHaveCSS("opacity", "1"); expect(queixas).toEqual([]);
});
test("em coluna estreita nada sai do cartão", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.addStyleTag({ content: ".ob-fluxo { width: 100% !important; }" });
  for (const x of await page.locator(".ob-fluxo__topo, .ob-fluxo__etapa, .ob-permissao, .ob-fluxo__texto").all()) expect(await x.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
