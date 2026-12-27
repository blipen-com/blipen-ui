import { defineConfig } from "@playwright/test";
// "producao" roda sobre `yarn build`. "avisos" roda no modo de desenvolvimento, que é onde o React diz tudo o que não bate
// entre o servidor e o navegador; em produção ele só diz que algo não bateu.
export default defineConfig({
  testDir: "testes", fullyParallel: true, workers: 6, timeout: 30_000, reporter: process.env.CI ? [["list"], ["github"]] : "list", // no GitHub, a falha aparece na página da execução
  use: { locale: "pt-BR", reducedMotion: "reduce" } as object,
  projects: [
    { name: "producao", use: { baseURL: "http://127.0.0.1:3330" } },
    { name: "avisos", testMatch: "hidratacao.spec.ts", use: { baseURL: "http://127.0.0.1:3331" } },
  ],
  webServer: [
    { command: "npx next start --port 3330 --hostname 127.0.0.1", url: "http://127.0.0.1:3330/peso/vazia", reuseExistingServer: false },
    { command: "npx next dev --port 3331 --hostname 127.0.0.1", url: "http://127.0.0.1:3331/peso/vazia", reuseExistingServer: false },
  ],
});
