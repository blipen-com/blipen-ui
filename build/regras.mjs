// Preenche o que é gerado em rules/: as tabelas de tokens e de peças, nos dois idiomas, e as amostras de cor.
// Roda junto com `npm run build` e `npm run check`. O texto em volta das tabelas é escrito à mão.
// Valor e texto em português: tokens/tokens.json. Texto em inglês: tokens/usage.en.json.
import fs from "node:fs"; import path from "node:path";
const raiz = path.join(import.meta.dirname, ".."), pasta = path.join(raiz, "rules"), conferindo = process.argv.includes("--check");
const le = (f) => fs.readFileSync(path.join(raiz, f), "utf8"), T = JSON.parse(le("tokens/tokens.json")), INGLES = JSON.parse(le("tokens/usage.en.json"));

// Toda peça de components/ está em um grupo. O nome do grupo vem em inglês e em português.
const PECAS = [
  ["Buttons", "Botões", "Button IconButton ActionButton HoldButton"],
  ["Fields", "Campos", "TextField TextArea NumberInput AmountField OtpInput TagInput Keypad AskBar Conversation CodeScanner FormField"],
  ["Choices", "Escolhas", "Checkbox Switch SegmentedControl ToggleGroup Select PersonPicker ScrollSelect ArcSlider Calendar PeriodPicker TimeRange ReorderList ColorPicker ThemeSwitch"],
  ["Files", "Arquivos", "Dropzone FileItem FileUpload"],
  ["Status", "Estado", "Badge Spinner Skeleton Loading EmptyState Notice NotificationStack Receipt SendFlight ProgressBar ProgressTracker StepDots Dial VoiceDial VoiceBar CallPanel TimedRequest"],
  ["Numbers and plans", "Números e planos", "StatCard TrendChart GoalGauge RankBars StageFunnel ShareChart FlowChart WalletCard PricingTable FeatureGrid DayStrip"],
  ["Overlays", "Sobreposição", "Dialog AlertDialog StepDialog DropdownMenu Popover Tooltip"],
  ["Navigation", "Navegação", "NavItem TabItem DockBar TreeView Breadcrumb"],
  ["Structure", "Estrutura", "Card CardHeader CardContent CardFooter PostCard RowActions DayList LoadMore Separator ScrollArea Avatar AvatarGroup Kbd CodeBlock QrCode"],
  ["Permissions", "Permissões", "PermissionDial PermissionRow PermissionFlow"],
  ["Sites", "Site", "WaterSurface ReliefText LitText"],
  ["Base", "Base", "Icon ItemMark BlipenMark BlipenUiMark LocaleRoot"],
];
const naTabela = PECAS.flatMap((g) => g[2].split(" ")), naPasta = fs.readdirSync(path.join(raiz, "components")).filter((n) => /^[A-Z]/.test(n));
const erros = [...naPasta.filter((n) => !naTabela.includes(n)).map((n) => `${n} não está em nenhum grupo de PECAS, em build/regras.mjs`), ...naTabela.filter((n, i) => !naPasta.includes(n) || naTabela.indexOf(n) !== i).map((n) => `${n} sobra ou se repete em PECAS, em build/regras.mjs`)];

const lista = { ...Object.fromEntries(["color", "spacing", "radius", "shadow", "size", "duration", "ease"].map((k) => [k, T[k].tokens])), type: T.type.groups.flatMap((g) => g.styles) };
const nomes = Object.values(lista).flat().map((t) => t.name);
erros.push(...nomes.filter((n) => !INGLES[n]).map((n) => `falta ${n} em tokens/usage.en.json`), ...Object.keys(INGLES).filter((n) => !nomes.includes(n)).map((n) => `${n} sobra em tokens/usage.en.json`));
if (erros.length) { console.error("rules/:\n- " + erros.join("\n- ")); process.exit(1); }

