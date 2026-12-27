import { expect, test } from "@playwright/test";
import { hidratada, PECAS } from "./comum";
// Os comportamentos da página (foco, dica, folha…) vêm com cada peça, mesmo quando ela é a única da página. O empacotador
// já os descartou uma vez, sem erro nenhum. A marca de src/foco.js no <html> mostra que eles chegaram e estão ouvindo.
for (const nome of PECAS) test(`${nome}: a página ganha os comportamentos`, async ({ page }) => {
  const html = page.locator("html");
  await page.goto("/pecas/" + nome); await hidratada(page);
  await expect(html, "sem tecla nenhuma, o anel de foco fica escondido").toHaveAttribute("data-ponteiro", "");
  await page.keyboard.press("Tab"); await expect(html, "com o teclado, o anel aparece").not.toHaveAttribute("data-ponteiro");
  await page.mouse.click(1, 1); await expect(html, "com o mouse, ele some de novo").toHaveAttribute("data-ponteiro", "");
});
