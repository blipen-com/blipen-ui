import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// As peças de enviar dinheiro, nas páginas de prévia: arrastar, digitar, escolher, o comprovante e a tela inteira.
const abre = async (page: Page, peca: string, tema: "light" | "dark" = "light") => { await biscoitos(page, { tema, idioma: "pt-BR" }); await page.goto("/pecas/" + peca); await hidratada(page); };
const v = (b: ReturnType<Page["locator"]>) => b.evaluate((e: HTMLElement) => Number(e.style.getPropertyValue("--v") || 0));
const botao = (page: Page, i: number) => page.locator(".ob-prende__botao").nth(i);
/** Um ponto do caminho do disco: 0 é o começo, 1 é o fim. */
const ponto = async (page: Page, i: number, parte: number) => { const b = (await botao(page, i).boundingBox())!; return [b.x + 32 + (b.width - 64) * parte, b.y + b.height / 2] as const; };
const pega = async (page: Page, i: number, parte = 0) => { await page.mouse.move(...await ponto(page, i, parte)); await page.mouse.down(); };
const leva = async (page: Page, i: number, parte: number) => page.mouse.move(...await ponto(page, i, parte), { steps: 6 });

test("HoldButton: arrastar até o fim faz uma vez; tocar, segurar e soltar antes, não", async ({ page }) => {
  await abre(page, "HoldButton"); const b = botao(page, 0), diz = page.locator(".ob-prende > [role=status]").first();
  // segurar parado, no disco e no meio do sulco, não anda nem confirma
  for (const onde of [0, 0.5]) { await pega(page, 0, onde); await page.waitForTimeout(1600); expect(await v(b)).toBe(0); await page.mouse.up(); await expect(b).toHaveText("Arraste até o fim"); await expect(diz).toHaveText("Arraste até o fim"); await expect(b).toHaveText("Arrastar para enviar", { timeout: 3000 }); }
  // fora do disco, arrastar não o leva
  await pega(page, 0, 0.4); await leva(page, 0, 1); expect(await v(b)).toBe(0); await page.mouse.up(); await expect(b).toHaveText("Arrastar para enviar");
  // o disco segue o dedo, para onde ele para, volta com ele, e soltar antes volta tudo
  await pega(page, 0); await leva(page, 0, 0.6); expect(await v(b)).toBeCloseTo(0.6, 1); await expect(b).toHaveAttribute("data-fase", "arrasta"); await leva(page, 0, 0.3); expect(await v(b)).toBeCloseTo(0.3, 1);
  await leva(page, 0, 0.95); await page.mouse.up(); await expect.poll(() => v(b)).toBe(0); await expect(b).toHaveText("Arrastar para enviar"); await expect(b).toHaveAttribute("data-fase", "livre");
  await pega(page, 0); await leva(page, 0, 1); await expect(b).toHaveText("Enviando"); await expect(b).toHaveAttribute("aria-busy", "true"); await page.mouse.up();
  await expect(b).toHaveText("Enviado"); await expect(diz).toHaveText("Enviado"); await expect(b).toBeFocused();
  await pega(page, 0, 1); await leva(page, 0, 0); await page.mouse.up(); await expect(b).toHaveText("Enviado"); expect(await v(b)).toBe(1);
});
test("HoldButton: a falha abre a gaveta, e arrastar de novo a fecha", async ({ page }) => {
  await abre(page, "HoldButton"); const b = botao(page, 1), gaveta = page.locator(".ob-falha").nth(1);
  await pega(page, 1); await leva(page, 1, 1); await expect(gaveta).toHaveAttribute("data-erro", "", { timeout: 4000 }); await page.mouse.up();
  await expect(gaveta).toContainText("Sem conexão. Nada foi enviado."); await expect(b).toHaveText("Arrastar e tentar de novo"); await expect.poll(() => v(b)).toBe(0);
  await pega(page, 1); await leva(page, 1, 0.3); await expect(gaveta).not.toHaveAttribute("data-erro", ""); await page.mouse.up();
});
test("HoldButton: o teclado e o leitor de tela confirmam duas vezes, e sair solta", async ({ page }) => {
  await abre(page, "HoldButton"); const b = botao(page, 0), assina = botao(page, 2);
  // a tecla presa vale uma vez só
  await b.focus(); await page.keyboard.down("Enter"); for (let i = 0; i < 8; i++) { await page.waitForTimeout(100); await page.keyboard.down("Enter"); } await page.keyboard.up("Enter"); await expect(b).toHaveText("Toque de novo para enviar"); expect(await v(b)).toBe(0);
  await assina.focus(); await expect(b).toHaveText("Arrastar para enviar");
  // o clique sem dedo, como o do leitor de tela
  await b.evaluate((e: HTMLElement) => e.click()); await expect(b).toHaveText("Toque de novo para enviar"); await b.evaluate((e: HTMLElement) => e.click()); await expect(b).toHaveText("Toque de novo para enviar"); // ainda é o mesmo toque
  await page.waitForTimeout(500); await b.evaluate((e: HTMLElement) => e.click()); await expect(b).toHaveText("Enviado");
  await assina.focus(); await page.keyboard.press("Space"); await expect(assina).toHaveText("Toque de novo para confirmar"); await page.waitForTimeout(500); await page.keyboard.press("Space"); await expect(assina).toHaveText("Assinado");
  await expect(botao(page, 3)).toBeDisabled();
  const falha = botao(page, 1); await pega(page, 1); await leva(page, 1, 0.5);
  await page.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, value: true }); document.dispatchEvent(new Event("visibilitychange")); });
  await expect(falha).toHaveAttribute("data-fase", "livre"); await expect.poll(() => v(falha)).toBe(0); await page.mouse.up();
});
test("HoldButton: da direita para a esquerda, o disco anda para a esquerda", async ({ page }) => {
  await abre(page, "HoldButton"); const b = botao(page, 0); await b.evaluate((e) => { e.closest<HTMLElement>("[dir]")!.dir = "rtl"; });
  await pega(page, 0, 1); await leva(page, 0, 0.5); expect(await v(b)).toBeCloseTo(0.5, 1); await leva(page, 0, 0); await expect(b).toHaveText("Enviado", { timeout: 4000 }); await page.mouse.up();
});
test("AmountField: digitar, apagar, somar, passar do saldo e usar tudo", async ({ page }) => {
  await abre(page, "AmountField"); const campo = page.locator(".ob-valor").first(), n = campo.getByRole("textbox"), saldo = campo.locator(".ob-valor__saldo > div"), pe = (s: string) => expect(saldo).toContainText(s.replace(" ", "\u00a0"));
  await expect(n).toHaveValue("260,00"); await pe("R$ 4.020,00");
  await n.focus(); await page.keyboard.press("5"); await expect(n).toHaveValue("2.600,05"); await page.keyboard.press("Backspace"); await expect(n).toHaveValue("260,00");
  await page.keyboard.press("Home"); await page.keyboard.press("1"); await expect(n).toHaveValue("2.600,01"); await page.keyboard.press("Backspace"); // o cursor fica sempre no fim
  await campo.getByRole("button", { name: "Somar R$ 100" }).click(); await expect(n).toHaveValue("360,00");
  await campo.getByRole("button", { name: "Usar todo o saldo" }).click(); await expect(n).toHaveValue("4.280,00"); await expect(n).not.toHaveAttribute("aria-invalid", "true"); await pe("R$ 0,00");
  await campo.getByRole("button", { name: "Somar R$ 50", exact: true }).click(); await expect(n).toHaveAttribute("aria-invalid", "true"); await expect(campo.locator("[role=status]")).toContainText("Diminua o valor"); await expect(saldo).toContainText("Faltam");
  await n.fill(""); await expect(n).toHaveValue("0,00"); await expect(campo.locator(".ob-valor__numero")).toHaveAttribute("data-vazio", "true"); await page.keyboard.type("1234567891"); await expect(n).toHaveValue("1.234.567,89");
  expect(await campo.locator(".ob-valor__numero").evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
});
test("PersonPicker: clicar, setas, pontas, a Outra e quem está fora da vista", async ({ page }) => {
  await abre(page, "PersonPicker"); const fila = page.locator(".ob-rostos").first(), nina = fila.getByRole("radio", { name: "Nina Prado" }), caio = fila.getByRole("radio", { name: "Caio Lemos" });
  const noSulco = (r: typeof nina) => expect.poll(async () => { const [a, b] = [await fila.locator(".ob-sulco").boundingBox(), await r.locator(".ob-rostos__moeda").boundingBox()]; return Math.round(Math.abs(a!.x - b!.x) + Math.abs(a!.y - b!.y) + Math.abs(a!.width - b!.width)); }).toBe(0);
  await noSulco(nina); await caio.click(); await expect(caio).toBeChecked(); await noSulco(caio); await expect(caio.locator("[data-flight=to]")).toHaveCount(1); await expect(fila.locator("[data-flight=to]")).toHaveCount(1);
  await page.keyboard.press("ArrowLeft"); await expect(nina).toBeChecked(); await expect(nina).toBeFocused(); await page.keyboard.press("ArrowLeft"); await expect(fila.getByRole("radio", { name: "Davi Reis" })).toBeFocused(); await page.keyboard.press("Home"); await expect(nina).toBeChecked();
  await fila.getByRole("button", { name: "Outra pessoa" }).click(); await expect(fila.getByRole("radio", { name: "Lia Souza" })).toBeChecked(); await expect(fila.getByRole("button")).toHaveCount(0);
  const muitas = page.locator(".ob-rostos").nth(1); await muitas.getByRole("radio", { name: "Bia Torres" }).focus(); await page.keyboard.press("End");
  const [c, r] = [await muitas.boundingBox(), await muitas.getByRole("radio", { name: "Sofia Luz" }).boundingBox()]; expect(r!.x).toBeGreaterThanOrEqual(c!.x); expect(r!.x + r!.width).toBeLessThanOrEqual(c!.x + c!.width);
});
test("Receipt: copia o que está escrito, e tentar de novo troca o papel", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]); await abre(page, "Receipt"); const [ok, , falhou] = [0, 1, 2].map((i) => page.locator(".ob-recibo").nth(i));
  await ok.getByRole("button").click(); await expect(ok.getByRole("button")).toHaveText("Copiado"); await expect(ok.locator("[role=status]")).toHaveText("Copiado");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Enviado: R$ 260,00\npara Nina Prado\nData: Hoje, 09:41\nTarifa: Sem tarifa\nCódigo: 7K2Q-0941");
  await expect(ok.getByRole("button")).toHaveText("Copiar comprovante", { timeout: 3000 });
  await falhou.getByRole("button", { name: "Tentar de novo" }).click(); await expect(falhou).toHaveAttribute("data-estado", "done"); await expect(falhou.locator("[role=status]")).toHaveText("Enviado: R$ 260,00"); await expect(falhou.getByRole("button")).toHaveText("Copiar comprovante");
});
for (const calmo of [true, false]) test(`SendFlight: a tela inteira, ${calmo ? "com movimento reduzido" : "com o fio"}`, async ({ browser }) => {
  const contexto = await browser.newContext({ viewport: { width: 420, height: 800 }, locale: "pt-BR", reducedMotion: calmo ? "reduce" : "no-preference" }), page = await contexto.newPage(), queixas = ouve(page);
  await abre(page, "SendFlight"); const caixa = page.locator(".ob-viagem"), b = botao(page, 0);
  // guarda o fio enquanto ele existe: onde começa, onde termina e o nome que não pode riscar
  await page.evaluate(() => { const w = window as unknown as { fio: (number | string)[] | null }; w.fio = null; new MutationObserver(() => { const l = document.querySelector<SVGPathElement>(".ob-viagem__fio path"); if (!l || w.fio) return; const c = document.querySelector(".ob-viagem")!.getBoundingClientRect(), p = l.getPointAtLength(l.getTotalLength()), nome = document.querySelector('[aria-checked="true"]')!.getBoundingClientRect(); w.fio = [p.x + c.left - (nome.left + nome.width / 2), p.y + c.top - nome.bottom, getComputedStyle(document.querySelector(".ob-viagem")!).pointerEvents]; }).observe(document.body, { childList: true, subtree: true }); });
  await page.getByRole("radio", { name: "Bia Torres" }).click(); await page.getByRole("button", { name: "5", exact: true }).click(); await expect(caixa.getByRole("textbox")).toHaveValue("2.600,05");
  await pega(page, 0); await leva(page, 0, 1);
  await expect(page.locator(".ob-recibo")).toContainText("para Bia Torres", { timeout: 8000 }); await page.mouse.up(); await expect(page.locator(".ob-recibo")).toContainText("R$ 2.600,05"); await expect(page.locator(".ob-viagem__fio")).toHaveCount(0);
  const fio = await page.evaluate(() => (window as unknown as { fio: [number, number, string] | null }).fio);
  if (calmo) expect(fio).toBeNull(); else { expect(Math.abs(fio![0])).toBeLessThan(1); expect(Math.abs(fio![1] - 6)).toBeLessThan(1); expect(fio![2], "no caminho, os toques não fazem nada").toBe("none"); }
  await page.getByRole("button", { name: "Fazer outro envio" }).click(); await expect(caixa).not.toHaveAttribute("data-foi", "true"); await expect(caixa.locator(".ob-valor__numero")).toBeVisible(); await expect(b).toBeDisabled();
  expect(queixas).toEqual([]); await contexto.close();
});
test("a 320px, com o dedo, nada passa da tela e tudo tem altura de toque", async ({ browser }) => {
  const contexto = await browser.newContext({ viewport: { width: 320, height: 800 }, hasTouch: true, isMobile: true, locale: "pt-BR" }), page = await contexto.newPage();
  for (const peca of ["HoldButton", "AmountField", "PersonPicker", "Receipt", "SendFlight"]) {
    await abre(page, peca); expect(await page.evaluate(() => document.documentElement.scrollWidth), peca).toBeLessThanOrEqual(320);
    if (peca === "AmountField") for (const b of await page.locator(".ob-valor__atalhos button").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  await contexto.close();
});
