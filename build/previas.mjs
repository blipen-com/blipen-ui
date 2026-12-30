// Prévias com exemplo próprio da Blipen UI. Uso: node build/previas.mjs (grava components/<peça>/preview.html)
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const esbuild = createRequire(import.meta.url)(process.env.BLIPEN_ESBUILD ?? "esbuild"), raiz = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const T = String.raw, P = {};
P.AlertDialog = [340, T`mount(<div style={{ position: "relative", height: 340 }}><AlertDialog contained defaultOpen danger title="Excluir este projeto?" description="Ele vai para a lixeira e some de vez em 30 dias." confirmLabel="Excluir" cancelLabel="Cancelar" /></div>);`];
P.Dialog = [420, T`mount(<div style={{ position: "relative", height: 420 }}><Dialog contained open size="sm" title="Novo projeto" description="Você decide quem entra depois." footer={<><Button variant="secondary">Cancelar</Button><Button>Criar projeto</Button></>}><TextField label="Nome do projeto" defaultValue="Viagem" /></Dialog></div>);`];
P.ScrollArea = [260, T`mount(<div className="ob-card ob-card--well" style={{ width: 360, padding: 12, borderRadius: 28 }}><ScrollArea type="always" fade maxHeight={180} aria-label="Versões"><div className="col" style={{ padding: "4px 18px 4px 10px", gap: 14 }}>
  {["hoje", "há 3 dias", "há 2 semanas", "há 1 mês", "há 3 meses", "há 6 meses", "há 1 ano"].map((q, i) => <div key={q} className="row" style={{ justifyContent: "space-between" }}><span>{"Versão " + (7 - i)}</span><span className="ob-muted">{q}</span></div>)}
</div></ScrollArea></div>);`];
P.TabItem = [560, T`const ABAS = [["inicio", "all", "Início"], ["pessoas", "people", "Pessoas", 4], ["ajustes", "settings", "Ajustes"]];
const PAGINAS = {
  inicio: [["note", "Lista de compras", "Hoje, 09:12"], ["clock", "Viagem de julho", "Ontem"], ["note", "Reforma da sala", "Segunda"], ["clock", "Aniversário da Lia", "12 de janeiro"]],
  pessoas: [["people", "Marina Costa", "Quer entrar"], ["people", "Rafael Lima", "Quer entrar"], ["people", "Bia Nunes", "Pode editar"]],
  ajustes: [["bell", "Avisos", "Ligados"], ["globe", "Idioma", "Português"], ["moon", "Tema", "O do sistema"]],
};
function Demo() {
  const [aba, setAba] = React.useState("inicio"), [aberta, setAberta] = React.useState(null);
  return <div className="ob-touch" style={{ maxWidth: 340, height: 512, borderRadius: 40, overflow: "hidden", boxShadow: "var(--shadow-raised-lg)" }}><div className="ob-app" data-nivel={aberta ? 1 : 0}>
    {aberta ? <Fragment key={aberta[1]}>
      <header className="ob-appbar" style={{ paddingTop: 18 }}><IconButton icon="back" label="Voltar" onClick={() => setAberta(null)} /><h2 className="ob-appbar__title" style={{ margin: 0 }}>{aberta[1]}</h2></header>
      <div className="ob-app__body"><div className="col" style={{ gap: 14, padding: "14px 4px" }}><div className="ob-card ob-card--well" style={{ padding: 20 }}><Icon name={aberta[0]} size={24} /><p style={{ margin: "12px 0 0", fontSize: 15 }}>{aberta[2]}</p></div></div></div>
    </Fragment> : <Fragment key={aba}>
      <header className="ob-appbar ob-appbar--large" style={{ paddingTop: 18 }}><h2 className="ob-appbar__title" style={{ margin: 0 }}>{ABAS.find((a) => a[0] === aba)[2]}</h2></header>
      <div className="ob-app__body"><div className="col" style={{ gap: 14, padding: "10px 4px" }}>{PAGINAS[aba].map((linha) => <button type="button" key={linha[1]} className="row" onClick={() => setAberta(linha)} style={{ flexWrap: "nowrap", padding: "12px 16px", border: 0, borderRadius: 22, background: "none", color: "inherit", font: "inherit", textAlign: "start", cursor: "pointer", boxShadow: "var(--shadow-raised-sm)" }}><Icon name={linha[0]} size={20} /><div style={{ fontSize: 15, fontWeight: 500 }}>{linha[1]}<div className="ob-muted" style={{ fontSize: 13, fontWeight: 400 }}>{linha[2]}</div></div></button>)}</div></div>
    </Fragment>}
    {!aberta && <nav className="ob-tabbar" aria-label="Abas">{ABAS.map(([id, icone, nome, conta]) => <TabItem key={id} icon={icone} label={nome} badge={conta} current={id === aba} onClick={() => setAba(id)} />)}</nav>}
  </div></div>;
}
mount(<Demo />);`];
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
P.ScrollRuler = [560, T`const NOMES = "Academia,Agenda,Aluguel,Ateliê,Banco,Bazar,Biblioteca,Café,Cinema,Clínica,Correio,Dentista,Diário,Editora,Energia,Escola,Farmácia,Feira,Fotos,Galeria,Gráfica,Horta,Hotel,Idiomas,Internet,Jardim,Jornal,Livraria,Loja,Mapas,Mercado,Museu,Natação,Notas,Oficina,Padaria,Parque,Quitanda,Rádio,Receitas,Revista,Saúde,Seguro,Teatro,Trilhas,Viagens,Vinhos,Xadrez,Zoológico".split(",");
const ITENS = NOMES.flatMap((n) => [n, n + " · casa", n + " · trabalho"]);
function Demo() {
  const lista = React.useRef(null);
  return <div style={{ position: "relative", width: 380, height: 500, borderRadius: 40, overflow: "hidden", boxShadow: "var(--shadow-raised-lg)" }}>
    <div ref={lista} tabIndex={0} role="group" aria-label="Itens" style={{ height: "100%", overflowY: "auto", scrollbarWidth: "none" }}><div className="col" style={{ gap: 10, padding: "18px 40px 18px 18px" }}>
      {ITENS.map((n) => <div key={n} className="row" style={{ minHeight: 60, padding: "0 16px", borderRadius: 22, boxShadow: "var(--shadow-raised-sm)" }}><strong style={{ width: 20 }}>{n[0]}</strong><span>{n}</span></div>)}
    </div></div>
    <ScrollRuler target={lista} label="Rolar a lista" style={{ position: "absolute", inset: "0 0 0 auto" }} tip={(p) => ITENS[Math.round(p * (ITENS.length - 1))][0]} />
  </div>;
}
mount(<Demo />);`];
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
P.Notice = [560, T`mount(<div ${LARGO}>
  <Notice icon="history">Você está vendo a versão de 12 de março. A atual continua guardada.</Notice>
  <Notice tone="success">E-mail alterado. Use o novo da próxima vez que entrar.</Notice>
  <Notice tone="warning" action={<Button variant="secondary">Baixar uma cópia</Button>} note="A cópia leva menos de um minuto.">O arquivo sai do ar em três dias.</Notice>
  <Notice tone="danger" action={<><Button variant="secondary">Tentar de novo</Button><Button variant="secondary">Ver detalhes</Button></>}>Não deu para enviar. Confira a conexão e tente de novo.</Notice>
</div>);`];
P.LoadMore = [560, T`const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
function Demo({ titulo, total, comConta = true, falhas = 0, largura }) {
  const [n, setN] = React.useState(3), faltam = React.useRef(falhas);
  return <section style={{ maxWidth: largura }}>
    <p className="ob-muted" style={{ margin: "0 0 12px", fontSize: 13 }}>{titulo}</p>
    <div className="ob-card ob-card--well" style={{ padding: "4px 20px", marginBottom: 20 }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ padding: "12px 0", borderTop: i ? "1px solid var(--color-border)" : 0 }}>{"Arquivo " + (i + 1)}</div>)}</div>
    <LoadMore count={n} total={comConta ? total : undefined} hasMore={n < total} onMore={async () => {
      await espera(900);
      if (faltam.current-- > 0) throw new Error("sem conexão");
      setN((x) => Math.min(total, x + 3));
    }} />
  </section>;
}
mount(<div ${LARGO}><Demo titulo="Com a conta" total={8} /><Demo titulo="Sem total conhecido" total={8} comConta={false} /><Demo titulo="A primeira busca falha" total={8} falhas={1} /><Demo titulo="Acabou" total={3} /><Demo titulo="Falha em pouco espaço" total={8} falhas={1} largura={272} /></div>);`];
P.HoldButton = [300, T`const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const Demo = ({ titulo, children }) => <section><p className="ob-muted" style={{ margin: "0 0 12px", fontSize: 13 }}>{titulo}</p>{children}</section>;
mount(<div ${LARGO}>
  <Demo titulo="Dá certo"><HoldButton busyLabel="Enviando" doneLabel="Enviado" againLabel="Toque de novo para enviar" onConfirm={() => espera(1200)}>Arrastar para enviar</HoldButton></Demo>
  <Demo titulo="Falha"><HoldButton errorText="Sem conexão. Nada foi enviado." onConfirm={async () => { await espera(600); throw new Error("sem conexão"); }}>Arrastar para enviar</HoldButton></Demo>
  <Demo titulo="Outro ícone"><HoldButton icon="edit" doneLabel="Assinado" onConfirm={() => {}}>Arrastar para assinar</HoldButton></Demo>
  <Demo titulo="Desligado"><HoldButton disabled onConfirm={() => {}}>Arrastar para enviar</HoldButton></Demo>
</div>);`];
P.AmountField = [490, T`function Demo({ comeco, ...resto }) {
  const [v, setV] = React.useState(comeco);
  return <AmountField currency="BRL" balance={428000} steps={[5000, 10000, 50000]} value={v} onChange={setV} {...resto} />;
}
mount(<div ${LARGO}><Demo comeco="26000" /><Demo comeco="" /><Demo comeco="512000" /><Demo comeco="150000" error="Hoje ainda dá para enviar R$ 1.000,00." /></div>);`];
P.PersonPicker = [260, T`const PESSOAS = [["nina", "Nina Prado"], ["caio", "Caio Lemos"], ["bia", "Bia Torres"], ["davi", "Davi Reis"]].map(([id, name]) => ({ id, name }));
const MUITAS = [...PESSOAS, ...["Lia Souza", "Ravi Nunes", "Tais Melo", "Igor Paz", "Sofia Luz"].map((name) => ({ id: name, name }))];
function Demo({ comeco, mais, ...resto }) {
  const [p, setP] = React.useState(PESSOAS), [v, setV] = React.useState(comeco);
  return <PersonPicker people={p} value={v} onChange={setV} onOther={p.length > 4 ? undefined : () => { setP([...p, { id: "lia", name: "Lia Souza" }]); setV("lia"); }} {...resto} />;
}
mount(<div ${LARGO}><Demo comeco="nina" /><PersonPicker label="Todas" people={MUITAS} defaultValue="bia" /><PersonPicker label="Sem escolha" people={PESSOAS} /><PersonPicker label="Desligada" people={PESSOAS} defaultValue="caio" disabled /></div>);`];
P.Receipt = [800, T`const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const linhas = (...l) => l.map(([label, value]) => ({ label, value }));
function Demo() {
  const [s, setS] = React.useState("failed");
  return <Receipt status={s} title="R$ 260,00" detail="para Nina Prado" rows={linhas(["Data", "Hoje, 09:41"], ["Tarifa", "Sem tarifa"], s === "failed" ? ["Motivo", "Sem conexão"] : ["Código", "7K2Q-0941"])} onRetry={async () => { await espera(700); setS("done"); }} />;
}
mount(<div ${LARGO}>
  <Receipt title="R$ 260,00" detail="para Nina Prado" rows={linhas(["Data", "Hoje, 09:41"], ["Tarifa", "Sem tarifa"], ["Código", "7K2Q-0941"])} />
  <Receipt status="pending" title="R$ 260,00" detail="para Nina Prado" rows={linhas(["Resposta", "Até hoje, 10:41"], ["Tarifa", "Sem tarifa"], ["Código", "7K2Q-0941"])} />
  <Demo />
</div>);`];
P.SendFlight = [720, T`const PESSOAS = [["nina", "Nina Prado"], ["caio", "Caio Lemos"], ["bia", "Bia Torres"], ["davi", "Davi Reis"]].map(([id, name]) => ({ id, name }));
const SALDO = 428000, espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), reais = (v) => (v / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function Demo() {
  const [quem, setQuem] = React.useState("nina"), [valor, setValor] = React.useState("26000"), [foi, setFoi] = React.useState(null), [fim, setFim] = React.useState(false);
  const v = Number(valor), folha = { display: "grid", gap: 22, alignContent: "start", maxWidth: 360, margin: "0 auto" };
  if (fim) return <div style={folha}><Receipt title={reais(foi.v)} detail={"para " + foi.nome} rows={[{ label: "Data", value: "Hoje, 09:41" }, { label: "Código", value: "7K2Q-0941" }]} actions={<Button size="sm" variant="secondary" onClick={() => { setValor(""); setFoi(null); setFim(false); }}>Fazer outro envio</Button>} /></div>;
  return <SendFlight active={Boolean(foi)} onEnd={() => setFim(true)} style={folha}>
    <PersonPicker people={PESSOAS} value={quem} onChange={setQuem} />
    <AmountField currency="BRL" balance={SALDO} steps={[5000, 10000, 50000]} value={valor} onChange={setValor} />
    <Keypad letters={false} length={9} value={valor} onChange={setValor} aria-label="Valor" style={{ maxWidth: "none" }} />
    <HoldButton busyLabel="Enviando" doneLabel="Enviado" disabled={!v || v > SALDO} onConfirm={async () => { const envio = { v, nome: PESSOAS.find((p) => p.id === quem).name }; await espera(500); setFoi(envio); }}>Arrastar para enviar</HoldButton>
  </SendFlight>;
}
mount(<Demo />);`];
P.QrCode = [300, T`mount(<QrCode value="https://exemplo.com/convite/AB12-CD34" label="Código do convite" />);`];
/* ---------- As peças para apps ---------- */
const TRACO = `const desenho = (d) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;\n`;
const CASA = 'desenho("M4 11.500 12 5l8 6.500M6 10v9h12v-9M10 19v-5h4v5")', COMIDA = 'desenho("M7 4v5a2.500 2.500 0 0 0 5 0V4M9.500 11.500V20M16.500 20v-7h-2V8c0-2.500 1-4 2-4z")', CARRO = 'desenho("M4 16v-3l2-5h12l2 5v3zM4 13h16M7 16v2M17 16v2")', MALA = 'desenho("M5 8.500h14V19H5zM9 8.500V5.500h6v3")';
P.DockBar = [470, T`${TRACO}function Demo({ aberta, aba }) {
  const [diz, setDiz] = React.useState("Toque no + e escolha");
  return <div className="ob-touch" style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 24, height: 400, padding: 16, borderRadius: 40, boxShadow: "var(--shadow-inset)" }}>
    <p className="ob-muted" role="status" style={{ margin: "auto", fontSize: 14 }}>{diz}</p>
    <DockBar label="Seções" defaultValue={aba} defaultOpen={aberta} onChange={(id) => setDiz("Aba: " + id)}
      items={[{ id: "Início", label: "Início", icon: ${CASA} }, { id: "Extrato", label: "Extrato", icon: "history", badge: "2" }, { id: "Ajustes", label: "Ajustes", icon: "settings" }]}
      actions={[{ id: "gasto", label: "Novo gasto", description: "Valor, conta e categoria", icon: "minus" }, { id: "entrada", label: "Nova entrada", description: "Salário, venda ou outro", icon: "plus" }, { id: "nota", label: "Ler uma nota", description: "Com a câmera", icon: "scan" }].map((x) => ({ ...x, onSelect: () => setDiz("Escolhido: " + x.label) }))} />
  </div>;
}
mount(<div ${LARGO}><Demo aba="Início" /><Demo aba="Extrato" aberta /></div>);`];
P.RowActions = [360, T`${TRACO}const GASTOS = [{ id: 1, title: "Mercado Central", detail: "Hoje, no crédito", icon: ${COMIDA} }, { id: 2, title: "Corrida", detail: "Ontem, no débito", icon: ${CARRO} }, { id: 3, title: "Aluguel", detail: "5 de dezembro, na conta", icon: ${CASA} }];
function Demo({ variant, titulo }) {
  const [itens, setItens] = React.useState(GASTOS), [diz, setDiz] = React.useState(titulo);
  return <div className="col" style={{ gap: 16 }}>
    <p className="ob-muted" role="status" style={{ margin: 0, fontSize: 13 }}>{diz}</p>
    <RowActions label="Gastos" variant={variant} items={itens} onOpen={(x) => setDiz("Aberto: " + x.title)} actions={[
      { id: "edita", label: "Editar", icon: "edit", onSelect: (x) => setDiz("Editar: " + x.title) },
      { id: "apaga", label: "Apagar", icon: "trash", danger: true, doneLabel: (x) => x.title + " apagado", onSelect: (x) => setItens((l) => l.filter((y) => y.id !== x.id)) },
    ]} />
  </div>;
}
mount(<div ${LARGO}><Demo variant="swipe" titulo="Deslize uma linha para a esquerda" /><Demo variant="hold" titulo="Segure uma linha" /></div>);`];
P.DayList = [470, T`mount(<div ${LARGO}><DayList label="Entradas e saídas" days={[
  { id: "hoje", label: "Hoje", items: [{ id: 1, time: "14:20", title: "Entrega recebida", detail: "Portaria" }, { id: 2, time: "09:05", title: "Visita liberada", detail: "Entrada principal", value: "Entrou", tone: "good" }] },
  { id: "ontem", label: "Ontem", items: [{ id: 3, time: "21:40", title: "Visita recusada", detail: "Entrada de serviço", value: "Recusado", tone: "bad" }, { id: 4, time: "18:12", title: "Portão da garagem", detail: "Aberto pelo controle" }] },
]} /><DayList days={[]} emptyText="Nenhum movimento nestes dias." /></div>);`];
P.CallPanel = [500, T`${TRACO}const PREDIO = desenho("M6 20V4.500h12V20M3.500 20h17M10 8.500h.01M14 8.500h.01M10 12.500h.01M14 12.500h.01M10.500 20v-3.500h3V20");
function Demo() {
  const [state, setState] = React.useState("ringing"), [desde, setDesde] = React.useState(), [mudo, setMudo] = React.useState(false), [alto, setAlto] = React.useState(false);
  return <CallPanel state={state} name="Portaria" detail="Entrada principal" icon={PREDIO} startedAt={desde} onAnswer={() => { setDesde(Date.now()); setState("talking"); }} onDecline={() => setState("declined")} onHangUp={() => setState("ended")}
    muted={mudo} onMutedChange={setMudo} speaker={alto} onSpeakerChange={setAlto} footer={<Button variant="secondary" onClick={() => setState("ringing")}>Chamar de novo</Button>} />;
}
mount(<div ${LARGO}><Demo /><CallPanel state="declined" name="Portaria" detail="Entrada de serviço" footer={<Button variant="secondary">Ligar de volta</Button>} /></div>);`];
P.TimedRequest = [480, T`const espera = (falha) => () => new Promise((ok, nao) => setTimeout(falha ? nao : ok, 700));
const acoes = (falha) => [{ id: "sim", label: "Liberar", main: true, doneTitle: "Entrada liberada", doneText: "A portaria já foi avisada.", onSelect: espera(falha) }, { id: "nao", label: "Recusar", danger: true, doneTitle: "Entrada recusada", doneText: "A portaria já foi avisada.", onSelect: espera() }];
mount(<div ${LARGO}>
  <TimedRequest title="Visita na portaria" text="Marina quer subir para o apartamento 302." seconds={120} actions={acoes()} errorText="A resposta não chegou à portaria. Tente de novo." />
  <TimedRequest title="Visita na portaria" text="" seconds={120} left={0} actions={acoes()} expiredTitle="O pedido expirou" expiredText="A portaria vai ligar para você." />
</div>);`];
P.TimeRange = [420, T`mount(<div ${LARGO}>
  <div style={{ paddingTop: 12 }}><TimeRange label="Não perturbe" /></div>
  <TimeRange label="Horário de silêncio" variant="clock" defaultValue={{ start: "22:30", end: "06:30" }} />
</div>);`];
P.ReorderList = [340, T`function Demo() {
  const [itens, setItens] = React.useState([{ id: "app", label: "Aplicativo", detail: "Toca no seu celular" }, { id: "fixo", label: "Telefone fixo", detail: "Final 4410" }, { id: "carla", label: "Carla", detail: "Celular, final 2087" }, { id: "recado", label: "Recado de voz" }]);
  return <ReorderList label="Quem recebe a chamada" items={itens} onChange={(ids) => setItens(ids.map((id) => itens.find((x) => x.id === id)))} />;
}
mount(<div style={{ maxWidth: 380 }}><Demo /></div>);`];
P.PostCard = [1080, T`const imagem = (ceu, chao, forma) => "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" width="960" height="540" preserveAspectRatio="xMidYMid slice"><rect width="480" height="270" fill="' + ceu + '"/><rect y="150" width="480" height="120" fill="' + chao + '"/>' + forma + '</svg>');
const FOTOS = [
  { alt: "A piscina cheia, com o deck em volta", src: imagem("#a9d3e8", "#c79a6b", '<circle cx="396" cy="62" r="30" fill="#f6d680"/><path d="M60 176h360l44 94H16z" fill="#3c9fc4"/><path d="M110 200h90M250 214h120M150 238h150" stroke="#a5dbee" stroke-width="6" stroke-linecap="round"/>') },
  { alt: "Um guarda-sol no gramado", src: imagem("#cfe3d4", "#6f9f5c", '<path d="M150 130a90 90 0 0 1 180 0z" fill="#d9693b"/><path d="M240 128v100" stroke="#6d4b33" stroke-width="8"/><path d="M270 214h120l30-26" fill="none" stroke="#f3efe6" stroke-width="14" stroke-linecap="round"/>') },
  { alt: "A piscina infantil, com uma boia", src: imagem("#dfe7ec", "#b9a58a", '<ellipse cx="240" cy="196" rx="180" ry="50" fill="#4fb0cf"/><circle cx="250" cy="186" r="28" fill="none" stroke="#e2574c" stroke-width="16"/>') },
];
let novo = 10;
function Demo() {
  const [c, setC] = React.useState([
    { id: 1, author: "Bianca Lopes", detail: "Hoje, 11:20", text: "Ficou linda! A infantil também abriu?" },
    { id: 2, author: "Carla Dias", detail: "Hoje, 11:32", text: "Abriu sim, no mesmo horário.", replyTo: 1 },
    { id: 3, author: "Você", detail: "Hoje, 11:40", text: "Vou levar as crianças no sábado.", replyTo: 2, mine: true },
    { id: 4, author: "Rui Prado", detail: "Hoje, 12:05", text: "Precisa de exame médico?" },
  ]);
  return <PostCard author="Administração" date="12 de dezembro, 10:05" pinned title="Piscina reaberta" when={{ title: "Todos os dias", detail: "Das 8h às 20h" }} text="A troca do filtro terminou e a água já foi testada." photos={FOTOS}
    files={[{ id: "a", name: "Regras da piscina.pdf", detail: "2 páginas, 180 KB" }]} likes={38} onLike={() => {}} link="https://exemplo.com/avisos/12" defaultOpen comments={c}
    onComment={(text, replyTo) => setC((l) => [...l, { id: novo++, author: "Você", detail: "Agora", text, replyTo, mine: true }])} onDeleteComment={(id) => setC((l) => l.filter((x) => x.id !== id))} />;
}
mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", alignItems: "start", gap: 36 }}><Demo /><PostCard author="Manutenção" icon="settings" date="10 de dezembro" title="Elevador parado na quinta" when={{ title: "Quinta, 15 de dezembro", detail: "Das 9h às 11h" }} text="Use o elevador de serviço nesse horário." likes={4} defaultLiked onLike={() => {}} comments={[]} onComment={() => {}} /></div>);`];
P.CodeScanner = [420, T`const CODIGO = <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="#8f8a82" /><g transform="rotate(-6 50 50)"><rect x="22" y="22" width="56" height="56" rx="3" fill="#f4f1ea" /><path d="M28 28h14v14H28zM58 28h14v14H58zM28 58h14v14H28z" fill="none" stroke="#24221f" strokeWidth="4" /><path d="M48 28h4v8h-4zM48 42h8v4h-8zM58 48h6v6h-6zM48 54h4v10h-4zM66 58h6v6h-6zM56 62h6v10h-6zM68 68h4v4h-4zM28 48h10v4H28z" fill="#24221f" /></g></svg>;
function Demo() {
  const [leu, setLeu] = React.useState(false);
  return <div className="col" style={{ gap: 16, justifyItems: "center" }}><CodeScanner state={leu ? "found" : "scanning"} hint="Aponte para o código que está na etiqueta" onType={leu ? undefined : () => {}}>{CODIGO}</CodeScanner><Button size="sm" variant="secondary" onClick={() => setLeu(!leu)}>{leu ? "Ler outro" : "Simular a leitura"}</Button></div>;
}
mount(<div ${LARGO}><Demo /><CodeScanner state="blocked" onSettings={() => {}} onType={() => {}} /></div>);`];
P.WalletCard = [580, T`const MARCA = <svg viewBox="0 0 46 28" aria-hidden="true"><circle cx="15" cy="14" r="13" fill="#fff" fillOpacity=".92" /><circle cx="31" cy="14" r="13" fill="#fff" fillOpacity=".5" /></svg>;
const CARTOES = [
  { id: "viagem", name: "Viagem", kind: "Crédito", last4: "4821", holder: "MARINA LOPES", expires: "08/29", color: "blue", brand: MARCA, bill: { amount: 1284.9, limit: 6000, note: "Fecha em 5 dias" } },
  { id: "casa", name: "Casa", kind: "Crédito", last4: "7730", holder: "MARINA LOPES", expires: "03/28", color: "green", brand: MARCA, bill: { amount: 612.4, limit: 2500, note: "Vence no dia 10" } },
  { id: "dia", name: "Dia a dia", kind: "Débito", last4: "0916", holder: "MARINA LOPES", expires: "11/30", color: "graphite", brand: MARCA, bill: { amount: 238.15, note: "Gasto neste mês", label: "Débito em dezembro" } },
];
mount(<div ${LARGO}><WalletCard label="Cartões em fila" currency="BRL" cards={CARTOES} defaultValue="casa" /><WalletCard label="Cartões em pilha" variant="stack" currency="BRL" cards={CARTOES} defaultValue="viagem" /></div>);`];
P.ShareChart = [470, T`${TRACO}const PARTES = [{ id: "casa", label: "Moradia", value: 2100, icon: ${CASA} }, { id: "comida", label: "Alimentação", value: 1260, icon: ${COMIDA} }, { id: "carro", label: "Transporte", value: 630, icon: ${CARRO} }, { id: "viagem", label: "Viagem", value: 410, icon: ${MALA} }];
const reais = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 28 }}>{["ring", "blocks", "bubbles"].map((v, i) => <ShareChart key={v} variant={v} label="Gastos de dezembro" parts={PARTES} format={reais} defaultValue={PARTES[i].id} />)}</div>);`];
P.FlowChart = [600, T`const MESES = [["Ago", "agosto", 5200, 4100], ["Set", "setembro", 5200, 5650], ["Out", "outubro", 6100, 4700], ["Nov", "novembro", 5200, 4300], ["Dez", "dezembro", 7400, 5900]].map(([label, name, entrou, saiu]) => ({ label, name, in: entrou, out: saiu }));
const reais = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }), curto = (n) => (n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " mil";
mount(<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 28 }}>{["pairs", "mirror", "bridge"].map((v) => <FlowChart key={v} variant={v} label="Entradas e saídas" periods={MESES} opening={2300} format={reais} formatShort={curto} />)}</div>);`];
P.ColorPicker = [380, T`${TRACO}mount(<div ${LARGO}><div style={{ maxWidth: 260 }}><ColorPicker label="Cor da categoria" icon={${COMIDA}} /></div><div style={{ maxWidth: 260 }}><ColorPicker label="Cor da conta" icon={${CASA}} defaultValue="#3654D9" /></div></div>);`];
/* ---------- As peças para sites ---------- */
P.WaterSurface = [520, T`mount(<WaterSurface center={(largura) => (largura < 560 ? [0.6, 0.8] : [0.72, 0.55])} strength={0.075} fade={70} style={{ display: "grid", alignContent: "center", gap: 18, minHeight: 470 }}>
  <h2 className="text-heading" style={{ maxWidth: 300, margin: 0, fontSize: 40, lineHeight: 1.05 }}>Tudo sai da mesma superfície.</h2>
  <p className="ob-muted" style={{ maxWidth: 280, margin: 0, fontSize: 15, lineHeight: 1.55 }}>Passe o ponteiro ou toque em qualquer lugar.</p>
  <div><Button>Começar</Button></div>
</WaterSurface>);`];
P.ReliefText = [360, T`mount(<div className="col" style={{ gap: 28 }}><ReliefText>blipen ui</ReliefText><div style={{ width: 260 }}><ReliefText>até logo</ReliefText></div></div>);`];
P.LitText = [420, T`const FRASE = "O botão sobe, porque se aperta. O campo afunda, porque guarda um valor. O menu flutua, porque passa por cima.";
mount(<div role="group" tabIndex={0} aria-label="Role para acender a frase" style={{ height: 372, overflowY: "auto", borderRadius: 28, boxShadow: "var(--shadow-inset-sm)" }}><div style={{ padding: "150px 28px 220px" }}><LitText style={{ fontSize: 32 }}>{FRASE}</LitText></div></div>);`];
const modelo = fs.readFileSync(path.join(raiz, "components/Button/preview.html"), "utf8"), ini = modelo.indexOf("var h = React.createElement");
for (const [nome, [altura, fonte]] of Object.entries(P)) {
  const usa = [...new Set([...fonte.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))].filter((n) => n !== "Demo" && n !== "Fragment").concat(nome === "LocaleRoot" ? ["useLocale", "setLocale"] : []);
  const js = esbuild.transformSync(`var h = React.createElement, Fragment = React.Fragment;\nvar { ${usa.join(", ")} } = window.BlipenUI;\nfunction mount(el) { ReactDOM.createRoot(document.getElementById("root")).render(el); }\n${fonte}`, { loader: "jsx", jsxFactory: "h", jsxFragment: "Fragment" }).code;
  fs.writeFileSync(path.join(raiz, "components", nome, "preview.html"), modelo.slice(0, ini).replace(/group="[^"]*" height=\d+/, (m) => m.replace(/height=\d+/, "height=" + altura)).replace("<title>Button", "<title>" + nome) + js + "</script>\n</body>\n</html>\n");
}
console.log(Object.keys(P).length, "prévias gravadas.");
