import { expect, test } from "@playwright/test";
import { biscoitos, hidratada, IDIOMAS, ouve } from "./comum";
const OPCIONAL: Record<string, string> = { "pt-BR": "Opcional", en: "Optional", es: "Opcional", fr: "Facultatif", de: "Optional", it: "Facoltativo" };
const MOSTRAR: Record<string, string> = { "pt-BR": "Mostrar senha", en: "Show password", es: "Mostrar contraseña", fr: "Afficher le mot de passe", de: "Passwort anzeigen", it: "Mostra password" };

test("pedidos ao mesmo tempo não misturam idiomas nem temas", async ({ request }) => {
  await Promise.all(Array.from({ length: 60 }, async (_, i) => {
    const idioma = IDIOMAS[i % 6], tema = i % 2 ? "light" : "dark";
    const html = await (await request.get("/", { headers: { cookie: `idioma=${idioma}; tema=${tema}` } })).text();
    expect(html).toContain(`<html lang="${idioma}" data-theme="${tema}"`);
    expect(html).toContain(`aria-label="${MOSTRAR[idioma]}"`); expect(html).toContain(`>${OPCIONAL[idioma]}</span>`);
  }));
});
test("sem escolha, vale o idioma do navegador e o tema escuro", async ({ request }) => {
  const html = await (await request.get("/", { headers: { "accept-language": "ja,de-AT;q=0.8,en;q=0.5" } })).text();
  expect(html).toContain('<html lang="de" data-theme="dark"');
});
test("a política não libera script solto, e nada é bloqueado", async ({ page }) => {
  const queixas = ouve(page), resposta = (await page.goto("/"))!;
  const scripts = /script-src ([^;]+)/.exec(resposta.headers()["content-security-policy"])![1];
  expect(scripts).toContain("'nonce-"); expect(scripts).not.toContain("unsafe");
  await hidratada(page);
  await page.evaluate(() => { const s = document.createElement("div"); s.innerHTML = `<img src="data:," onerror="window.invadiu = 1">`; document.body.append(s); });
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => (window as { invadiu?: number }).invadiu)).toBeUndefined();
  expect(queixas.filter((q) => !/inline event handler/i.test(q))).toEqual([]);
});
test("o tema claro já vem no primeiro desenho, sem nenhum script", async ({ browser }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false }), page = await contexto.newPage();
  await contexto.addCookies([{ name: "tema", value: "light", domain: "127.0.0.1", path: "/" }]);
  await page.goto("http://127.0.0.1:3330/");
  const cor = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await contexto.clearCookies(); await page.goto("http://127.0.0.1:3330/");
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).not.toBe(cor);
  await contexto.close();
});
test("trocar tema e idioma: muda na hora e continua depois de recarregar", async ({ page }) => {
  const queixas = ouve(page);
  await page.goto("/"); await hidratada(page);
  await page.getByRole("switch", { name: "Tema escuro" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("combobox", { name: "Idioma" }).first().click();
  await page.getByRole("option", { name: "Français" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("button", { name: "Afficher le mot de passe" })).toBeVisible();
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByText("enregistré 1 fois")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr"); await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(queixas).toEqual([]);
});
test("elementos vindos do servidor funcionam nas peças que mexem nos filhos", async ({ page }) => {
  await page.goto("/"); await hidratada(page);
  expect(await page.locator(".ui-avtc__group > .ui-avtc").first().evaluate((e) => (e as HTMLElement).offsetWidth)).toBe(24); // o tamanho do grupo chega ao Avatar
  const campo = page.locator(".ui-ffc [role=combobox], [class*=ui-f] [role=combobox]").first();
  expect(await campo.getAttribute("id")).toBeTruthy(); await expect(page.getByRole("combobox", { name: /Idioma/ }).nth(1)).toBeVisible();
  await page.getByRole("button", { name: "Copiar" }).hover();
  await expect(page.locator(".ui-tipc:not([data-copia])").filter({ hasText: "Copiar" })).toBeVisible();
  await page.getByRole("button", { name: "Novo projeto" }).click();
  await expect(page.getByRole("dialog", { name: "Novo projeto" })).toBeVisible();
  await expect(page.locator(".ui-tipc")).toHaveCount(0); // com a dica ainda aberta, o primeiro Esc é dela
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Novo projeto" })).toHaveCount(0);
});
test("página estática: idioma no HTML e tema claro antes do primeiro desenho", async ({ page }) => {
  const queixas = ouve(page);
  await biscoitos(page, { tema: "light" });
  // o tema na hora em que o <body> aparece, antes de qualquer script do Next
  await page.addInitScript(() => { new MutationObserver((_, o) => { if (document.body) { (window as { cedo?: string | null }).cedo = document.documentElement.getAttribute("data-theme"); o.disconnect(); } }).observe(document, { childList: true, subtree: true }); });
  await page.goto("/estatica/it"); await hidratada(page); await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as { cedo?: string | null }).cedo)).toBe("light");
  await expect(page.locator("html")).toHaveAttribute("lang", "it"); await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByText("Facoltativo")).toBeVisible();
  expect(queixas).toEqual([]);
});
