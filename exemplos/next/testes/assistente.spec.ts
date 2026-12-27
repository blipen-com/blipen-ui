import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// VoiceDial, Conversation, DayStrip, ActionButton e FeatureGrid em uso, nas páginas de prévia.
const abre = async (page: Page, peca: string, idioma = "pt-BR") => { await biscoitos(page, { tema: "light", idioma }); await page.goto("/pecas/" + peca); await hidratada(page); };

for (const nome of ["VoiceDial", "VoiceBar"]) test(nome + ": o toque leva de um estado ao outro, e o texto acompanha", async ({ page }) => {
  await abre(page, nome);
  const peca = page.locator(".ob-voz").first(), botao = peca.getByRole("button"), estado = peca.getByRole("status"), fala = peca.locator("p");
  await expect(estado).toHaveText("Pronto"); await expect(fala).toHaveText("Toque e diga o que precisa");
  await peca.getByRole("button", { name: "Falar com o assistente" }).click();
  await expect(estado).toHaveText("Ouvindo"); await expect(fala).toHaveText("Planeje minha manhã em volta do treino"); await expect(botao).toHaveAttribute("aria-label", "Parar de ouvir");
  await botao.click(); await expect(estado).toHaveText("Pensando"); await expect(botao).toHaveAttribute("aria-label", "Cancelar");
  await expect(estado).toHaveText("Falando"); await expect(fala).toContainText("Treino às 7h"); await expect(botao).toBeFocused();
  await botao.click(); await expect(estado).toHaveText("Pronto"); await expect(fala).toContainText("Treino às 7h");
});
test("conversa: dita, envia, espera e responde, com a lista no fim", async ({ page }) => {
  await abre(page, "Conversation");
  const campo = page.getByRole("textbox", { name: "Mensagem" }), lista = page.getByRole("log", { name: "Conversa" }), balao = page.locator(".ob-conversa__balao");
  await page.getByRole("button", { name: "Ditar", exact: true }).click(); await expect(page.getByRole("button", { name: "Parar de ditar" })).toBeVisible(); await expect(campo).toHaveValue("Mude o treino para 6h30");
  await page.getByRole("button", { name: "Enviar mensagem" }).click();
  await expect(campo).toHaveValue(""); await expect(campo).toBeFocused(); await expect(lista).toContainText("Escrevendo"); await expect(balao.last()).toContainText("Pronto. O treino agora é às 6h30");
  for (const n of [1, 2, 3]) { await campo.fill("Mensagem " + n); await campo.press("Enter"); await expect(balao.last()).toContainText("Este exemplo só responde"); }
  const noFim = () => lista.evaluate((e) => Math.round(e.scrollHeight - e.clientHeight - e.scrollTop));
  await expect.poll(noFim).toBeLessThanOrEqual(1);
  // quem subiu para reler não é puxado pela resposta, só pela própria mensagem
  await campo.fill("Mais uma"); await campo.press("Enter"); await expect.poll(noFim).toBeLessThanOrEqual(1);
  await lista.evaluate((e) => { e.scrollTop = 0; }); await expect(balao.last()).toContainText("Este exemplo só responde"); expect(await noFim()).toBeGreaterThan(40);
  await campo.press("Enter"); expect(await noFim()).toBeGreaterThan(40); // campo vazio não envia
});
test("faixa: o horário que muda rola, e a linha diz o que era", async ({ page }) => {
  await abre(page, "DayStrip");
  const peca = page.locator(".ob-dia").first(), nota = peca.locator(":scope > p");
  await expect(nota).toHaveText("Treino em 50 min"); await expect(peca.locator("[data-proximo]")).toContainText("Treino"); await expect(peca.locator("[data-muda]")).toHaveCount(0);
  await page.getByRole("button", { name: "Mudar o treino para 6h30" }).click();
  await expect(peca.locator("[data-muda]")).toHaveText("6:30"); await expect(nota.locator("s")).toHaveText("7:00"); await expect(peca.getByRole("status")).toHaveText("Treino mudou: 7:00 passa a ser 6:30");
  await expect(page.locator(".ob-dia").nth(1).locator("[data-passou]")).toHaveCount(2);
});
test("ação: faz, vira a resposta, desfaz, e o foco vai junto", async ({ page }) => {
  await abre(page, "ActionButton");
  const peca = page.locator(".ob-acao").first(), volta = peca.getByRole("button", { name: "Desfazer" }), estado = peca.getByRole("status"), faz = peca.getByRole("button", { name: "Adicionar ao calendário" });
  await expect(volta).toHaveCount(0); await faz.focus(); await page.keyboard.press("Enter");
  await expect(estado).toHaveText("Adicionando"); await page.keyboard.press("Enter"); // apertar de novo não faz duas vezes
  await expect(estado).toHaveText("No seu calendário"); await expect(volta).toBeFocused(); await expect(faz).toHaveCount(0);
  await page.keyboard.press("Enter"); await expect(faz).toBeFocused(); await expect(volta).toHaveCount(0);
});
test("ação: a falha abre a gaveta e deixa tentar de novo", async ({ page }) => {
  await abre(page, "ActionButton");
  const peca = page.locator(".ob-acao").nth(2), gaveta = peca.locator(".ob-falha__gaveta");
  await expect(gaveta).toBeHidden(); await peca.getByRole("button").click();
  await expect(gaveta).toBeVisible(); await expect(gaveta).toHaveText("Sem conexão. Nada foi adicionado."); await expect(peca.getByRole("status")).toHaveText("Sem conexão. Nada foi adicionado.");
  await peca.getByRole("button", { name: "Tentar de novo" }).click(); await expect(gaveta).toBeHidden(); await expect(gaveta).toBeVisible();
});
test("a 320px nada passa da tela, também em alemão", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const idioma of ["pt-BR", "de", "en"]) for (const peca of ["VoiceDial", "VoiceBar", "Conversation", "DayStrip", "ActionButton", "FeatureGrid"]) {
    await abre(page, peca, idioma); expect(await page.evaluate(() => document.documentElement.scrollWidth), peca + " " + idioma).toBeLessThanOrEqual(320);
    expect(await page.locator(".ob-dia__colunas > *, .ob-incluido li, .ob-acao__peca, .ob-conversa__balao").evaluateAll((l) => l.filter((e) => e.scrollWidth > e.clientWidth + 1).length), peca + " " + idioma).toBe(0);
  }
});
test.describe("com movimento", () => {
  test.use({ reducedMotion: "no-preference" } as object);
  for (const [nome, parte] of [["VoiceDial", ".ob-voz__botao"], ["VoiceBar", ".ob-voz__fita > button"]]) test(nome + ": o botão afunda no toque de começar e no de parar", async ({ page }) => {
    await abre(page, nome);
    const botao = page.locator(parte).first(), nomes = ["Falar com o assistente", "Parar de ouvir"];
    for (const rotulo of nomes) {
      await expect(botao).toHaveAttribute("aria-label", rotulo); await page.waitForTimeout(500); // o toque anterior já acabou
      // pelo teclado não há :active que segure: o que se vê é só a animação do toque
      const menor = await botao.evaluate(async (b: HTMLElement) => { b.click(); const cheio = b.offsetWidth; let m = 1; for (let i = 0; i < 30; i++) { await new Promise(requestAnimationFrame); m = Math.min(m, b.getBoundingClientRect().width / cheio); } return m; });
      expect(menor, rotulo).toBeLessThan(0.96);
    }
  });
  test("fita: as barras seguem o som e baixam quando ele acaba", async ({ page }) => {
    await abre(page, "VoiceBar");
    const peca = page.locator(".ob-voz").nth(1), altas = () => peca.locator(".ob-voz__barras > i").evaluateAll((l) => l.filter((e) => new DOMMatrix(getComputedStyle(e).transform).d > 0.25).length);
    await expect.poll(altas).toBeGreaterThan(12); await peca.getByRole("button").click(); await peca.getByRole("button").click(); await expect.poll(altas).toBe(0);
  });
  test("voz: a gota se mexe enquanto há voz e para quando ela acaba", async ({ page }) => {
    const queixas = ouve(page); await abre(page, "VoiceDial");
    const peca = page.locator(".ob-voz").nth(1), forma = () => peca.locator("path").getAttribute("d"), acesos = () => peca.locator(".ob-voz__viva").evaluateAll((l) => l.filter((e) => +(e as SVGElement).style.opacity > 0.3).length);
    const a = await forma(); await expect.poll(forma).not.toBe(a); await expect.poll(acesos).toBeGreaterThan(60);
    await peca.getByRole("button").click(); await expect.poll(acesos).toBeLessThan(25); // pensando, só a cauda
    await peca.getByRole("button").click(); await expect.poll(acesos).toBe(0);
    await page.waitForTimeout(900); const b = await forma(); await page.waitForTimeout(250); expect(await forma()).toBe(b); expect(queixas).toEqual([]);
  });
});
