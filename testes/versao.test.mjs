import assert from "node:assert/strict"; import { test } from "node:test"; import { comEntrada, proxima } from "../build/versao.mjs";

test("número da próxima versão", () => {
  assert.equal(proxima("0.1.0", ["0.0.0-stage", "0.1.0"]), "0.1.1");
  assert.equal(proxima("0.1.0", ["0.1.0", "0.1.9", "0.1.10"]), "0.1.11");
  assert.equal(proxima("0.2.0", ["0.1.0", "0.1.4"]), "0.2.0");
  assert.equal(proxima("0.1.0", ["0.1.0", "0.2.3"]), "0.2.4");
  assert.equal(proxima("0.1.0", []), "0.1.0");
  assert.throws(() => proxima("0.2.0-beta", ["0.1.0"]));
});

test("entrada no CHANGELOG", () => {
  const antes = "# Mudanças\n\nTexto.\n\n## 0.1.0\n\n- Primeira.\n";
  assert.equal(comEntrada(antes, "0.1.1", ["Ajuste"]), "# Mudanças\n\nTexto.\n\n## 0.1.1\n\n- Ajuste\n\n## 0.1.0\n\n- Primeira.\n");
  assert.equal(comEntrada(antes, "0.1.0", ["Ajuste"]), antes);
});
