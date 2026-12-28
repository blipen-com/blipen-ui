import { expect, test, type Locator, type Page } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// As peças para apps em uso, nas páginas de prévia: toque, arrasto, teclado, volta atrás e telas estreitas.
const APPS = ["DockBar", "RowActions", "DayList", "CallPanel", "TimedRequest", "TimeRange", "ReorderList", "PostCard", "CodeScanner", "WalletCard", "ShareChart", "FlowChart", "ColorPicker"];
const abre = async (page: Page, peca: string, idioma = "pt-BR") => { await biscoitos(page, { tema: "light", idioma }); await page.goto("/pecas/" + peca); await hidratada(page); };
const meio = async (l: Locator) => { const b = (await l.boundingBox())!; return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
const arrasta = async (page: Page, l: Locator, dx: number, dy: number, solta = true) => { const { x, y } = await meio(l); await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx / 2, y + dy / 2, { steps: 4 }); await page.mouse.move(x + dx, y + dy, { steps: 4 }); if (solta) await page.mouse.up(); };

test("barra: abre, a escolha chama a ação e fecha, Esc devolve o foco", async ({ page }) => {
  await abre(page, "DockBar");
  const peca = page.locator(".ob-doca").first(), mais = peca.locator(".ob-doca__mais"), diz = page.getByRole("status").first();
  await expect(mais).toHaveAccessibleName("Criar"); await expect(peca.getByRole("button", { name: "Novo gasto" })).toHaveCount(0); // fechada, ninguém chega às opções
  await mais.click(); await expect(mais).toHaveAccessibleName("Fechar"); await expect(mais).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape"); await expect(mais).toHaveAttribute("aria-expanded", "false"); await expect(mais).toBeFocused();
  await mais.click(); await peca.getByRole("button", { name: "Novo gasto" }).click(); await expect(diz).toHaveText("Escolhido: Novo gasto"); await expect(mais).toHaveAttribute("aria-expanded", "false"); await expect(mais).toBeFocused();
  await mais.click(); await page.mouse.click(5, 5); await expect(mais).toHaveAttribute("aria-expanded", "false");
  await peca.getByRole("button", { name: "Ajustes" }).click(); await expect(peca.locator("[aria-current=page]")).toHaveText("Ajustes"); await expect(diz).toHaveText("Aba: Ajustes");
});
test("deslizar: abre, edita, apaga e desfaz", async ({ page }) => {
  await abre(page, "RowActions");
  const lista = page.getByRole("list", { name: "Gastos" }).first(), diz = page.locator("p[role=status]").first(), linha = lista.locator(".ob-linhao").first();
  await expect(lista.getByRole("button", { name: "Editar: Mercado Central" })).toHaveCount(0);
  await linha.click(); await expect(diz).toHaveText("Aberto: Mercado Central");
  await arrasta(page, linha, -90, 0); await lista.getByRole("button", { name: "Editar: Mercado Central" }).click(); await expect(diz).toHaveText("Editar: Mercado Central");
  await arrasta(page, linha, -90, 0); await linha.click({ position: { x: 150, y: 20 } }); await expect(lista.locator("[data-abre]")).toHaveCount(0); await expect(diz).toHaveText("Editar: Mercado Central"); // o toque só fecha
  await arrasta(page, linha, -90, 0); await lista.getByRole("button", { name: "Apagar: Mercado Central" }).click();
  const fora = lista.locator(".ob-apagado"); await expect(fora).toContainText("Mercado Central apagado"); await fora.getByRole("button", { name: "Desfazer" }).click(); await expect(lista.locator("li")).toHaveCount(3); await expect(fora).toHaveCount(0);
});
test("deslizar: sem desfazer, a linha sai no fim do prazo", async ({ page }) => {
  await abre(page, "RowActions");
  const lista = page.getByRole("list", { name: "Gastos" }).first(), corrida = lista.locator(".ob-linhao", { hasText: "Corrida" });
  await corrida.focus(); await page.keyboard.press("ArrowLeft"); const edita = lista.getByRole("button", { name: "Editar: Corrida" }); await expect(edita).toBeFocused(); await page.keyboard.press("Escape"); await expect(corrida).toBeFocused();
  await page.keyboard.press("ArrowLeft"); await expect(edita).toBeFocused(); await page.keyboard.press("Tab"); await page.keyboard.press("Enter");
  const desfaz = lista.getByRole("button", { name: "Desfazer" }); await expect(desfaz).toBeFocused(); await desfaz.evaluate((e) => (e as HTMLElement).blur()); await page.mouse.move(2, 2);
  await expect(lista.locator("li")).toHaveCount(2, { timeout: 9000 }); await expect(lista).not.toContainText("Corrida");
});
test("segurar: abre o menu, as setas andam, Esc fecha, e soltar não abre a linha", async ({ page }) => {
  await abre(page, "RowActions");
  const lista = page.getByRole("list", { name: "Gastos" }).nth(1), linha = lista.locator(".ob-linhao").first(), menu = page.getByRole("menu"), diz = page.locator("p[role=status]").nth(1), { x, y } = await meio(linha);
  await page.mouse.move(x, y); await page.mouse.down(); await expect(menu).toBeVisible(); await page.mouse.up(); await expect(menu).toBeVisible(); await expect(diz).toHaveText("Segure uma linha");
  await expect(menu.getByRole("menuitem", { name: "Editar" })).toBeFocused(); await page.keyboard.press("ArrowDown"); await expect(menu.getByRole("menuitem", { name: "Apagar" })).toBeFocused();
  await page.keyboard.press("Escape"); await expect(menu).toHaveCount(0); await expect(linha).toBeFocused();
  await linha.click({ button: "right" }); await expect(menu).toBeVisible(); await menu.getByRole("menuitem", { name: "Editar" }).click(); await expect(diz).toHaveText("Editar: Mercado Central"); await expect(menu).toHaveCount(0);
});
test("chamada: atende, conta o tempo, silencia, desliga e volta", async ({ page }) => {
  await abre(page, "CallPanel");
  const peca = page.locator(".ob-chamada").first(), fase = peca.getByRole("status");
  await peca.getByRole("button", { name: "Atender" }).click(); await expect(fase).toHaveText("Em chamada"); await expect(peca.getByRole("timer")).toContainText("00:01");
  const mudo = peca.getByRole("button", { name: "Desligar o microfone" }); await mudo.click(); await expect(mudo).toHaveAttribute("aria-pressed", "true");
  await peca.getByRole("button", { name: "Desligar", exact: true }).click(); await expect(fase).toHaveText("Chamada encerrada"); await expect(peca.getByRole("timer")).toBeVisible();
  await peca.getByRole("button", { name: "Chamar de novo" }).click(); await peca.getByRole("button", { name: "Recusar" }).click(); await expect(fase).toHaveText("Chamada recusada"); await expect(peca.getByRole("timer")).toHaveCount(0);
});
test("pedido: o prazo anda e a resposta fica no lugar", async ({ page }) => {
  await abre(page, "TimedRequest");
  const peca = page.locator(".ob-prazo").first(), libera = peca.getByRole("button", { name: "Liberar" });
  await expect(peca.getByRole("timer")).toContainText(/1:5\d/); await libera.click(); await expect(peca.getByRole("button", { name: "Recusar" })).toBeDisabled();
  await expect(peca.getByRole("heading")).toHaveText("Entrada liberada"); await expect(peca.getByRole("button")).toHaveCount(0); await expect(peca.getByRole("status")).toContainText("Entrada liberada");
  await expect(page.locator(".ob-prazo").nth(1).getByRole("heading")).toHaveText("O pedido expirou");
});
test("horário: cada ponta anda sozinha, o meio leva as duas, no arrasto e no teclado", async ({ page }) => {
  await abre(page, "TimeRange");
  for (const i of [0, 1]) {
    const peca = page.locator(".ob-horario").nth(i), a = peca.getByRole("slider", { name: "Começa" }), b = peca.getByRole("slider", { name: "Termina" }), [de, ate] = i ? ["22:30", "6:30"] : ["22:00", "7:00"];
    await expect(a).toHaveAttribute("aria-valuetext", de); await a.focus(); await page.keyboard.press("ArrowRight"); await expect(a).toHaveAttribute("aria-valuetext", i ? "23:00" : "22:30"); await expect(b).toHaveAttribute("aria-valuetext", ate);
    await page.keyboard.press("ArrowLeft"); await b.focus(); await page.keyboard.press("PageDown"); await expect(b).toHaveAttribute("aria-valuetext", i ? "5:30" : "6:00"); await expect(a).toHaveAttribute("aria-valuetext", de); await page.keyboard.press("PageUp"); await expect(b).toHaveAttribute("aria-valuetext", ate);
  }
  const regua = page.locator(".ob-faixa__toque"), a = regua.getByRole("slider", { name: "Começa" }), b = regua.getByRole("slider", { name: "Termina" }), hora = (await regua.locator(".ob-faixa__dia").boundingBox())!.width / 24;
  await page.waitForTimeout(400); await arrasta(page, a, -2 * hora, 0); await expect(a).toHaveAttribute("aria-valuetext", "20:00"); await expect(b).toHaveAttribute("aria-valuetext", "7:00");
  await page.waitForTimeout(400); const p = await meio(a), q = await meio(b), x = (p.x + q.x) / 2; await page.mouse.move(x, p.y); await page.mouse.down(); await page.mouse.move(x + 1.5 * hora, p.y, { steps: 5 }); await page.mouse.up();
  await expect(a).toHaveAttribute("aria-valuetext", "21:30"); await expect(b).toHaveAttribute("aria-valuetext", "8:30");
  // no relógio, a ponta dá a volta pela meia-noite
  const relogio = page.locator(".ob-relogio"), r = (await relogio.boundingBox())!, c = { x: r.x + r.width / 2, y: r.y + r.height / 2 }, s = relogio.getByRole("slider", { name: "Começa" }), onde = await meio(s);
  await page.mouse.move(onde.x, onde.y); await page.mouse.down(); for (const m of [-10, 10, 25]) await page.mouse.move(c.x + 94 * Math.sin((m * Math.PI) / 180), c.y - 94 * Math.cos((m * Math.PI) / 180), { steps: 4 }); await page.mouse.up();
  await expect(s).toHaveAttribute("aria-valuetext", /^(1:30|2:00)$/);
});
test("ordem: arrastar, desistir e mudar pelo teclado", async ({ page }) => {
  await abre(page, "ReorderList");
  const nomes = () => page.locator(".ob-ordena__texto > b").allTextContents(), alca = (n: string) => page.getByRole("button", { name: "Mover " + n });
  await arrasta(page, alca("Aplicativo"), 0, 140, false); await expect(page.locator("[data-pega] .ob-ordena__lugar")).toHaveText("3º"); await page.mouse.up();
  expect(await nomes()).toEqual(["Telefone fixo", "Carla", "Aplicativo", "Recado de voz"]);
  await page.waitForTimeout(400); await arrasta(page, alca("Carla"), 0, -90, false); await page.keyboard.press("Escape"); await page.mouse.up(); expect(await nomes()).toEqual(["Telefone fixo", "Carla", "Aplicativo", "Recado de voz"]);
  await alca("Recado").focus(); await page.keyboard.press("Home"); expect(await nomes()).toEqual(["Recado de voz", "Telefone fixo", "Carla", "Aplicativo"]); await expect(alca("Recado")).toBeFocused(); await expect(page.locator(".ob-ordena [role=status]")).toHaveText("Recado de voz: 1º de 4");
  await page.keyboard.press("ArrowDown"); expect(await nomes()).toEqual(["Telefone fixo", "Recado de voz", "Carla", "Aplicativo"]); await expect(alca("Recado")).toBeFocused();
});
test("aviso: curtir, ver respostas, responder, apagar e desfazer", async ({ page }) => {
  await abre(page, "PostCard");
  const peca = page.locator(".ob-post").first(), curte = peca.getByRole("button", { name: /^Curtir/ }), campo = peca.getByRole("textbox"), um = peca.locator(".ob-comenta__um");
  await curte.click(); await expect(curte).toHaveAttribute("aria-pressed", "true"); await expect(curte).toHaveAccessibleName("Curtir, 39 curtidas"); await curte.click(); await expect(curte).toHaveAccessibleName("Curtir, 38 curtidas");
  await expect(peca.getByText("Abriu sim, no mesmo horário.")).toBeHidden(); await peca.getByRole("button", { name: "Ver 2 respostas: Bianca Lopes" }).click(); await expect(peca.getByText("Abriu sim, no mesmo horário.")).toBeVisible(); await expect(peca.getByText("Em resposta a Carla Dias")).toBeVisible();
  await peca.getByRole("button", { name: "Ocultar respostas: Bianca Lopes" }).click(); await expect(peca.getByText("Abriu sim, no mesmo horário.")).toBeHidden();
  await peca.getByRole("button", { name: "Responder a Rui Prado" }).click(); await expect(campo).toBeFocused(); await expect(peca.getByText("Respondendo a Rui Prado")).toBeVisible();
  await campo.fill("Precisa, sim."); await campo.press("Enter"); await expect(campo).toHaveValue(""); const resposta = um.filter({ hasText: "Precisa, sim." }); await expect(resposta).toBeVisible(); await expect(peca.getByText("Respondendo a")).toHaveCount(0); await expect(peca.getByRole("button", { name: "5 comentários" })).toBeVisible();
  await resposta.getByRole("button", { name: "Apagar seu comentário" }).click(); await expect(peca.getByRole("button", { name: "4 comentários" })).toBeVisible(); await peca.getByRole("button", { name: "Desfazer" }).click(); await expect(resposta).toBeVisible();
  await campo.press("Enter"); await expect(um).toHaveCount(5); // vazio não envia
});
test("aviso: as fotos abrem no visor", async ({ page }) => {
  await abre(page, "PostCard");
  const foto = page.getByRole("button", { name: /^Abrir a foto 1 de 3/ }); await foto.click(); const visor = page.getByRole("dialog"); await expect(visor).toContainText("Foto 1 de 3"); await visor.getByRole("button", { name: "Próxima foto" }).click(); await expect(visor).toContainText("Foto 2 de 3"); await expect(visor.getByRole("img")).toHaveAttribute("alt", "Um guarda-sol no gramado");
  await page.keyboard.press("ArrowLeft"); await expect(visor).toContainText("Foto 1 de 3"); await page.keyboard.press("Escape"); await expect(visor).toBeHidden(); await expect(foto).toBeFocused();
});
test("leitor: lê e volta a procurar", async ({ page }) => {
  await abre(page, "CodeScanner"); const peca = page.locator(".ob-leitor").first();
  await page.getByRole("button", { name: "Simular a leitura" }).click(); await expect(peca.getByRole("status")).toHaveText("Código lido"); await expect(peca.locator(".ob-leitor__varre")).toHaveCount(0); await page.getByRole("button", { name: "Ler outro" }).click(); await expect(peca.getByRole("status")).toContainText("Aponte para o código");
});
test("carteira: toque, seta e arrasto trocam o cartão e a fatura", async ({ page }) => {
  await abre(page, "WalletCard");
  const fila = page.getByRole("group", { name: "Cartões em fila" }), frente = fila.locator(".ob-cartao[aria-pressed=true]"), folhas = page.locator(".ob-carteira__folhas > div");
  await expect(frente).toContainText("Casa"); await frente.focus(); await page.keyboard.press("ArrowRight"); await expect(frente).toContainText("Dia a dia"); await expect(frente).toBeFocused(); await expect(folhas.nth(2)).toBeVisible(); await expect(folhas.nth(1)).toBeHidden();
  await arrasta(page, frente, 120, 0); await expect(frente).toContainText("Casa"); await expect(folhas.nth(1)).toContainText("612,40"); await expect(folhas.nth(1)).toBeVisible();
  const pilha = page.getByRole("group", { name: "Cartões em pilha" }); await pilha.locator(".ob-cartao", { hasText: "Casa" }).click({ position: { x: 40, y: 20 } }); await expect(pilha.locator("[aria-pressed=true]")).toContainText("Casa"); await expect(page.locator(".ob-carteira__folha")).toContainText("612,40");
});
test("partes de um total: tocar destaca, nos três desenhos", async ({ page }) => {
  await abre(page, "ShareChart"); const p = page.locator(".ob-parte");
  await p.nth(0).getByRole("button", { name: /Transporte/ }).click(); await expect(p.nth(0).locator(".ob-rosca__meio")).toContainText("Transporte14%"); await expect(p.nth(0).locator("circle[data-uso]")).toHaveCount(1);
  for (const i of [1, 2]) { await p.nth(i).getByRole("button", { name: /^Viagem/ }).click(); await expect(p.nth(i).getByRole("status")).toContainText(/Viagem: R\$\s410 de R\$\s4\.400/); await expect(p.nth(i).locator("[aria-pressed=true]")).toHaveCount(1); }
});
test("entradas e saídas: tocar, setas e o que faltou", async ({ page }) => {
  await abre(page, "FlowChart"); const p = page.locator(".ob-balanco");
  for (const i of [0, 1]) { await p.nth(i).getByRole("button", { name: /^setembro/ }).click(); await expect(p.nth(i).locator(".ob-saldo__alto")).toContainText("Faltou em setembro"); await expect(p.nth(i).locator("[data-falta]")).toContainText("450"); await page.keyboard.press("ArrowRight"); await expect(p.nth(i).getByRole("button", { name: /^outubro/ })).toBeFocused(); await expect(p.nth(i).locator(".ob-saldo__alto")).toContainText("Sobrou em outubro"); }
  await expect(p.nth(2).getByRole("button", { name: "Próximo período" })).toBeDisabled(); await p.nth(2).getByRole("button", { name: "Período anterior" }).click(); await expect(p.nth(2)).toContainText("novembro"); await expect(p.nth(2).getByRole("status")).toContainText("a mais do que tinha");
});
test("cor: a roda e a claridade, no arrasto e no teclado", async ({ page }) => {
  await abre(page, "ColorPicker"); const peca = page.locator(".ob-cor").first(), cor = peca.locator(":scope > b"), tom = peca.getByRole("slider", { name: "Tom" }), luz = peca.getByRole("slider", { name: "Claridade" });
  await expect(cor).toHaveText("#4BC87A"); const r = (await peca.locator(".ob-cor__roda").boundingBox())!; await page.mouse.click(r.x + r.width / 2, r.y + r.height * 0.08); await expect(tom).toHaveAttribute("aria-valuenow", "0"); await expect(tom).toHaveAttribute("aria-valuetext", /^vermelho/); await expect(tom).toBeFocused();
  await page.keyboard.press("ArrowLeft"); await expect(tom).toHaveAttribute("aria-valuenow", "355"); const f = (await peca.locator(".ob-cor__faixa").boundingBox())!; await page.mouse.click(f.x + f.width - 2, f.y + f.height / 2); await expect(luz).toHaveAttribute("aria-valuenow", "80"); await page.keyboard.press("ArrowDown"); await expect(luz).toHaveAttribute("aria-valuenow", "78"); await expect(cor).toHaveText(/^#[0-9A-F]{6}$/);
});
for (const idioma of ["pt-BR", "de", "en"]) test("em 320px nada passa da tela, em " + idioma, async ({ page }) => {
  const queixas = ouve(page); await page.setViewportSize({ width: 320, height: 640 });
  for (const peca of APPS) {
    await abre(page, peca, idioma);
    const passa = await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll("button, h2, h3, [class*=ob-]")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.right > innerWidth + 1 && !e.closest(".ob-carteira, .ob-chamada__ondas") && getComputedStyle(e).visibility !== "hidden"; }).map((e) => e.className || e.textContent)]);
    expect(passa, peca).toEqual([0]);
  }
  expect(queixas).toEqual([]);
});
test("os alvos de toque próprios das peças têm pelo menos 40px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const peca of ["DockBar", "RowActions", "CallPanel", "ReorderList", "FlowChart"]) { await abre(page, peca); const pequenos = await page.evaluate(() => [...document.querySelectorAll("#root button, main button, body button")].filter((e) => !e.matches(".ob-sr, [class*=ui-]") && getComputedStyle(e).visibility !== "hidden").map((e) => [e.textContent, e.getBoundingClientRect()] as const).filter(([, r]) => r.height < 40 || r.width < 40).map(([t]) => t)); expect(pequenos, peca).toEqual([]); }
});
test.describe("com movimento", () => {
  test.use({ reducedMotion: "no-preference" });
  test("barra: o sulco chega à opção antes de a barra se recolher", async ({ page }) => {
    await abre(page, "DockBar"); const peca = page.locator(".ob-doca").first(), mais = peca.locator(".ob-doca__mais"); await mais.click(); await page.waitForTimeout(450);
    await peca.getByRole("button", { name: "Ler uma nota" }).click(); await expect(peca.locator("[data-toca]")).toHaveCount(1); await expect(mais).toHaveAttribute("aria-expanded", "true"); await expect(mais).toHaveAttribute("aria-expanded", "false"); await expect(page.getByRole("status").first()).toHaveText("Escolhido: Ler uma nota");
  });
  test("ordem: solta, a linha assenta no lugar novo sem voltar", async ({ page }) => {
    await abre(page, "ReorderList"); const linha = page.locator("li", { hasText: "Aplicativo" }); await arrasta(page, linha.getByRole("button"), 0, 140, false); const antes = (await linha.boundingBox())!.y; await page.mouse.up(); await page.waitForTimeout(30); const depois = (await linha.boundingBox())!.y; expect(Math.abs(depois - antes)).toBeLessThan(25);
    await page.waitForTimeout(400); expect((await linha.boundingBox())!.y).toBeGreaterThan(130);
  });
  test("carteira: a fila anda e para certa no cartão", async ({ page }) => {
    await abre(page, "WalletCard"); const fila = page.locator(".ob-carteira__fila"), frente = fila.locator("[aria-pressed=true]"); await frente.focus(); await page.keyboard.press("ArrowLeft"); await expect(frente).toContainText("Viagem"); await page.waitForTimeout(900);
    const f = (await fila.boundingBox())!, c = (await frente.boundingBox())!; expect(Math.abs(f.x + f.width / 2 - c.x - c.width / 2)).toBeLessThan(1);
  });
});
