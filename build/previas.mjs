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
const modelo = fs.readFileSync(path.join(raiz, "components/Button/preview.html"), "utf8"), ini = modelo.indexOf("var h = React.createElement");
for (const [nome, [altura, fonte]] of Object.entries(P)) {
  const usa = [...new Set([...fonte.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))].filter((n) => n !== "Demo").concat(nome === "LocaleRoot" ? ["useLocale", "setLocale"] : []);
  const js = esbuild.transformSync(`var h = React.createElement, Fragment = React.Fragment;\nvar { ${usa.join(", ")} } = window.BlipenUI;\nfunction mount(el) { ReactDOM.createRoot(document.getElementById("root")).render(el); }\n${fonte}`, { loader: "jsx", jsxFactory: "h", jsxFragment: "Fragment" }).code;
  fs.writeFileSync(path.join(raiz, "components", nome, "preview.html"), modelo.slice(0, ini).replace(/group="[^"]*" height=\d+/, (m) => m.replace(/height=\d+/, "height=" + altura)).replace("<title>Button", "<title>" + nome) + js + "</script>\n</body>\n</html>\n");
}
console.log(Object.keys(P).length, "prévias gravadas.");
