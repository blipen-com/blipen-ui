// O anel de foco é de quem navega com o teclado. O navegador também o mostra quando uma janela abre sozinha e leva o foco
// para o primeiro botão; aí ele sobra. Até a primeira tecla, e de novo a cada toque, a página fica marcada e bundle.css esconde o anel.
// Sem este arquivo a marca não existe e o anel aparece sempre: a falha fica do lado de quem precisa dele.
const MARCA = "data-ponteiro", SOLTAS = ["Shift", "Control", "Alt", "Meta", "CapsLock"];
if (typeof document !== "undefined") {
  const raiz = document.documentElement;
  raiz.setAttribute(MARCA, "");
  addEventListener("pointerdown", () => raiz.setAttribute(MARCA, ""), true);
  addEventListener("keydown", (e) => { if (!SOLTAS.includes(e.key) && !e.metaKey && !e.ctrlKey) raiz.removeAttribute(MARCA); }, true);
}
