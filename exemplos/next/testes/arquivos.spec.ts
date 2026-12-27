import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// Dropzone, FileItem e FileUpload em uso: arrastar, soltar, recusar, tirar e concluir.
const abre = async (page: Page, peca: string) => { await biscoitos(page, { tema: "dark", idioma: "pt-BR" }); await page.goto("/pecas/" + peca); await hidratada(page); };
/** Arrasta de mentira: o mesmo evento que o navegador manda com arquivos do sistema. */
const arrasta = (page: Page, tipo: string, x: number, y: number, arquivos: [string, number][] = [["foto.png", 2000]]) => page.evaluate(([tipo, x, y, arquivos]) => {
  const d = new DataTransfer(); for (const [n, t] of arquivos) d.items.add(new File([new Uint8Array(t)], n));
  const e = new DragEvent(tipo, { bubbles: true, cancelable: true, clientX: x, clientY: y, dataTransfer: d });
  document.elementFromPoint(x, y)!.dispatchEvent(e); return e.defaultPrevented;
}, [tipo, x, y, arquivos] as const);

test("a área acorda com o arquivo por perto, abre com ele em cima e esquece quando ele vai embora", async ({ page }) => {
  await abre(page, "Dropzone");
  const area = page.locator(".ob-solta").first(), r = (await area.boundingBox())!, x = r.x + r.width / 2;
  await arrasta(page, "dragover", x, r.y + r.height / 2); await expect(area).toHaveAttribute("data-onde", "sobre");
  await expect(area.locator('[data-vez="sobre"]')).toHaveCSS("opacity", "1");
  await arrasta(page, "dragover", r.x + r.width + 8, r.y + 20); await expect(area).toHaveAttribute("data-onde", "perto");
  await expect(area).not.toHaveAttribute("data-onde", /./, { timeout: 2000 });
  // fora da área, o arquivo não toma o lugar da página
  expect(await arrasta(page, "dragover", 880, 4)).toBe(true);
});
test("soltar voa até o botão, entra na lista e chega ao fim", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const queixas = ouve(page); await abre(page, "FileUpload");
  const envio = page.locator(".ob-envio").first(), r = (await envio.locator(".ob-solta").boundingBox())!;
  for (const dx of [80, 50, 20]) await arrasta(page, "dragover", r.x + r.width / 2 + dx, r.y + 120);
  // o voo dura meio segundo: quem conta é a página, para uma máquina ocupada não o perder
  await page.evaluate(() => { const w = window as unknown as { voos: number }; w.voos = 0; new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach((n) => { if ((n as Element).matches?.(".ob-solta__voo")) w.voos++; }))).observe(document.querySelector(".ob-solta")!, { childList: true }); });
  await arrasta(page, "drop", r.x + r.width / 2 + 20, r.y + 120, [["foto.png", 2000], ["nota.txt", 10]]);
  await expect.poll(() => page.evaluate(() => (window as unknown as { voos: number }).voos)).toBe(1); await expect(envio.locator(".ob-solta__voo")).toHaveCount(0);
  await expect(envio.getByRole("alert")).toContainText("nota.txt não entra aqui. Envie imagens, PDF, DOCX, XLSX, MP4, MP3 ou ZIP.");
  await expect(envio.locator("li")).toHaveCount(3); await expect(envio.locator(".ob-envio__apoio")).toContainText("3 arquivos");
  const linha = envio.getByRole("group", { name: "foto.png" });
  await expect(linha).toHaveAttribute("data-estado", "uploading"); await expect(linha.locator(".ob-arquivo__meta")).toContainText("falta");
  // a barra acompanha o número enquanto ele anda
  const atraso = await linha.evaluate((el) => { const t = el.querySelector(".ob-barra__trilho")!, l = t.querySelector("line")!; return Number(t.getAttribute("aria-valuenow")) - (100 * (Number(l.getAttribute("x2")) - 5)) / (t.clientWidth - 10); });
  expect(Math.abs(atraso)).toBeLessThan(15);
  await expect(linha).toHaveAttribute("data-estado", "done", { timeout: 8000 }); await expect(envio.getByRole("status")).toContainText("Enviado: foto.png");
  expect(queixas).toEqual([]);
});
test("tirar um arquivo leva o foco para o seguinte, e o último o devolve à área", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await abre(page, "FileUpload");
  const envio = page.locator(".ob-envio").first(), botao = (n: string) => envio.getByRole("button", { name: new RegExp("(Cancelar|Remover): " + n) });
  const altura = (await envio.boundingBox())!.height, passo = 78 + 14;
  await botao("painel-de-ideias.png").focus(); await page.keyboard.press("Enter");
  await expect(botao("contrato.pdf")).toBeFocused(); await expect(envio.locator("li")).toHaveCount(1);
  expect(altura - (await envio.boundingBox())!.height).toBeCloseTo(passo, 0);
  await page.keyboard.press("Enter"); await expect(envio.locator(".ob-solta__area")).toBeFocused(); await expect(envio.locator("li")).toHaveCount(0);
  await expect(envio.locator(".ob-envio__apoio")).toHaveText("Arraste ou escolha no aparelho");
  await envio.getByRole("button", { name: "Concluir" }).click(); await expect(envio.getByRole("button", { name: "Tudo enviado" })).toBeVisible();
});
test("escolher no aparelho confere tipo e tamanho, e o mesmo arquivo pode voltar", async ({ page }) => {
  await abre(page, "FileUpload");
  const envio = page.locator(".ob-envio").first(), campo = envio.locator('input[type="file"]'), pdf = { name: "x.pdf", mimeType: "application/pdf", buffer: Buffer.from("a") };
  const [escolha] = await Promise.all([page.waitForEvent("filechooser"), envio.locator(".ob-solta__area").click()]); expect(escolha.isMultiple()).toBe(true);
  await campo.setInputFiles({ name: "x.exe", mimeType: "", buffer: Buffer.from("a") }); await expect(envio.getByRole("alert")).toContainText("x.exe não entra"); await expect(envio.locator("li")).toHaveCount(2);
  await campo.setInputFiles(pdf); await expect(envio.getByRole("alert")).toBeEmpty(); await campo.setInputFiles(pdf); await expect(envio.locator("li")).toHaveCount(4);
});
test("a linha não muda de altura entre os estados, e em coluna estreita nada sai dela", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 }); await abre(page, "FileItem");
  for (const l of await page.locator(".ob-arquivo").all()) {
    const r = (await l.boundingBox())!, erro = (await l.getAttribute("data-estado")) === "error";
    if (erro) expect(r.height).toBeGreaterThanOrEqual(78); else expect(r.height).toBeCloseTo(78, 0); // só a mensagem de erro pode quebrar em mais linhas
    for (const f of await l.locator(".ob-arquivo__nome > span:nth-child(2), .ob-arquivo__acoes").all()) { const q = await f.boundingBox(); if (q) expect(q.x + q.width).toBeLessThanOrEqual(r.x + r.width); }
  }
});
test("imagem solta aparece ela mesma, e o resto ganha o ícone do tipo", async ({ page }) => {
  const queixas = ouve(page); await abre(page, "FileUpload");
  const envio = page.locator(".ob-envio").first(), marca = (n: string) => envio.getByRole("group", { name: n }).locator(".ob-arquivo__marca");
  // metade vermelha, metade azul: 300 × 100, para conferir também o corte
  const png = await page.evaluate(() => { const c = document.createElement("canvas"); c.width = 300; c.height = 100; const x = c.getContext("2d")!; x.fillStyle = "#f00"; x.fillRect(0, 0, 150, 100); x.fillStyle = "#00f"; x.fillRect(150, 0, 150, 100); return c.toDataURL().split(",")[1]; });
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><path fill="#0f0" d="M0 0h20v20H0z"/></svg>';
  await envio.locator('input[type="file"]').setInputFiles([
    { name: "foto.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") }, { name: "sem-tipo", mimeType: "image/png", buffer: Buffer.from(png, "base64") }, { name: "marca.svg", mimeType: "image/svg+xml", buffer: Buffer.from(svg) },
    { name: "quebrada.png", mimeType: "image/png", buffer: Buffer.from("nada") }, { name: "custos.xlsx", mimeType: "", buffer: Buffer.from("a") }, { name: "aula.mp4", mimeType: "video/mp4", buffer: Buffer.from("a") },
  ]);
  const cores = (n: string) => marca(n).locator("canvas").evaluate((c) => { const e = c as HTMLCanvasElement, d = e.getContext("2d")!.getImageData(0, e.height >> 1, e.width, 1).data; return [0.25, 0.75].map((x) => { const i = Math.floor(e.width * x) * 4; return [...d.slice(i, i + 3)].join(); }); });
  for (const n of ["foto.png", "sem-tipo", "marca.svg"]) { await expect(marca(n).locator("canvas")).toBeVisible(); await expect(marca(n).locator("svg")).toHaveCount(0); const r = (await marca(n).locator("canvas").boundingBox())!; expect([r.width, r.height]).toEqual([44, 44]); }
  expect(await cores("foto.png")).toEqual(["255,0,0", "0,0,255"]); expect(await cores("marca.svg")).toEqual(["0,255,0", "0,255,0"]);
  for (const [n, familia] of [["quebrada.png", "image"], ["custos.xlsx", "sheet"], ["aula.mp4", "video"], ["contrato.pdf", "pdf"]]) { await expect(marca(n).locator("svg")).toHaveAttribute("data-familia", familia); await expect(marca(n).locator("svg")).toBeVisible(); await expect(marca(n)).toHaveText(""); }
  expect(queixas).toEqual([]); // nem a política de segurança reclamou
});
test("imagem em pé e comprida cabe nos 44 px, na linha e no voo", async ({ page }) => {
  await abre(page, "FileUpload"); const envio = page.locator(".ob-envio").first();
  const faz = (w: number, h: number) => page.evaluate(([w, h]) => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d")!.fillRect(0, 0, w, h); return c.toDataURL().split(",")[1]; }, [w, h]);
  await envio.locator('input[type="file"]').setInputFiles(await Promise.all([["em-pe.png", 300, 500], ["tira.png", 200, 4000], ["faixa.png", 4000, 200]].map(async ([n, w, h]) => ({ name: n as string, mimeType: "image/png", buffer: Buffer.from(await faz(w as number, h as number), "base64") }))));
  for (const n of ["em-pe.png", "tira.png", "faixa.png"]) {
    const linha = envio.getByRole("group", { name: n }), c = linha.locator("canvas"); await expect(c).toBeVisible();
    // as duas medidas de uma vez: a lista ainda pode estar crescendo
    const [r, q] = await linha.evaluate((l) => [l, l.querySelector("canvas")!].map((e) => { const { y, width, height } = e.getBoundingClientRect(); return { y, width, height }; })); expect([q.width, q.height]).toEqual([44, 44]); expect(q.y - r.y).toBeCloseTo((r.height - 44) / 2, 0);
  }
  const voo = await page.evaluate(() => { const s = document.querySelector(".ob-solta")!, v = document.createElement("span"); v.className = "ob-solta__voo"; const c = document.createElement("canvas"); c.width = 144; c.height = 216; v.append(c); s.append(v); const r = [c.offsetWidth, c.offsetHeight]; v.remove(); return r; });
  expect(voo).toEqual([58, 72]);
});
test("clicar no arquivo mostra a imagem ou o texto na janela, e o PDF em uma aba", async ({ page }) => {
  const queixas = ouve(page); await abre(page, "FileUpload"); const envio = page.locator(".ob-envio").first(), linha = (n: string) => envio.getByRole("group", { name: n });
  await page.evaluate(() => { const w = window as unknown as { abas: string[] }; w.abas = []; const cria = URL.createObjectURL; URL.createObjectURL = (b) => { w.abas.push((b as Blob).type); return cria.call(URL, b); }; window.open = () => null; });
  const png = await page.evaluate(() => { const c = document.createElement("canvas"); c.width = 1600; c.height = 2400; const x = c.getContext("2d")!; x.fillStyle = "#0a0"; x.fillRect(0, 0, 1600, 2400); return c.toDataURL().split(",")[1]; });
  await envio.locator('input[type="file"]').setInputFiles([{ name: "foto.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") }, { name: "falso.pdf", mimeType: "text/html", buffer: Buffer.from("a") }, { name: "pacote.zip", mimeType: "", buffer: Buffer.from("a") }, { name: "quebrada.png", mimeType: "image/png", buffer: Buffer.from("a") }]);
  const ver = linha("foto.png").getByRole("button", { name: "Ver: foto.png", exact: true }); await expect(ver).toBeVisible();
  // clicar em cima do nome também abre
  const r = (await linha("foto.png").locator(".ob-arquivo__nome").boundingBox())!; await page.mouse.click(r.x + 10, r.y + 8);
  const janela = page.getByRole("dialog", { name: "foto.png" }), foto = janela.getByRole("img", { name: "foto.png" }); await expect(foto).toBeVisible();
  // lê a cor em uma cópia nova a cada vez: ler várias vezes o mesmo canvas faz o Chrome reclamar, e a queixa seria do teste
  await expect.poll(() => foto.evaluate((c) => { const x = document.createElement("canvas").getContext("2d")!; x.drawImage(c as HTMLCanvasElement, 0, 0); return [...x.getImageData(5, 5, 1, 1).data].join(); })).toBe("0,170,0,255");
  const f = (await foto.boundingBox())!, tela = page.viewportSize()!; expect(f.width / f.height).toBeCloseTo(1600 / 2400, 2); expect(f.y).toBeGreaterThan(0); expect(f.y + f.height).toBeLessThan(tela.height);
  await page.keyboard.press("Escape"); await expect(janela).toHaveCount(0); await expect(ver).toBeFocused();
  await linha("falso.pdf").getByRole("button", { name: "Ver: falso.pdf", exact: true }).click(); expect(await page.evaluate(() => (window as unknown as { abas: string[] }).abas)).toEqual(["application/pdf"]);
  for (const n of ["pacote.zip", "quebrada.png"]) await expect(linha(n).getByRole("button", { name: /^Ver:/ })).toHaveCount(0);
  // o x continua sendo só o x
  await linha("foto.png").getByRole("button", { name: /Remover|Cancelar/ }).click(); await expect(linha("foto.png")).toHaveCount(0); await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(queixas).toEqual([]);
});
