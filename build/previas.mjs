// Prévias com exemplo próprio da Blipen UI. Uso: node build/previas.mjs (grava components/<peça>/preview.html)
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const esbuild = createRequire(import.meta.url)(process.env.BLIPEN_ESBUILD ?? "esbuild"), raiz = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const T = String.raw, P = {};
P.AlertDialog = [340, T`mount(<div style={{ position: "relative", height: 340 }}><AlertDialog contained defaultOpen danger title="Excluir este projeto?" description="Ele vai para a lixeira e some de vez em 30 dias." confirmLabel="Excluir" cancelLabel="Cancelar" /></div>);`];
P.Dialog = [420, T`mount(<div style={{ position: "relative", height: 420 }}><Dialog contained open size="sm" title="Novo projeto" description="Você decide quem entra depois." footer={<><Button variant="secondary">Cancelar</Button><Button>Criar projeto</Button></>}><TextField label="Nome do projeto" defaultValue="Viagem" /></Dialog></div>);`];
P.ScrollArea = [260, T`mount(<div className="ob-card ob-card--well" style={{ width: 360, padding: 12, borderRadius: 28 }}><ScrollArea type="always" fade maxHeight={180} aria-label="Versões"><div className="col" style={{ padding: "4px 18px 4px 10px", gap: 14 }}>
  {["hoje", "há 3 dias", "há 2 semanas", "há 1 mês", "há 3 meses", "há 6 meses", "há 1 ano"].map((q, i) => <div key={q} className="row" style={{ justifyContent: "space-between" }}><span>{"Versão " + (7 - i)}</span><span className="ob-muted">{q}</span></div>)}
</div></ScrollArea></div>);`];
P.TabItem = [140, T`mount(<div className="ob-touch" style={{ width: 340 }}><nav className="ob-tabbar" aria-label="Abas"><TabItem icon="all" label="Início" current /><TabItem icon="people" label="Pessoas" badge="4" /><TabItem icon="settings" label="Ajustes" /></nav></div>);`];
P.StepDialog = [620, T`mount(<div className="ob" style={{ position: "relative", height: 560, borderRadius: 24, overflow: "hidden", display: "flex", flexDirection: "column", background: "var(--color-page)" }}><div className="ob ob-etapa"><div className="ob-scrim"></div><div className="ob-etapa__rola"><div className="ob-step" role="dialog" aria-modal="true" aria-label="Confirme seu e-mail">
  <div className="col" style={{ gap: 6 }}><h2 className="text-heading" style={{ margin: 0 }}>Confirme seu e-mail</h2><p className="ob-muted" style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>Enviamos um código de seis dígitos.</p></div>
  <TextField label="Código" /><div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}><Button variant="secondary">Voltar</Button><Button>Continuar</Button></div>
</div></div></div></div>);`];
P.LocaleRoot = [320, T`function Demo() { const loc = useLocale(); return <LocaleRoot locale={loc}><div className="col" style={{ width: 300, gap: 20 }}>
  <Select aria-label="Idioma" value={loc} onChange={setLocale} options={[["pt-BR", "Português (Brasil)"], ["en", "English"], ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"], ["it", "Italiano"]].map(([value, label]) => ({ value, label }))} />
  <TextField type="password" label="Senha" optional /><NumberInput aria-label="Quantidade" defaultValue={3} /><span><Kbd keys={["shift", "enter"]} /></span></div></LocaleRoot>; }
mount(<Demo />);`];
P.StatCard = [560, T`const MESES = ["jul", "ago", "set", "out", "nov", "dez"];
mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: 24 }}>
  <StatCard label="Nota de segurança" value={82} change={6} changeUnit="pontos" period="em 30 dias" chart={<TrendChart compact label="Nota de segurança por mês" labels={MESES} current={[64, 66, 71, 70, 76, 82]} unit="pontos" initialPoint={5} />} footer="Calculada hoje" />
  <StatCard label="Senhas fracas" value={12} change={-33} changeUnit="%" period="em 30 dias" betterWhen="lower" chart={<TrendChart compact label="Senhas fracas por mês" labels={MESES} current={[21, 20, 18, 18, 15, 12]} initialPoint={5} />} footer="De 214 senhas" />
  <StatCard label="Senhas repetidas" value={9} change={2} period="em 30 dias" betterWhen="lower" footer="De 214 senhas" />
  <StatCard label="Itens guardados" value={1284} change={0} period="em 30 dias" />
  <StatCard label="Pessoas no plano" value="4 de 5" footer="Plano Família" />
  <StatCard loading label="Dispositivos" period="em 30 dias" footer="Atualizando" />
</div>);`];
P.TrendChart = [640, T`const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
mount(<div style={{ display: "grid", gap: 36, maxWidth: 640 }}>
  <TrendChart label="Nota de segurança por mês" labels={MESES} current={[58, 61, 60, 66, null, 69, 72, 71, 75, 74, 79, 82]} previous={[49, 50, 54, 53, 55, 58, 57, 60, 59, 62, 61, 63]} currentLabel="2026" previousLabel="2025" unit="pontos" initialPoint={8} />
  <TrendChart compact label="Senhas fracas por mês" labels={MESES} current={[31, 30, 28, 29, 26, 24, 21, 20, 18, 18, 15, 12]} initialPoint={11} />
  <TrendChart label="Senhas vazadas por mês" labels={MESES} current={[]} height={120} />
</div>);`];
const modelo = fs.readFileSync(path.join(raiz, "components/Button/preview.html"), "utf8"), ini = modelo.indexOf("var h = React.createElement");
for (const [nome, [altura, fonte]] of Object.entries(P)) {
  const usa = [...new Set([...fonte.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))].filter((n) => n !== "Demo").concat(nome === "LocaleRoot" ? ["useLocale", "setLocale"] : []);
  const js = esbuild.transformSync(`var h = React.createElement, Fragment = React.Fragment;\nvar { ${usa.join(", ")} } = window.BlipenUI;\nfunction mount(el) { ReactDOM.createRoot(document.getElementById("root")).render(el); }\n${fonte}`, { loader: "jsx", jsxFactory: "h", jsxFragment: "Fragment" }).code;
  fs.writeFileSync(path.join(raiz, "components", nome, "preview.html"), modelo.slice(0, ini).replace(/group="[^"]*" height=\d+/, (m) => m.replace(/height=\d+/, "height=" + altura)).replace("<title>Button", "<title>" + nome) + js + "</script>\n</body>\n</html>\n");
}
console.log(Object.keys(P).length, "prévias gravadas.");
