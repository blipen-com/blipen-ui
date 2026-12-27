import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada } from "./comum";
// Keypad em uso: toque, dois dedos, segurar o apagar, teclado do computador e o par com o OtpInput.
async function abre(page: Page) {
  await biscoitos(page, { tema: "light", idioma: "pt-BR" });
  await page.setViewportSize({ width: 860, height: 700 });
  await page.goto("/pecas/Keypad"); await hidratada(page);
  const teclado = page.getByRole("group", { name: "Teclado numérico" }), campo = page.locator(".ui-otpc__input");
  const tecla = (nome: string) => teclado.getByRole("button", { name: nome, exact: true });
  return { teclado, campo, tecla, digita: async (s: string) => { for (const c of s) await tecla(c).click(); } };
}
test("tocar digita no campo, para no limite e apaga um por vez", async ({ page }) => {
  const { campo, tecla, digita, teclado } = await abre(page);
  await digita("048"); await expect(campo).toHaveValue("048"); await expect(teclado.locator("[aria-live]")).toHaveText("3 de 6 dígitos");
  await tecla("Apagar").click(); await expect(campo).toHaveValue("04");
  await tecla("Apagar").click(); await tecla("Apagar").click(); await tecla("Apagar").click(); await expect(campo).toHaveValue("");
  await digita("1234567"); await expect(campo).toHaveValue("123456");
});
test("a caixa em uso acompanha o que entra pelo teclado, também depois de apagar e repetir", async ({ page }) => {
  const { campo, tecla, digita } = await abre(page);
  const naCaixa = (n: number) => expect.poll(() => page.evaluate(() => { const r = document.querySelector(".ui-otpc__ring")!.getBoundingClientRect(); return [...document.querySelectorAll(".ui-otpc__box")].findIndex((b) => Math.abs(b.getBoundingClientRect().left - r.left) < 1); })).toBe(n);
  await digita("12"); await naCaixa(2);
  await tecla("Apagar").click(); await naCaixa(1); await digita("2"); await naCaixa(2);
  await campo.focus(); await page.keyboard.press("End"); await page.keyboard.type("3"); await naCaixa(3); await expect(campo).toHaveValue("123");
  await digita("4"); await naCaixa(4); await expect(campo).toBeFocused();
});
test("código certo fecha, código errado limpa e deixa tentar de novo", async ({ page }) => {
  const { campo, digita, teclado } = await abre(page), otp = page.locator(".ui-otpc");
  await digita("111111"); await expect(teclado).toHaveAttribute("data-disabled", "true");
  await expect(otp).toHaveAttribute("data-status", "error"); await expect(campo).toHaveValue(""); await expect(teclado).not.toHaveAttribute("data-disabled", "true");
  await digita("739204"); await expect(otp).toHaveAttribute("data-status", "success");
  await teclado.getByRole("button", { name: "5", exact: true }).click({ force: true }); await expect(campo).toHaveValue("739204");
});
test("dois dedos: a segunda tecla entra antes de a primeira subir, cada uma uma vez", async ({ page }) => {
  const { campo, tecla } = await abre(page);
  const dedo = (t: string, id: number) => tecla("4").evaluate((no, [t, id]) => { const x = id === 1 ? no : no.nextElementSibling!; x.dispatchEvent(new PointerEvent(t as string, { bubbles: true, pointerId: id as number, pointerType: "touch", button: 0 })); if (t === "pointerup") x.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 })); }, [t, id] as const);
  await dedo("pointerdown", 1); await dedo("pointerdown", 2); await expect(campo).toHaveValue("45");
  await dedo("pointerup", 1); await dedo("pointerup", 2); await expect(campo).toHaveValue("45");
  await expect(tecla("4")).not.toHaveAttribute("data-funda"); await expect(tecla("5")).not.toHaveAttribute("data-funda");
});
test("segurar o apagar continua apagando, e para quando o dedo sai", async ({ page }) => {
  const { campo, tecla, digita } = await abre(page);
  await digita("12345"); await tecla("Apagar").hover(); await page.mouse.down(); await expect(campo).toHaveValue("1234"); await expect(campo).toHaveValue(""); await page.mouse.up();
  await digita("12"); await page.waitForTimeout(700); await expect(campo).toHaveValue("12");
});
test("teclado do computador: digita, apaga e anda pelas teclas", async ({ page }) => {
  const { campo, tecla } = await abre(page);
  await tecla("5").click(); await expect(tecla("5")).toBeFocused();
  await page.keyboard.type("07"); await expect(campo).toHaveValue("507"); await page.keyboard.press("Backspace"); await expect(campo).toHaveValue("50");
  await page.keyboard.press("ArrowRight"); await expect(tecla("6")).toBeFocused(); await page.keyboard.press("ArrowRight"); await expect(tecla("6")).toBeFocused();
  await page.keyboard.press("ArrowDown"); await page.keyboard.press("ArrowDown"); await expect(tecla("Apagar")).toBeFocused();
  await page.keyboard.press("ArrowLeft"); await expect(tecla("0")).toBeFocused(); await page.keyboard.press("Enter"); await page.keyboard.press("Space"); await expect(campo).toHaveValue("5000");
  await page.keyboard.press("ArrowLeft"); await expect(tecla("Usar a digital")).toBeFocused();
});
test("a tecla de biometria só age quando o dedo sai", async ({ page }) => {
  const { campo, tecla } = await abre(page);
  await tecla("Usar a digital").hover(); await page.mouse.down(); await page.waitForTimeout(100); await expect(campo).toHaveValue(""); await page.mouse.up(); await expect(campo).toHaveValue("739204");
});
test("o erro não tira o teclado do lugar", async ({ page }) => {
  const { tecla, digita } = await abre(page), antes = await tecla("1").boundingBox();
  await digita("111111"); await expect(page.locator(".ui-otpc")).toHaveAttribute("data-error", "true"); await page.waitForTimeout(400);
  expect(await tecla("1").boundingBox()).toEqual(antes);
});
