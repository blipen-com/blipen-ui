// Troca, na hora de empacotar, os textos que os itens affectUI trazem fixos em inglês por chamadas
// à camada de idiomas (src/i18n.jsx), três cores fixas do interruptor pelo token do primário, e acertos no movimento do botão, no grupo de avatares e em quem recebe um elemento de fora.
// Os arquivos dos itens não são editados.
// Cada linha: [trecho exato da fonte, o que entra no lugar, quantas vezes aparece (padrão 1)].
import fs from "node:fs";
import path from "node:path";

const T = (key, vars) => `__t(${JSON.stringify(key)}${vars ? ", " + vars : ""})`;
const OPTIONAL = [">Optional</span>", `>{${T("aui.optional")}}</span>`];

export const PATCHES = {
  avatar: [
    // Vindo de uma página do servidor (Next.js), o tipo do filho chega embrulhado e não é o próprio Avatar.
    ["(item.type === Avatar ?", '(item.type === Avatar || typeof item.type === "object" ?'],
    ["aria-label={`${new Intl.NumberFormat().format(more)} more`}", `aria-label={${T("aui.avatar.more", "{ count: more }")}}`],
    ["`${who}, ${STATUS_LABEL[status]}`", '`${who}, ${__t("aui.avatar." + status)}`'],
  ],
  // Ao trocar o nome, a largura desliza: até ela chegar, o nome fica em uma linha, para o botão não crescer e voltar.
  button: [["el.animate([{ width: `${from}px` }, { width: `${width}px` }], {", 'el.animate([{ width: `${from}px`, whiteSpace: "nowrap" }, { width: `${width}px`, whiteSpace: "nowrap" }], {']],
  breadcrumb: [
    ['"aria-label": ariaLabel = "Breadcrumb",', `"aria-label": ariaLabel = ${T("aui.breadcrumb")},`],
    ['aria-label={items.length === 1 ? "Show 1 more crumb" : `Show ${items.length} more crumbs`}', `aria-label={${T("aui.showMoreCrumbs", "{ count: items.length }")}}`],
    ['aria-label="More crumbs"', `aria-label={${T("aui.moreCrumbs")}}`],
  ],
  "code-block": [
    ['aria-label={copied ? "Copied" : "Copy code"}', `aria-label={copied ? ${T("aui.copied")} : ${T("aui.copyCode")}}`],
    ['title={copied ? "Copied" : "Copy code"}', `title={copied ? ${T("aui.copied")} : ${T("aui.copyCode")}}`],
    ['{copied ? "Copied" : ""}', `{copied ? ${T("aui.copied")} : ""}`],
    ['aria-label={scrolls ? `${label || "Code"}, code` : undefined}', `aria-label={scrolls ? ${T("aui.codeRegion", `{ label: label || ${T("aui.code")} }`)} : undefined}`],
  ],
  // Vindo de uma página do servidor (Next.js), o elemento pode chegar embrulhado: Children.toArray o abre. Também em form-field.
  dialog: [
    ["  cloneElement,\n  isValidElement,", "  Children,\n  cloneElement,\n  isValidElement,"],
    ["  if (!isValidElement(trigger)) return null;", "  if (trigger && !isValidElement(trigger)) trigger = Children.toArray(trigger)[0];\n  if (!isValidElement(trigger)) return null;"],
    ['closeLabel = "Close",', `closeLabel = ${T("aui.close")},`],
    ['confirmLabel = "Confirm",', `confirmLabel = ${T("aui.confirm")},`],
    ['cancelLabel = "Cancel",', `cancelLabel = ${T("aui.cancel")},`],
  ],
  "dropdown-menu": [['empty = "Nothing here yet",', `empty = ${T("aui.nothingHere")},`], ["side, align, 6)", "side, align, 10)"]],
  popover: [["  offset = 6,", "  offset = 10,"]],
  tooltip: [["  offset = 6,", "  offset = 10,"]],
  "form-field": [
    OPTIONAL,
    ["import { cloneElement,", "import { Children, cloneElement,"],
    ['const child = typeof children === "function" ? null : isValidElement<Record<string, unknown>>(children) ? children : null;', 'if (typeof children !== "function" && !isValidElement(children)) { const um = Children.toArray(children); if (um.length === 1 && isValidElement(um[0])) children = um[0]; }\n  const child = typeof children === "function" ? null : isValidElement<Record<string, unknown>>(children) ? children : null;'],
  ],
  kbd: [
    ["const label = mac ? named.mac : named.other;", "const label = __k(mac ? named.mac : named.other);"],
    ["spoken: named.spoken[mac ? 0 : 1],", "spoken: __k(named.spoken[mac ? 0 : 1]),"],
  ],
  "notification-stack": [
    ['aria-label="Notifications"', `aria-label={${T("aui.notifications")}}`],
    ["aria-label={`Dismiss ${notice.title}`}", `aria-label={${T("aui.dismiss", "{ title: notice.title }")}}`],
  ],
  "number-input": [
    OPTIONAL,
    ['aria-label={dir > 0 ? "Increase" : "Decrease"}', `aria-label={dir > 0 ? ${T("aui.increase")} : ${T("aui.decrease")}}`],
    ["new Intl.NumberFormat(undefined, formatOptions)", "new Intl.NumberFormat(__loc(), formatOptions)"],
  ],
  "otp-input": [
    // O código também muda por fora (Keypad): a caixa em uso vai para o fim dele, como quando se digita no próprio campo.
    ["const counter = useRef(0);", "const counter = useRef(0);\n  const typed = useRef<string | null>(null);"],
    ["    prevCode.current = code;", "    prevCode.current = code;\n    if (typed.current !== code) setIdx(Math.min(code.length, length - 1));\n    typed.current = null;"],
    ["    if (value === undefined) setInner(next);", "    typed.current = next;\n    if (value === undefined) setInner(next);"],
    ['errorMessage = "That code didn\'t work. Try again.",', `errorMessage = ${T("aui.otp.error")},`],
    ['successLabel = "Verified",', `successLabel = ${T("aui.otp.verified")},`],
    ['label = "Verification code",', `label = ${T("aui.otp.label")},`],
    ['setAnnounce("Verifying code")', `setAnnounce(${T("aui.otp.verifying")})`],
    [': "That code didn\'t work")', `: ${T("aui.otp.errorShort")})`],
    ['setAnnounce("You can resend the code now")', `setAnnounce(${T("aui.otp.canResend")})`],
    ['setAnnounce("A new code is on its way")', `setAnnounce(${T("aui.otp.newCode")})`],
    ['aria-label={`${label}, ${length} ${numeric ? (length === 1 ? "digit" : "digits") : length === 1 ? "character" : "characters"}`}', 'aria-label={`${label}, ${__t(numeric ? "aui.otp.digits" : "aui.otp.characters", { count: length })}`}'],
    [">Didn't get a code?</span>", `>{${T("aui.otp.didntGet")}}</span>`],
    ['Resend in{"\\u00a0"}', `{${T("aui.otp.resendIn")}}{"\\u00a0"}`],
    ["Resend code\n", `{${T("aui.otp.resend")}}\n`],
  ],
  "progress-tracker": [
    ['title = "Getting started",', `title = ${T("aui.gettingStarted")},`],
    ["aria-valuetext={`${num.format(count)} of ${num.format(total)} done`}", `aria-valuetext={${T("aui.progressDone", "{ count: num.format(count), total: num.format(total) }")}}`],
  ],
  "segmented-control": [['c.toLocaleString("en-US")', "c.toLocaleString(__loc())"]],
  select: [OPTIONAL, ['placeholder = "Choose…",', `placeholder = ${T("aui.choose")},`]],
  skeleton: [['label = "Loading"', `label = ${T("aui.loading")}`]],
  // Visual: com um primário colorido, o hover e o botão do interruptor vêm do token, não de um cinza fixo.
  switch: [
    ["--ui-swc-on-hover: rgba(0, 0, 0, 0.78);", "--ui-swc-on-hover: color-mix(in srgb, var(--ui-swc-on) 88%, #000000);"],
    ["--ui-swc-on-hover: rgba(255, 255, 255, 0.8);", "--ui-swc-on-hover: color-mix(in srgb, var(--ui-swc-on) 88%, #ffffff);"],
    [".ui-swc__thumb { background: #161618; box-shadow: none; }", ".ui-swc__thumb { background: var(--aui-on-primary, #161618); box-shadow: none; }"],
  ],
  "tag-input": [
    OPTIONAL,
    ['placeholder = "Add…",', `placeholder = ${T("aui.tag.add")},`],
    ["`${added[0]} added` : `${added.length} added`", `${T("aui.tag.added", "{ tag: added[0] }")} : ${T("aui.tag.addedMany", "{ count: added.length }")}`],
    ["setSaid(`${tag} removed`)", `setSaid(${T("aui.tag.removed", "{ tag }")})`],
    ["aria-label={`Remove ${t}`}", `aria-label={${T("aui.tag.remove", "{ tag: t }")}}`],
    ["`Up to ${max} at a time.`", T("aui.tag.upTo", "{ max }")],
    ['"Add more…"', T("aui.tag.addMore")],
  ],
  "text-area": [
    OPTIONAL,
    ['aria-label={expanded ? "Less room" : "More room"}', `aria-label={expanded ? ${T("aui.lessRoom")} : ${T("aui.moreRoom")}}`],
    ["{text.length.toLocaleString()}/{maxLength.toLocaleString()}", "{text.length.toLocaleString(__loc())}/{maxLength.toLocaleString(__loc())}"],
  ],
  "text-field": [
    OPTIONAL,
    ['aria-label="Clear"', `aria-label={${T("aui.clear")}}`],
    ['aria-label={revealed ? "Hide password" : "Show password"}', `aria-label={revealed ? ${T("aui.hidePassword")} : ${T("aui.showPassword")}}`],
    ['aria-label={copied ? "Copied" : "Copy"}', `aria-label={copied ? ${T("aui.copied")} : ${T("aui.copy")}}`],
    ['{copied ? "Copied" : ""}', `{copied ? ${T("aui.copied")} : ""}`],
  ],
  "tree-view": [['emptyText = "Empty",', `emptyText = ${T("aui.empty")},`]],
};

/** Aplica as trocas a uma fonte. Falha se um trecho não aparecer exatamente o número esperado de vezes. */
export function patchSource(slug, source) {
  const list = PATCHES[slug];
  if (!list) return source;
  let out = source;
  for (const [find, replace, times = 1] of list) {
    const found = out.split(find).length - 1;
    if (found !== times) throw new Error(`i18n-patch: ${slug}: esperava ${times}× e achei ${found}×: ${find.slice(0, 70)}`);
    out = out.split(find).join(replace);
  }
  return out;
}

export function i18nPatchPlugin(i18nModule) {
  const head = `import { t as __t, getLocale as __loc, keyName as __k } from ${JSON.stringify(i18nModule)};\n`;
  return {
    name: "blipen-i18n-patch",
    setup(build) {
      build.onLoad({ filter: /-clean\.tsx$/ }, (args) => {
        const slug = path.basename(args.path).replace(/-clean\.tsx$/, "");
        if (!PATCHES[slug]) return null;
        const source = fs.readFileSync(args.path, "utf8");
        return { contents: head + patchSource(slug, source), loader: "tsx", resolveDir: path.dirname(args.path) };
      });
    },
  };
}