const cor = (nome) => lista.color.find((t) => t.name === nome), aponta = (v) => /^\{(.+)\}$/.exec(v)?.[1], valor = (v, m) => (aponta(v) ? valor(cor(aponta(v)).value[m], m) : v);
const linhas = (cabeca, corpo) => [cabeca, cabeca.map(() => "---"), ...corpo].map((l) => `| ${l.join(" | ")} |`).join("\n");
const c = (s) => "`" + s + "`";
// No texto em português dos tokens, o nome de outro token vem sem crase: aqui ele ganha
const uso = (t, pt) => (pt ? t.usage.replace(/(?<![\w`.-])(?:color|shadow|radius)-[a-z0-9-]+/g, c) : INGLES[t.name]);
const simples = (k, cabeca) => (pt) => linhas(pt ? ["Token", cabeca[1], "Para que serve"] : ["Token", cabeca[0], "What it is for"], lista[k].map((t) => [c(t.name), k === "ease" ? c(t.value) : t.value, uso(t, pt)]));
const TABELAS = {
  color: (pt) => linhas(pt ? ["", "Token", "Escuro", "Claro", "Para que serve"] : ["", "Token", "Dark", "Light", "What it is for"], lista.color.map((t) => [
    `<img src="img/colors/${t.name}.svg" width="48" height="24" alt="">`, c(t.name), ...["dark", "light"].map((m) => (aponta(t.value[m]) ? `${pt ? "igual a" : "same as"} ${c(aponta(t.value[m]))}` : c(t.value[m]))), uso(t, pt)])),
  type: (pt) => linhas(pt ? ["Estilo", "Tamanho / linha", "Peso", "Para que serve"] : ["Style", "Size / line", "Weight", "What it is for"], lista.type.map((s) => [c(s.name), `${s.fontSize} / ${s.lineHeight}`, s.fontWeight, uso(s, pt)])),
  shadow: (pt) => linhas(pt ? ["Token", "Para que serve"] : ["Token", "What it is for"], lista.shadow.map((t) => [c(t.name), uso(t, pt)])),
  spacing: simples("spacing", ["Value", "Valor"]), radius: simples("radius", ["Value", "Valor"]), size: simples("size", ["Value", "Valor"]), duration: simples("duration", ["Time", "Tempo"]), ease: simples("ease", ["Curve", "Curva"]),
  components: (pt) => linhas(pt ? ["Para", "Peças"] : ["For", "Components"], PECAS.map(([en, br, l]) => [pt ? br : en, l.split(" ").map((n) => `[${c(n)}](../components/${n}/)`).join(", ")])),
};

const saida = new Map(), vistas = new Set();
for (const f of fs.readdirSync(pasta).filter((f) => f.endsWith(".md"))) {
  const pt = f.endsWith(".pt-BR.md");
  saida.set(f, fs.readFileSync(path.join(pasta, f), "utf8").replace(/<!-- table:(\w+) -->[\s\S]*?<!-- \/table -->/g, (_, k) => {
    if (!TABELAS[k]) throw new Error(`rules/${f} pede a tabela "${k}", que não existe em build/regras.mjs`);
    vistas.add(k + pt); return `<!-- table:${k} -->\n${TABELAS[k](pt)}\n<!-- /table -->`;
  }));
}
for (const k of Object.keys(TABELAS)) for (const pt of [false, true]) if (!vistas.has(k + pt)) throw new Error(`a tabela "${k}" não aparece em nenhuma página de rules/ em ${pt ? "português" : "inglês"}`);
for (const t of lista.color) {
  const metade = (m, x) => `<path fill="${valor(cor("color-page").value[m], m)}" d="M${x} 0h24v24H${x}z"/><path fill="${valor(t.value[m], m)}" d="M${x} 0h24v24H${x}z"/>`;
  saida.set(`img/colors/${t.name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="24" viewBox="0 0 48 24"><clipPath id="a"><rect width="48" height="24" rx="12"/></clipPath><g clip-path="url(#a)">${metade("dark", 0)}${metade("light", 24)}</g><rect x=".5" y=".5" width="47" height="23" rx="11.5" fill="none" stroke="#808080" stroke-opacity=".35"/></svg>\n`);
}
const amostras = path.join(pasta, "img/colors"), sobram = fs.existsSync(amostras) ? fs.readdirSync(amostras).filter((f) => f.endsWith(".svg") && !saida.has("img/colors/" + f)) : [];
const difere = [...saida].filter(([f, v]) => { const p = path.join(pasta, f); return !fs.existsSync(p) || fs.readFileSync(p, "utf8") !== v; }).map(([f]) => f);
if (conferindo && difere.length + sobram.length) { console.error([...difere.map((f) => "Desatualizado: rules/" + f), ...sobram.map((f) => "Sobra: rules/img/colors/" + f)].join("\n")); process.exit(1); }
fs.mkdirSync(amostras, { recursive: true });
if (!conferindo) { for (const f of sobram) fs.rmSync(path.join(amostras, f)); for (const f of difere) fs.writeFileSync(path.join(pasta, f), saida.get(f)); }
console.log(`rules: ${saida.size} arquivos, ${difere.length} ${conferindo ? "diferentes" : "gravados"}.`);
