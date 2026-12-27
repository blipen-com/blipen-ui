import { gzipSync } from "node:zlib";
import { expect, test, type APIRequestContext } from "@playwright/test";
// Quanto JavaScript, comprimido, uma peça soma à página. Antes de cada peça ter o seu arquivo, um botão somava 32 KB.
async function peso(request: APIRequestContext, rota: string) {
  const html = await (await request.get(rota)).text();
  const js = new Set([...html.matchAll(/<script[^>]*\bsrc="([^"]+)"[^>]*>/g)].filter((m) => !/nomodule/i.test(m[0])).map((m) => m[1]));
  let total = 0;
  for (const s of js) total += gzipSync(await (await request.get(s)).body()).length / 1024;
  return total;
}
test("a peça traz só o que usa", async ({ request }) => {
  const vazia = await peso(request, "/peso/vazia"), botao = await peso(request, "/peso/botao") - vazia, campo = await peso(request, "/peso/campo") - vazia;
  console.log(`KB comprimidos: botão ${botao.toFixed(1)}, campo ${campo.toFixed(1)}`);
  expect(botao).toBeLessThan(16); expect(campo).toBeLessThan(16);
});
