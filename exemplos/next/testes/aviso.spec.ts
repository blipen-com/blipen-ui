import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// Notice e QrCode nas páginas de prévia, nos dois temas.
const abre = async (page: Page, peca: string, tema: "light" | "dark" = "light") => { await biscoitos(page, { tema, idioma: "pt-BR" }); await page.goto("/pecas/" + peca); await hidratada(page); };

for (const tema of ["light", "dark"] as const) test(`aviso no tema ${tema}: texto e ícone legíveis, e o botão da cor do sulco`, async ({ page }) => {
  await abre(page, "Notice", tema);
  await expect(page.locator(".ob-notice")).toHaveCount(4);
  const lido = await page.evaluate(() => {
    const tela = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    // pinta as cores uma sobre a outra e lê o que se vê
    const vista = (...cores: string[]) => { tela.clearRect(0, 0, 1, 1); for (const c of cores) { tela.fillStyle = c; tela.fillRect(0, 0, 1, 1); } return [...tela.getImageData(0, 0, 1, 1).data].slice(0, 3); };
    const luz = (c: number[]) => { const [r, g, b] = c.map((n) => { const v = n / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const contraste = (a: number[], b: number[]) => { const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const base = getComputedStyle(document.querySelector("#root, main, body")!).getPropertyValue("--color-page");
    return [...document.querySelectorAll<HTMLElement>(".ob-notice")].map((e) => {
      const cor = getComputedStyle(e), fundo = vista(base, cor.backgroundColor), botao = e.querySelector("button"), icone = e.querySelector(":scope > svg")!;
      return { texto: contraste(vista(base, cor.backgroundColor, cor.color), fundo), icone: contraste(vista(base, cor.backgroundColor, getComputedStyle(icone).color), fundo), botao: botao && getComputedStyle(botao).backgroundColor };
    });
  });
  for (const l of lido) { expect(l.texto).toBeGreaterThan(4.5); expect(l.icone).toBeGreaterThan(4.5); if (l.botao) expect(l.botao).toBe("rgba(0, 0, 0, 0)"); }
});
test("aviso: só o de sucesso e o de perigo são anunciados", async ({ page }) => {
  await abre(page, "Notice");
  await expect(page.locator(".ob-notice [role=status]")).toHaveText("E-mail alterado. Use o novo da próxima vez que entrar.");
  await expect(page.locator(".ob-notice [role=alert]")).toHaveText("Não deu para enviar. Confira a conexão e tente de novo.");
});
test("código QR: a placa é igual nos dois temas", async ({ page }) => {
  const cores = [];
  for (const tema of ["light", "dark"] as const) { await abre(page, "QrCode", tema); cores.push(await page.locator(".ob-qr > svg").evaluate((e) => { const c = getComputedStyle(e); return [c.backgroundColor, c.fill]; })); }
  expect(cores[0]).toEqual(["rgb(243, 241, 237)", "rgb(36, 38, 43)"]); expect(cores[1]).toEqual(cores[0]);
});
test("a 320px nada passa da tela, e o código encolhe inteiro no lugar estreito", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const peca of ["Notice", "QrCode"]) { await abre(page, peca); expect(await page.evaluate(() => document.documentElement.scrollWidth), peca).toBeLessThanOrEqual(320); }
  // 188px menos os 24px de cada lado da página
  const caixa = await page.locator(".ob-qr").evaluate((e) => { e.parentElement!.style.width = "188px"; const s = e.querySelector("svg")!.getBoundingClientRect(); return [e.getBoundingClientRect().width, s.width, s.height]; });
  expect(caixa).toEqual([140, 116, 116]);
});
