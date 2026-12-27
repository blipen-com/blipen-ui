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
P.Calendar = [620, T`const DIAS = [["01", "Relatório"], ["03", "Dentista"], ["07", "Reunião"], ["07", "Academia"], ["09", "Aula"], ["11", "Almoço"], ["14", "Reunião"], ["14", "Mercado"], ["16", "Aula"], ["18", "Festa"], ["18", "Entrega"], ["18", "Jantar"], ["21", "Reunião"], ["22", "Compras"], ["30", "Mala"]].map(([d, title]) => ({ date: "2026-12-" + d, title }));
const AGENDA = [...DIAS, { date: "2026-12-23", time: "09:40", title: "Voo para Lisboa", place: "GRU" }, { date: "2026-12-23", time: "22:15", title: "Hotel", place: "Baixa" }, { date: "2026-12-25", time: "18:00", title: "Ceia de Natal", place: "Casa" }, { date: "2026-12-26", time: "13:00", title: "Almoço", place: "Avó" }, { date: "2026-12-31", time: "23:30", title: "Ano-novo", place: "Terraço" }];
mount(<div className="row" style={{ alignItems: "flex-start", gap: 40 }}>
  <Calendar defaultValue="2026-12-25" today="2026-12-22" events={AGENDA} onAdd={() => {}} style={{ width: 360 }} />
  <Calendar defaultValue="2026-12-23" defaultView="month" today="2026-12-22" events={AGENDA} onAdd={() => {}} style={{ width: 360 }} />
</div>);`];
P.ScrollSelect = [740, T`function Demo() {
  const [qual, setQual] = React.useState("raio"), [v, setV] = React.useState({ raio: 30, sombra: 60, tamanho: 40 });
  const nome = { raio: "Raio", sombra: "Sombra", tamanho: "Tamanho" }, lado = 64 + v.tamanho * 0.5, s = v.sombra / 100;
  const sombra = [["light", -6], ["shade", 7]].map(([cor, d]) => d * s + "px " + d * s + "px " + 15 * s + "px var(--color-relief-" + cor + ")").join(", ");
  return <div className="col" style={{ boxSizing: "border-box", width: 340, padding: 24, gap: 22, justifyItems: "center", borderRadius: "var(--radius-2xl)", boxShadow: "var(--shadow-raised-lg)" }}>
    <div className="row" style={{ justifyContent: "space-between", width: "100%" }}><span className="text-subheading">Forma do cartão</span><IconButton icon="refresh" label="Voltar ao começo" onClick={() => { setV({ raio: 0, sombra: 0, tamanho: 0 }); setQual("raio"); }} /></div>
    <div className="ob-card ob-card--well" style={{ boxSizing: "border-box", width: "100%", height: 150, display: "grid", placeItems: "center" }}><div style={{ width: lado * 1.4, height: lado, borderRadius: v.raio * 0.5, background: "var(--color-page)", boxShadow: sombra }} /></div>
    <ScrollSelect label={nome[qual]} value={v[qual]} onChange={(n) => setV({ ...v, [qual]: n })} />
    <SegmentedControl variant="buttons" fullWidth aria-label="O que ajustar" value={qual} onChange={setQual} options={Object.keys(nome).map((value) => ({ value, label: nome[value] }))} />
  </div>;
}
mount(<div className="row" style={{ gap: 48, alignItems: "flex-start", padding: 12 }}><Demo /><div className="col" style={{ gap: 28 }}>
  <ScrollSelect size="sm" label="Volume" defaultValue={0.5} max={1} step={0.05} format={(n) => Math.round(n * 100) + "%"} />
  <ScrollSelect size="sm" label="Qualidade" defaultValue={1} max={2} format={(n) => ["Baixa", "Média", "Alta"][n]} />
  <ScrollSelect size="sm" label="Minutos" defaultValue={10} min={1} max={60} disabled />
</div></div>);`];
P.Dropzone = [540, T`mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 340px))", gap: 40 }}>
  <Dropzone accept=".png,.jpg,.pdf" maxSize={20e6} />
  <Dropzone accept="image/*" multiple={false} label="Solte a foto da capa" />
  <Dropzone accept=".png,.jpg,.pdf" maxSize={20e6} error="contrato.docx não entra aqui. Envie PNG, JPG ou PDF." />
  <Dropzone accept=".pdf" disabled />
</div>);`];
const CAPA = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cpath fill='%234fb0fe' d='M0 0h44v44H0z'/%3E%3Ccircle cx='31' cy='13' r='5' fill='%23e6c24d'/%3E%3Cpath fill='%237dcf9f' d='m0 36 14-15 10 10 7-6 13 12v7H0z'/%3E%3C/svg%3E";
P.FileItem = [600, `const CAPA = ${JSON.stringify(CAPA)};\n` + T`mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 400px))", gap: 14, columnGap: 40 }}>
  <FileItem name="painel-de-ideias.png" src={CAPA} size={3100000} loaded={1200000} secondsLeft={4} onRemove={() => {}} />
  <FileItem name="contrato.pdf" size={1400000} onRemove={() => {}} />
  <FileItem name="apresentacao.key" size={48000000} status="waiting" onRemove={() => {}} />
  <FileItem name="planilha-de-custos-do-ano-inteiro-revisada.xlsx" size={820000} error="A conexão caiu" onRetry={() => {}} onRemove={() => {}} />
  <FileItem name="LEIA-ME" size={2400} />
  <FileItem name="foto-da-equipe.jpg" size={5200000} />
  <FileItem name="abertura.mp4" size={96000000} />
  <FileItem name="entrevista.mp3" size={12400000} />
  <FileItem name="ata-da-reuniao.docx" size={64000} />
  <FileItem name="marca.zip" size={31000000} />
  <FileItem name="tema.json" size={8200} />
  <FileItem name="servidor.pem" size={1700} />
</div>);`];
P.FileUpload = [580, `const CAPA = ${JSON.stringify(CAPA)};\n` + T`const PRONTOS = [{ id: "a", name: "painel-de-ideias.png", src: CAPA, size: 3100000 }, { id: "b", name: "contrato.pdf", size: 1400000 }];
function Demo() {
  const [files, setFiles] = React.useState([{ ...PRONTOS[0], loaded: 2500000, secondsLeft: 1 }, { ...PRONTOS[1], loaded: 300000, secondsLeft: 3 }]), [done, setDone] = React.useState(false), serie = React.useRef(0);
  const muda = (id, novo) => setFiles((l) => l.map((f) => (f.id === id ? { ...f, ...novo } : f)));
  // o envio é de mentira: anda sozinho até o fim
  const envia = (id, size) => { let foi = 0; const passo = setInterval(() => { foi = Math.min(size, foi + size / 24); muda(id, { loaded: foi }); if (foi >= size) clearInterval(passo); }, 120); };
  const onAdd = (novos) => { const l = novos.map((f) => ({ id: "n" + ++serie.current, file: f, name: f.name, size: f.size, loaded: 0 })); setDone(false); setFiles((x) => [...x, ...l]); l.forEach((f) => envia(f.id, f.size)); };
  return <FileUpload files={files} accept="image/*,.pdf,.docx,.xlsx,.mp4,.mp3,.zip" maxSize={20e6} onAdd={onAdd} onRemove={(id) => { setDone(false); setFiles((l) => l.filter((f) => f.id !== id)); }} done={done} onDone={() => setDone(true)} />;
}
mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 360px))", gap: 48, alignItems: "start" }}>
  <Demo />
  <FileUpload files={PRONTOS} accept="image/*,.pdf,.docx,.xlsx,.mp4,.mp3,.zip" maxSize={20e6} onRemove={() => {}} onDone={() => {}} done />
</div>);`];
const PERMISSOES = T`[{ id: "avisos", icon: "bell", count: 3, title: "Fique por dentro", text: "Permita as notificações para não perder nada importante.", label: "Notificações" }, { id: "lugar", icon: "pin", title: "Veja o que há por perto", text: "Permita a localização para achar lugares perto de você.", label: "Localização" }, { id: "camera", icon: "camera", title: "Registre o momento", text: "Permita a câmera para ler códigos e enviar fotos.", label: "Câmera" }]`;
P.PermissionDial = [350, T`function Demo() { const [e, setE] = React.useState({ bell: "sim", pin: "nao" }); return <div className="row" style={{ gap: 28, alignItems: "flex-start" }}>
  {[["bell", "Notificações"], ["pin", "Localização"], ["camera", "Câmera"]].map(([icon, nome]) => <div key={icon} className="col" style={{ justifyItems: "center", gap: 18 }}><PermissionDial icon={icon} on={e[icon] === "sim"} denied={e[icon] === "nao"} count={icon === "bell" ? 3 : undefined} />
    <div className="row" role="group" aria-label={nome} style={{ gap: 8 }}>{[["sim", "Permitir"], ["nao", "Negar"]].map(([v, texto]) => <Button key={v} variant="secondary" size="sm" aria-pressed={e[icon] === v} onClick={() => setE({ ...e, [icon]: e[icon] === v ? "" : v })}>{texto}</Button>)}</div></div>)}
  <PermissionDial done /></div>; }
mount(<Demo />);`];
P.PermissionRow = [350, T`function Demo() { const [sim, setSim] = React.useState(true); return <div className="col" style={{ width: 340, gap: 14 }}>
  <PermissionRow icon="bell" label="Notificações" allowed={sim} onChange={setSim} /><PermissionRow icon="pin" label="Localização" /><PermissionRow icon="camera" label="Câmera" busy /></div>; }
mount(<Demo />);`];
P.StepDots = [120, T`function Demo() { const [n, setN] = React.useState(1); return <div className="row" style={{ gap: 28 }}><StepDots step={n} total={3} /><Button variant="secondary" size="sm" onClick={() => setN((n % 3) + 1)}>Próxima</Button><StepDots step={4} total={5} /></div>; }
mount(<Demo />);`];
P.PermissionFlow = [680, T`const ETAPAS = ${PERMISSOES};
mount(<div className="row" style={{ alignItems: "flex-start", gap: 40 }}>
  <PermissionFlow steps={ETAPAS} onRequest={(id) => new Promise((ok) => setTimeout(() => ok(id !== "lugar"), 900))} onSkip={() => {}} onDone={() => {}} style={{ width: 360 }} />
  <PermissionFlow steps={ETAPAS} defaultGranted={["avisos", "camera"]} defaultStep={4} doneText="Você já pode começar." onDone={() => {}} style={{ width: 360 }} />
</div>);`];
P.Keypad = [600, T`function Demo() {
  const [codigo, setCodigo] = React.useState(""), [estado, setEstado] = React.useState("idle");
  const confere = (c) => { setEstado("verifying"); setTimeout(() => setEstado(c === "739204" ? "success" : "error"), 1100); };
  return <div className="col" style={{ boxSizing: "border-box", width: 356, padding: 28, gap: 22, justifyItems: "center", borderRadius: "var(--radius-2xl)", boxShadow: "var(--shadow-raised-lg)" }}>
    <div className="col" style={{ gap: 4, textAlign: "center" }}><span className="text-heading-sm">Digite o código</span><span className="text-caption ob-muted">Aqui, o certo é 739204.</span></div>
    <div style={{ width: "100%", height: 82 }}><OtpInput align="center" value={codigo} status={estado} errorMessage="Código incorreto" onChange={(c) => { setCodigo(c); if (c) setEstado("idle"); }} onComplete={confere} /></div>
    <Keypad length={6} value={codigo} disabled={estado === "verifying" || estado === "success"} onChange={(c) => { setCodigo(c); setEstado("idle"); }} onComplete={confere} action={{ icon: "fingerprint", label: "Usar a digital", onClick: () => { setCodigo("739204"); setEstado("success"); } }} />
  </div>;
}
mount(<div className="row" style={{ gap: 48, alignItems: "flex-start", padding: 12 }}><Demo /><div className="col" style={{ gap: 36, width: 300 }}>
  <Keypad letters={false} length={4} aria-label="PIN" />
  <Keypad letters={false} disabled aria-label="PIN, esperando" />
</div></div>);`];
P.ArcSlider = [660, T`const O_QUE = { luz: { label: "Brilho", icon: "sun", detail: "Luz quente", unit: "%", step: 5 }, clima: { label: "Temperatura", detail: "Dentro, 27°", min: 16, max: 30, format: (n) => n + "°" } };
function Demo() {
  const [qual, setQual] = React.useState("luz"), [v, setV] = React.useState({ luz: 40, clima: 22 }), [liga, setLiga] = React.useState({ luz: true, clima: true });
  return <div className="col" style={{ boxSizing: "border-box", width: 356, padding: 28, gap: 26, justifyItems: "center", borderRadius: "var(--radius-2xl)", boxShadow: "var(--shadow-raised-lg)" }}>
    <SegmentedControl fullWidth aria-label="O que ajustar" value={qual} onChange={setQual} options={[{ value: "luz", label: "Luz" }, { value: "clima", label: "Clima" }]} />
    <ArcSlider key="arco" {...O_QUE[qual]} value={v[qual]} onChange={(n) => setV({ ...v, [qual]: n })} off={!liga[qual]} />
    <div style={{ width: "100%" }}><Switch placement="end" label="Sala" description={qual === "luz" ? "Luz do teto" : "Ar-condicionado"} checked={liga[qual]} onChange={(e) => setLiga({ ...liga, [qual]: e.target.checked })} /></div>
  </div>;
}
mount(<div className="row" style={{ gap: 48, alignItems: "flex-start", padding: 12 }}><Demo /><div className="col" style={{ gap: 28 }}>
  <ArcSlider size="sm" label="Volume" icon="volume" defaultValue={75} unit="%" />
  <ArcSlider size="sm" label="Ventilador" defaultValue={2} max={3} off />
</div><div className="col" style={{ gap: 28 }}>
  <ArcSlider size="sm" label="Pausa" defaultValue={15} max={60} step={5} unit="min" detail="Por dia" />
  <ArcSlider size="sm" label="Volume máximo" defaultValue={60} unit="%" disabled />
</div></div>);`];
P.PricingTable = [1190, T`const PLANOS = [
  { id: "inicio", name: "Início", description: "Para projetos pessoais", icon: "person", price: { month: 12, year: 10 }, text: "Para começar pequeno e crescer no seu ritmo.", features: ["1 projeto ativo", "Relatórios básicos", "Ajuda da comunidade", "Modelos prontos"] },
  { id: "pro", name: "Pro", description: "Para quem vive disso", icon: "bolt", badge: "Popular", featured: true, price: { month: 24, year: 19 }, seats: { max: 10 }, features: ["Projetos sem limite", "Relatórios avançados", "Atendimento prioritário", "Domínio próprio"] },
  { id: "equipe", name: "Equipe", description: "Para times que crescem", icon: "people", price: { month: 49, year: 39 }, seats: { min: 3, max: 50 }, features: ["Tudo do Pro", "Espaços compartilhados", "Papéis e permissões", "Gerente dedicado"] },
];
mount(<div className="col" style={{ gap: 48 }}>
  <PricingTable plans={PLANOS} currency="BRL" onChoose={() => {}} />
  <PricingTable plans={PLANOS} currency="BRL" defaultPeriod="year" layout="carousel" aria-label="Planos, no celular" onChoose={() => {}} style={{ width: 390, justifySelf: "center" }} />
</div>);`];
P.StatCard = [560, T`const MESES = ["jul", "ago", "set", "out", "nov", "dez"];
mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: 24 }}>
  <StatCard label="Nota" value={82} change={6} changeUnit="pontos" period="em 30 dias" chart={<TrendChart compact label="Nota por mês" labels={MESES} current={[64, 66, 71, 70, 76, 82]} unit="pontos" initialPoint={5} />} footer="Calculada hoje" />
  <StatCard label="Senhas fracas" value={12} change={-33} changeUnit="%" period="em 30 dias" betterWhen="lower" chart={<TrendChart compact label="Senhas fracas por mês" labels={MESES} current={[21, 20, 18, 18, 15, 12]} initialPoint={5} />} footer="De 214 senhas" />
  <StatCard label="Senhas repetidas" value={9} change={2} period="em 30 dias" betterWhen="lower" footer="De 214 senhas" />
  <StatCard label="Itens guardados" value={1284} change={0} period="em 30 dias" />
  <StatCard label="Pessoas no plano" value="4 de 5" footer="Plano Família" />
  <StatCard loading label="Dispositivos" period="em 30 dias" footer="Atualizando" />
</div>);`];
P.TrendChart = [640, T`const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
mount(<div style={{ display: "grid", gap: 36, maxWidth: 640 }}>
  <TrendChart label="Nota por mês" labels={MESES} current={[58, 61, 60, 66, null, 69, 72, 71, 75, 74, 79, 82]} previous={[49, 50, 54, 53, 55, 58, 57, 60, 59, 62, 61, 63]} currentLabel="2026" previousLabel="2025" unit="pontos" initialPoint={8} />
  <TrendChart compact label="Senhas fracas por mês" labels={MESES} current={[31, 30, 28, 29, 26, 24, 21, 20, 18, 18, 15, 12]} initialPoint={11} />
  <TrendChart label="Senhas vazadas por mês" labels={MESES} current={[]} height={120} />
</div>);`];
const LARGO = 'style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 36 }}';
P.GoalGauge = [300, T`const mil = (n) => "R$ " + n + " mil";
mount(<div ${LARGO}>
  <GoalGauge label="Vendas de dezembro" value={84} goal={120} format={mil} />
  <GoalGauge label="Vendas de novembro" value={138} goal={120} format={mil} />
</div>);`];
P.RankBars = [250, T`const mil = (n) => "R$ " + n + " mil", VALORES = { mes: [22, 27, 16, 19], tri: [112, 98, 66, 84] };
function Demo() {
  const [quando, setQuando] = React.useState("mes");
  return <div style={{ display: "grid", gap: 20, justifyItems: "start", maxWidth: 420 }}>
    <SegmentedControl aria-label="Período" value={quando} onChange={setQuando} options={[{ value: "mes", label: "Mês" }, { value: "tri", label: "Trimestre" }]} />
    <RankBars label="Vendas por unidade" format={mil} items={["Norte", "Centro", "Sul", "Oeste"].map((label, i) => ({ id: label, label, value: VALORES[quando][i] }))} style={{ width: "100%" }} />
  </div>;
}
mount(<Demo />);`];
P.StageFunnel = [290, T`const etapas = (...n) => ["Contato", "Interesse", "Proposta", "Fechado"].map((label, i) => ({ label, value: n[i] }));
mount(<div ${LARGO}>
  <StageFunnel label="Vendas de dezembro" stages={etapas(142, 88, 41, 23)} unit={(n) => (n === 1 ? "pessoa" : "pessoas")} />
  <StageFunnel label="Vendas de novembro" stages={etapas(118, 90, 62, 19)} unit={(n) => (n === 1 ? "pessoa" : "pessoas")} />
</div>);`];
P.AskBar = [470, T`const PREENCHER = "Preencher os dias que faltam", COMPARAR = "Comparar com novembro";
const entende = (pedido) => new Promise((r) => setTimeout(() => r(pedido === PREENCHER
  ? { changes: [{ label: "Terça, 22", from: "sem dado", to: "R$ 4 mil" }, { label: "Quinta, 24", from: "sem dado", to: "R$ 6 mil" }], done: "Os dois dias entraram no gráfico." }
  : pedido === COMPARAR ? "Dezembro está R$ 12 mil acima de novembro." : "Este exemplo só responde aos dois pedidos abaixo."), 900));
mount(<div style={{ maxWidth: 460 }}><AskBar onAsk={entende} onApply={() => {}} onUndo={() => {}} suggestions={[PREENCHER, COMPARAR]} /></div>);`];
P.PeriodPicker = [320, T`mount(<PeriodPicker label="Resultados" defaultValue="2026-10" max="2026-12" min="2024-03" defaultOpen />);`];
P.VoiceDial = [400, T`const FRASE = "Planeje minha manhã em volta do treino", RESPOSTA = "Treino às 7h, café às 8h30 e reunião às 9h30.";
const SEGUE = { idle: "listening", listening: "thinking", thinking: "idle", speaking: "idle" };
// volume de exemplo: no produto, vem do microfone ou da voz que responde
const som = () => { const t = performance.now() / 1000; return 0.12 + 0.88 * Math.abs(Math.sin(t * 2.3) * Math.sin(t * 5.1)); };
function Demo({ comeca, texto }) {
  const [state, setState] = React.useState(comeca), [text, setText] = React.useState(texto);
  React.useEffect(() => {
    if (state !== "thinking") return;
    const id = setTimeout(() => { setText(RESPOSTA); setState("speaking"); }, 1600);
    return () => clearTimeout(id);
  }, [state]);
  return <VoiceDial state={state} level={som} text={text} onClick={() => { if (state === "idle") setText(FRASE); setState(SEGUE[state]); }} />;
}
mount(<div ${LARGO}><Demo comeca="idle" /><Demo comeca="listening" texto={FRASE} /></div>);`];
P.VoiceBar = [220, T`const FRASE = "Planeje minha manhã em volta do treino", RESPOSTA = "Treino às 7h, café às 8h30 e reunião às 9h30.";
const SEGUE = { idle: "listening", listening: "thinking", thinking: "idle", speaking: "idle" };
// volume de exemplo: no produto, vem do microfone ou da voz que responde
const som = () => { const t = performance.now() / 1000; return 0.12 + 0.88 * Math.abs(Math.sin(t * 2.3) * Math.sin(t * 5.1)); };
function Demo({ comeca, texto }) {
  const [state, setState] = React.useState(comeca), [text, setText] = React.useState(texto);
  React.useEffect(() => {
    if (state !== "thinking") return;
    const id = setTimeout(() => { setText(RESPOSTA); setState("speaking"); }, 1600);
    return () => clearTimeout(id);
  }, [state]);
  return <VoiceBar state={state} level={som} text={text} onClick={() => { if (state === "idle") setText(FRASE); setState(SEGUE[state]); }} />;
}
mount(<div ${LARGO}><Demo comeca="idle" /><Demo comeca="listening" texto={FRASE} /></div>);`];
P.Conversation = [480, T`const PEDIDO = "Mude o treino para 6h30";
const INICIO = [{ id: 1, from: "me", text: "Planeje minha manhã em volta do treino" }, { id: 2, from: "them", text: "Treino às 7h, café às 8h30 e reunião às 9h30. Quer mudar algo?" }];
function Demo() {
  const [messages, setMessages] = React.useState(INICIO), [waiting, setWaiting] = React.useState(false), [value, setValue] = React.useState(""), [dictating, setDictating] = React.useState(false);
  const entra = (from, text) => setMessages((l) => [...l, { id: l.length + 1, from, text }]);
  const envia = (texto) => {
    entra("me", texto); setWaiting(true);
    setTimeout(() => { setWaiting(false); entra("them", texto === PEDIDO ? "Pronto. O treino agora é às 6h30, e sobra uma hora até o café." : "Este exemplo só responde ao pedido abaixo."); }, 1200);
  };
  React.useEffect(() => {
    if (!dictating) return;
    const id = setTimeout(() => { setValue(PEDIDO); setDictating(false); }, 1200);
    return () => clearTimeout(id);
  }, [dictating]);
  return <Conversation messages={messages} waiting={waiting} onSend={envia} value={value} onChange={setValue} dictating={dictating} onDictate={() => setDictating(!dictating)} suggestions={messages.length > 2 ? [] : [PEDIDO]} placeholder="Peça uma mudança" />;
}
mount(<div style={{ maxWidth: 420 }}><Demo /></div>);`];
P.DayStrip = [390, T`const desenho = (d) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const TREINO = desenho("M7 7v10M17 7v10M7 12h10M4 9.500v5M20 9.500v5"), CAFE = desenho("M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M9 3v2.500M12.500 3v2.500");
const dia = (time, was) => [{ id: "treino", time, was, label: "Treino", icon: TREINO }, { id: "cafe", time: "08:30", label: "Café", icon: CAFE }, { id: "reuniao", time: "09:30", label: "Reunião", icon: "people" }];
function Demo() {
  const [cedo, setCedo] = React.useState(false);
  return <div style={{ display: "grid", gap: 24, justifyItems: "center" }}>
    <DayStrip label="Manhã" now="06:10" items={cedo ? dia("06:30", "07:00") : dia("07:00")} style={{ width: "100%" }} />
    <Button size="sm" variant="secondary" onClick={() => setCedo(!cedo)}>{cedo ? "Voltar às 7h" : "Mudar o treino para 6h30"}</Button>
  </div>;
}
mount(<div ${LARGO}><Demo /><DayStrip label="Manhã, às 9h05" now="09:05" items={dia("07:00")} /><DayStrip loading /></div>);`];
P.ActionButton = [230, T`const espera = (ms, falha) => () => new Promise((ok, nao) => setTimeout(falha ? nao : ok, ms));
const NO = { busyLabel: "Adicionando", doneLabel: "No seu calendário" };
mount(<div ${LARGO}>
  <ActionButton {...NO} onAction={espera(1200)} onUndo={espera(500)}>Adicionar ao calendário</ActionButton>
  <ActionButton {...NO} defaultDone onAction={espera(1200)} onUndo={espera(500)}>Adicionar ao calendário</ActionButton>
  <ActionButton {...NO} onAction={espera(900, true)} errorText="Sem conexão. Nada foi adicionado.">Adicionar sem conexão</ActionButton>
</div>);`];
P.FeatureGrid = [330, T`mount(<div style={{ maxWidth: 420 }}><FeatureGrid label="O que está incluído" items={[
  { label: "Aplicativo", icon: "device", main: true }, { label: "Site", icon: "globe", main: true }, { label: "Automação", icon: "bolt", main: true },
  { label: "Arquivos", icon: "archive" }, { label: "Dados", icon: "vault" }, { label: "Segurança", icon: "shield" }, { label: "Contas", icon: "people" }, { label: "Publicação", icon: "open" }, { label: "Avisos", icon: "bell" },
]} /></div>);`];
const modelo = fs.readFileSync(path.join(raiz, "components/Button/preview.html"), "utf8"), ini = modelo.indexOf("var h = React.createElement");
for (const [nome, [altura, fonte]] of Object.entries(P)) {
  const usa = [...new Set([...fonte.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))].filter((n) => n !== "Demo").concat(nome === "LocaleRoot" ? ["useLocale", "setLocale"] : []);
  const js = esbuild.transformSync(`var h = React.createElement, Fragment = React.Fragment;\nvar { ${usa.join(", ")} } = window.BlipenUI;\nfunction mount(el) { ReactDOM.createRoot(document.getElementById("root")).render(el); }\n${fonte}`, { loader: "jsx", jsxFactory: "h", jsxFragment: "Fragment" }).code;
  fs.writeFileSync(path.join(raiz, "components", nome, "preview.html"), modelo.slice(0, ini).replace(/group="[^"]*" height=\d+/, (m) => m.replace(/height=\d+/, "height=" + altura)).replace("<title>Button", "<title>" + nome) + js + "</script>\n</body>\n</html>\n");
}
console.log(Object.keys(P).length, "prévias gravadas.");
