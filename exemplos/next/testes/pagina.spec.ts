import { expect, test, type Page } from "@playwright/test";
import { biscoitos, hidratada, ouve } from "./comum";
// Trocar de aba leva a página de lado: a nova entra pelo lado da aba tocada e a anterior sai pelo outro (src/pagina.js).
// O tempo é parado e posto à mão, para o teste não depender da velocidade da máquina.
async function abre(page: Page, movimento: "reduce" | "no-preference" = "no-preference") {
  await page.emulateMedia({ reducedMotion: movimento }); await biscoitos(page, { tema: "light", idioma: "pt-BR" });
  await page.setViewportSize({ width: 960, height: 900 }); await page.goto("/pecas/TabItem"); await hidratada(page);
}
/** Toca nas abas pedidas, uma por vez, com as animações paradas em `ms` depois de cada toque, e diz onde cada página está. */
const toca = (page: Page, nomes: string[], ms: number) => page.evaluate(async ([nomes, ms]) => {
  const app = document.querySelector<HTMLElement>(".ob-app")!, passos = [];
  for (const nome of nomes as string[]) {
    [...app.querySelectorAll<HTMLElement>(".ob-app > .ob-tabbar > .ob-tab")].find((a) => a.textContent!.includes(nome) && !a.closest("[data-copia]"))!.click();
    await new Promise((r) => setTimeout(r));
    for (const a of app.getAnimations({ subtree: true })) if (!(a instanceof CSSTransition)) { a.pause(); a.currentTime = ms as number; }
    const x0 = app.getBoundingClientRect().left, onde = (e: Element) => Math.round(e.getBoundingClientRect().left - x0);
    passos.push({
      nova: onde([...app.children].find((e) => e.matches(".ob-app__body"))!), barra: onde([...app.children].find((e) => e.matches(".ob-tabbar"))!),
      saem: [...app.querySelectorAll(":scope > [data-copia]")].map((c) => ({ titulo: c.querySelector("h2")!.textContent, x: onde(c), escondida: c.getAttribute("aria-hidden") === "true" && (c as HTMLElement).inert })),
    });
  }
  return passos;
}, [nomes, ms] as const);

test("para a direita, a nova entra pela direita e a anterior sai pela esquerda; a barra não anda", async ({ page }) => {
  const queixas = ouve(page); await abre(page);
  const [comeco] = await toca(page, ["Ajustes"], 0);
  expect(comeco).toEqual({ nova: 340, barra: 16, saem: [{ titulo: "Início", x: 0, escondida: true }] });
  await abre(page);
  const [meio] = await toca(page, ["Pessoas"], 90);
  expect(meio.nova).toBeGreaterThan(0); expect(meio.nova).toBeLessThan(340); expect(meio.saem[0].x).toBeCloseTo(meio.nova - 340, -0.5); expect(meio.barra).toBe(16);
  expect(queixas).toEqual([]);
});
test("para a esquerda, é o contrário", async ({ page }) => {
  await abre(page); await page.getByRole("button", { name: "Ajustes" }).click(); await expect(page.locator(".ob-app [data-copia]")).toHaveCount(0);
  const [volta] = await toca(page, ["Início"], 0);
  expect(volta).toEqual({ nova: -340, barra: 16, saem: [{ titulo: "Ajustes", x: 0, escondida: true }] });
});
test("tocar em outra aba no meio do caminho continua de onde a página está", async ({ page }) => {
  await abre(page);
  const [um] = await toca(page, ["Pessoas"], 60);
  await abre(page);
  const dois = await page.evaluate(() => 0).then(() => toca(page, ["Pessoas"], 60)).then(() => toca(page, ["Ajustes"], 0));
  expect(dois[0].nova).toBeCloseTo(um.nova + 340, -0.5);
  expect(dois[0].saem.map((s) => s.titulo)).toEqual(["Início", "Pessoas"]);
  expect(dois[0].saem[0].x).toBeCloseTo(um.nova - 340, -0.5); expect(dois[0].saem[1].x).toBeCloseTo(um.nova, -0.5);
  // e voltar atrás: a página que ainda ia embora dá o lugar à verdadeira
  await abre(page); await toca(page, ["Pessoas"], 60);
  const [volta] = await toca(page, ["Início"], 0);
  expect(volta.nova).toBeCloseTo(um.nova - 340, -0.5); expect(volta.saem.map((s) => s.titulo)).toEqual(["Pessoas"]); expect(volta.saem[0].x).toBeCloseTo(um.nova, -0.5);
});
test("no fim, só fica a página nova; tocar na aba aberta não mexe em nada", async ({ page }) => {
  await abre(page); const app = page.locator(".ob-app").first();
  for (const nome of ["Pessoas", "Ajustes", "Início", "Pessoas"]) await page.getByRole("button", { name: nome }).click();
  await expect(page.locator("[data-copia]")).toHaveCount(0); await expect(app.locator("h2")).toHaveText(["Pessoas"]);
  await page.getByRole("button", { name: "Pessoas" }).click(); await expect(page.locator("[data-copia]")).toHaveCount(0);
});
test("a página que sai guarda o topo preso, mesmo que ele se solte no mesmo instante", async ({ page }) => {
  await abre(page);
  const [antes, depois] = await page.evaluate(async () => {
    const app = document.querySelector<HTMLElement>(".ob-app")!; app.dataset.rolou = "sim"; await new Promise((r) => setTimeout(r));
    app.querySelectorAll<HTMLElement>(".ob-tab")[2].click(); app.dataset.rolou = "nao"; await new Promise((r) => setTimeout(r));
    return [app.querySelector<HTMLElement>(":scope > [data-copia]")!.dataset.rolou, app.dataset.rolou];
  });
  expect([antes, depois]).toEqual(["sim", "nao"]);
  // quem procura a página na .ob-app acha a verdadeira, não a que sai
  expect(await page.evaluate(() => document.querySelector(".ob-app .ob-app__body")!.closest("[data-copia]"))).toBeNull();
});
test("se o navegador parar a animação, a página nova chega ao lugar mesmo assim", async ({ page }) => {
  await abre(page); expect((await toca(page, ["Pessoas"], 60))[0].nova).toBeGreaterThan(0);
  await expect(page.locator("[data-copia]")).toHaveCount(0);
  expect(await page.evaluate(() => document.querySelector(".ob-app__body")!.getBoundingClientRect().left - document.querySelector(".ob-app")!.getBoundingClientRect().left)).toBe(0);
});
test("com menos movimento, a troca é na hora", async ({ page }) => {
  await abre(page, "reduce");
  const [p] = await toca(page, ["Ajustes"], 0);
  expect(p).toEqual({ nova: 0, barra: 16, saem: [] });
});
