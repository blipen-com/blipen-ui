// Confere os tipos das 97 peças com TypeScript estrito (npm test). Não roda: só precisa compilar.
// Cada @ts-expect-error é um uso errado que os tipos têm de recusar.
import { createRef, type ReactNode } from "react";
import * as UI from "../dist/blipen-ui.mjs";
import { Button, type ButtonProps } from "../dist/pecas/Button.mjs";
import { SegmentedControl } from "../dist/pecas/SegmentedControl.mjs";
import { Anel, quieto, reta, traco, useEntraEmFoco, useTraco } from "../dist/apoio.mjs";
import { getLocales, isRtl, matchLocale, requestLocale, requestTheme } from "../dist/servidor.mjs";

const nada = () => {}, botao = createRef<HTMLButtonElement>(), campo = createRef<HTMLInputElement>(), salvar: ButtonProps = { variant: "primary", icon: "check", children: "Salvar" };
export const PECAS: Record<string, ReactNode> = {
  ActionButton: <><UI.ActionButton onAction={nada}>Adicionar</UI.ActionButton><UI.ActionButton ref={botao} icon="star" onAction={async () => 1} onUndo={async () => {}} busyLabel="Adicionando" doneLabel="Feito" errorText={(e) => String(e)} defaultDone disabled id="a">Adicionar</UI.ActionButton></>,
  AlertDialog: <UI.AlertDialog title="Excluir?" danger confirmLabel="Excluir" onConfirm={async () => {}} trigger={<button>Excluir</button>} />,
  ArcSlider: <UI.ArcSlider ref={campo} label="Brilho" icon="sun" detail="Luz quente" value={40} step={5} unit="%" onChange={(n) => n.toFixed()} off offText="Apagada" size="sm" name="brilho" />,
  AskBar: <><UI.AskBar onAsk={(p) => p.trim()} /><UI.AskBar ref={campo} name="pedido" suggestions={["Comparar"]} onAsk={async (p, { signal }) => (signal.aborted ? p : { changes: [{ label: "Terça", to: "4" }], dias: [22] })} onApply={(r) => { r.dias.at(0)?.toFixed(); }} onUndo={async () => {}} /></>,
  Avatar: <UI.Avatar name="Marina" size={32} status="online" />,
  AvatarGroup: <UI.AvatarGroup max={3} size={24}><UI.Avatar name="Rui" /></UI.AvatarGroup>,
  Badge: <UI.Badge tone="success" icon="check" dot>Pronto</UI.Badge>,
  BlipenMark: <UI.BlipenMark size={20} className="marca" />,
  Breadcrumb: <UI.Breadcrumb items={[{ label: "Início", href: "/" }]} separator="chevron" />,
  Button: <><Button ref={botao} {...salvar} /><UI.Button loading iconRight={<i />} onClick={(e) => e.currentTarget.blur()}>Ir</UI.Button></>,
  Calendar: <UI.Calendar defaultValue="2026-12-25" view="month" weekStart={1} events={[{ date: "2026-12-25", time: "18:00", title: "Ceia" }]} onChange={(d) => d.slice(0, 4)} onAdd={(d: string) => d} />,
  CallPanel: <><UI.CallPanel state="ringing" name="Portaria" onAnswer={nada} onDecline={async () => {}} /><UI.CallPanel state="talking" name="Portaria" detail="Entrada" icon="phone" startedAt={new Date()} muted onMutedChange={(m: boolean) => m} footer={<p />} titleAs="h1" /></>,
  Card: <UI.Card as="section" interactive />,
  CardContent: <UI.CardContent>Texto</UI.CardContent>,
  CardFooter: <UI.CardFooter>Texto</UI.CardFooter>,
  CardHeader: <UI.CardHeader title="Título" titleAs="h2" action={<b />} />,
  Checkbox: <UI.Checkbox label="Lembrar" indeterminate variant="card" onChange={(e) => e.target.checked} />,
  CodeBlock: <UI.CodeBlock code="a" highlightLines={[1]} />,
  CodeScanner: <><UI.CodeScanner stream={null} onType={nada} /><UI.CodeScanner state="blocked" onSettings={nada}><img alt="" /></UI.CodeScanner></>,
  ColorPicker: <UI.ColorPicker value="#4BC87A" onChange={(c) => c.toUpperCase()} icon="heart" label="Cor" />,
  Conversation: <><UI.Conversation messages={[]} onSend={(m) => m.length} /><UI.Conversation ref={campo} messages={[{ id: 1, from: "me", text: "Oi" }, { id: "b", from: "them", text: <b>Oi</b> }]} onSend={async () => {}} waiting theirName="Rui" onDictate={nada} dictating value="" onChange={(v) => v.length} suggestions={["Oi"]} /></>,
  DayList: <UI.DayList days={[{ label: "Hoje", items: [{ time: "09:05", title: "Entrega", value: "Entrou", tone: "good" }] }]} titleAs="h2" format={(h) => h.trim()} />,
  DayStrip: <><UI.DayStrip loading /><UI.DayStrip label="Manhã" now={new Date()} items={[{ time: "07:00", label: "Treino", icon: "bolt", was: "06:30" }, { id: 2, time: "08:00", label: "Café", icon: <svg /> }]} format={(h) => h.slice(0, 5)} doneText="Fim" /></>,
  Dial: <><UI.Dial state="reading" label="Entrar" onClick={nada} /><UI.Dial value={80} caption="de 100" /></>,
  Dialog: <UI.Dialog open onOpenChange={(aberto: boolean) => void aberto} title="Novo" footer={<b />} />,
  DockBar: <UI.DockBar items={[{ id: "a", label: "Início", icon: <svg />, badge: 2 }]} value="a" onChange={(id) => id.trim()} actions={[{ id: "n", label: "Novo", icon: "plus", onSelect: nada }]} onOpenChange={(v: boolean) => v} />,
  DropdownMenu: <UI.DropdownMenu trigger={({ triggerProps }) => <Button {...triggerProps}>Mais</Button>} items={[{ label: "Copiar", onSelect: nada }]} />,
  Dropzone: <UI.Dropzone accept=".pdf,image/*" maxSize={20e6} onFiles={(f) => f.map((x) => x.name)} onReject={(r) => r.some((x) => x.reason === "size")} />,
  EmptyState: <UI.EmptyState title="Vazio" icon="search" />,
  FeatureGrid: <UI.FeatureGrid label="Incluído" items={[{ label: "Site", icon: "globe", main: true }, { id: 2, label: "Dados" }]} />,
  FileItem: <UI.FileItem name="a.pdf" file={new File([], "a.pdf")} size={10} loaded={4} onOpen={() => {}} onRemove={() => {}} />,
  FileUpload: <UI.FileUpload files={[{ id: "1", name: "a.pdf", size: 10, status: "waiting" }]} onAdd={(f) => f.length} onOpen={(id) => id.slice(1)} onRemove={(id) => id.slice(1)} onDone={() => {}} />,
  FlowChart: <UI.FlowChart variant="bridge" label="Caixa" opening={20} periods={[{ label: "Dez", in: 3, out: 2, opening: 1 }]} format={(n) => n.toFixed(2)} />,
  FormField: <><UI.FormField label="Nome"><input /></UI.FormField><UI.FormField label="Tipo">{(c) => <input id={c.id} />}</UI.FormField></>,
  GoalGauge: <UI.GoalGauge label="Vendas" value={null} goal={120} max={150} goalLabel="Alvo" format={(n) => n.toFixed()} id="meta" />,
  Icon: <UI.Icon name="face" size={20} strokeWidth="2.2" className="x" />,
  IconButton: <UI.IconButton icon="copy" label="Copiar" pressed />,
  ItemMark: <><UI.ItemMark initial="B" size="lg" /><UI.ItemMark src="/icone.png" srcTone="dark" /><UI.ItemMark picture="/praia.jpg" size="sm" /></>,
  Kbd: <UI.Kbd keys={["mod", "K"]} platform="mac" />,
  Keypad: <UI.Keypad value="04" length={6} letters={false} action={{ icon: "fingerprint", label: "Usar a digital", onClick: nada }} onChange={(v) => v.length} onComplete={(v) => v.slice(1)} disabled className="x" />,
  Loading: <UI.Loading label="Carregando"><UI.Skeleton line /></UI.Loading>,
  LocaleRoot: <UI.LocaleRoot locale="pt-BR" className="raiz">Texto</UI.LocaleRoot>,
  NavItem: <><UI.NavItem icon="all" label="Tudo" count={3} current onClick={(e) => e.preventDefault()} /><UI.NavItem href="/a">Filho</UI.NavItem></>,
  NextButton: <UI.NextButton label="Seguir" state="done" />,
  Notice: <><UI.Notice>Editado hoje</UI.Notice><UI.Notice tone="danger" icon={null} live="polite" action={<UI.Button>Tentar de novo</UI.Button>} note="Nada mudou" id="aviso">Não deu certo</UI.Notice></>,
  NotificationStack: <UI.NotificationStack notices={[{ id: "a", title: "Oi", text: "Texto" }]} onDismiss={(n) => n.id} />,
  NumberInput: <UI.NumberInput value={3} onValueChange={(n) => n?.toFixed()} unit="min" />,
  OtpInput: <UI.OtpInput length={6} onComplete={(c) => c.length} status="error" />,
  PeriodPicker: <UI.PeriodPicker label="Resultados" value="2026-12" min="2024-01" max={null} onChange={(m) => m.slice(0, 4)} align="end" size="sm" />,
  PermissionDial: <UI.PermissionDial icon="bell" on count={3} />,
  PermissionFlow: <UI.PermissionFlow steps={[{ id: "avisos", icon: "bell", title: "Avisos", label: "Notificações" }]} onRequest={async (id) => id === "avisos"} onDone={(ids) => ids.length} />,
  PermissionRow: <UI.PermissionRow icon="camera" label="Câmera" allowed={false} onChange={(sim) => !sim} />,
  Popover: <UI.Popover open onClose={nada} side="top">Texto</UI.Popover>,
  PostCard: <UI.PostCard author="Ana" title="Aviso" when={{ title: "Quinta" }} photos={[{ src: "a.jpg", alt: "A piscina" }]} files={[{ name: "a.pdf", href: "/a.pdf" }]} likes={3} onLike={(v: boolean) => v} comments={[{ id: 1, author: "Rui", text: "Oi", replyTo: null }]} onComment={async (t, r) => [t.trim(), r]} onDeleteComment={(id) => id} />,
  PricingTable: <UI.PricingTable currency="BRL" plans={[{ id: "a", name: "Pro", icon: "bolt", featured: true, price: { month: 24, year: 19 }, seats: { max: 10 }, features: ["Um"] }, { id: "b", name: "Empresa", priceLabel: "Sob consulta", action: <a href="/vendas">Falar</a> }]} onChoose={async (c) => c.total !== 0} confirmation={{ label: "Abrir", onContinue: (c) => void c.plan }} />,
  ProgressBar: <><UI.ProgressBar label="Enviando" value={null} /><UI.ProgressBar aria-label="Enviando" value={3} max={5} valueText="3 de 5" id="barra" /></>,
  ProgressTracker: <UI.ProgressTracker steps={[{ id: "a", label: "A", done: true }]} />,
  HoldButton: <><UI.HoldButton onConfirm={nada}>Segurar</UI.HoldButton><UI.HoldButton icon="edit" onConfirm={() => Promise.reject(new Error("rede"))} duration={900} busyLabel="Assinando" doneLabel="Assinado" hintLabel="Segure" againLabel="De novo" retryLabel="Tentar" errorText={(e) => String(e)} disabled id="a" ref={createRef<HTMLButtonElement>()}>Segurar para assinar</UI.HoldButton></>,
  AmountField: <><UI.AmountField currency="BRL" balance={428000} /><UI.AmountField currency="JPY" balance={5000} value="260" onChange={(v) => v.length} steps={[100, 500]} label="Valor" error={null} name="valor" disabled ref={createRef<HTMLInputElement>()} /></>,
  PersonPicker: <><UI.PersonPicker people={[{ id: "a", name: "Nina Prado" }]} /><UI.PersonPicker people={[{ id: 1, name: "Nina Prado", shortName: "Nina P.", src: "/n.png", seed: "x" }]} value={1} onChange={(id) => id.toFixed()} onOther={nada} otherLabel="Buscar" label="Para" disabled /></>,
  Receipt: <><UI.Receipt title="R$ 1,00" /><UI.Receipt status="failed" statusLabel="Não pago" title="R$ 1,00" detail="para Nina" rows={[{ label: "Data", value: "Hoje" }]} copyable={false} onRetry={async () => {}} actions={<UI.Button>Ver</UI.Button>} tabIndex={-1} ref={createRef<HTMLElement>()} /></>,
  SendFlight: <UI.SendFlight active onArrive={nada} onEnd={nada} ref={createRef<HTMLDivElement>()}><i data-flight="from" /><i data-flight="to" /></UI.SendFlight>,
  LoadMore: <><UI.LoadMore onMore={async () => {}} hasMore count={50} /><UI.LoadMore onMore={() => Promise.reject(new Error("rede"))} hasMore={false} count={50} total={56} label="Ver mais antigas" retryLabel="De novo" errorText={(e) => String(e)} countText={(n, total) => `${n.toFixed()}/${total.toFixed()}`} addedText={(n) => `${n} novas`} endText="É só isso" className="m" id="fim" /></>,
  WaterSurface: <><UI.WaterSurface /><UI.WaterSurface center={[0.7, 0.5]} size={0.4} strength={0} fade={20} interactive={false} paused ref={createRef<HTMLDivElement>()}><p>Oi</p></UI.WaterSurface><UI.WaterSurface center={(w, h) => [w.toFixed() ? 0.6 : 0.5, h / 1000]} /></>,
  ReliefText: <UI.ReliefText maxSize={120} className="r" ref={createRef<HTMLDivElement>()}>blipen ui</UI.ReliefText>,
  LitText: <><UI.LitText>Uma frase</UI.LitText><UI.LitText as="h2" progress={0.5} id="frase" ref={createRef<HTMLHeadingElement>()}>Uma frase</UI.LitText></>,
  QrCode: <UI.QrCode value="https://exemplo.com" label="Código para abrir o site" size={120} className="q" />,
  RankBars: <UI.RankBars label="Unidades" items={[{ id: 1, label: "Norte", value: 3 }, { id: "b", label: "Sul" }]} format={(n) => n + " mil"} />,
  ReorderList: <UI.ReorderList items={[{ id: 1, label: "Um" }]} onChange={(ids) => ids.map((n) => n.toFixed())} />,
  RowActions: <UI.RowActions variant="hold" items={[{ id: 1, title: "Um", preco: 3 }]} onOpen={(x) => x.preco.toFixed()} actions={[{ id: "a", label: "Apagar", icon: "trash", danger: true, doneLabel: (x) => x.title, onSelect: (x) => x.preco }]} />,
  ScrollArea: <UI.ScrollArea fade maxHeight={200} aria-label="Lista" />,
  ScrollRuler: <UI.ScrollRuler target={{ current: null }} label="Rolar a lista" tip={(p) => p.toFixed()} className="x" />,
  ScrollSelect: <UI.ScrollSelect ref={campo} label="Raio" value={24} max={60} step={2} format={(n) => n + " px"} onChange={(n) => n.toFixed()} size="sm" name="raio" />,
  SegmentedControl: <SegmentedControl<"a" | "b"> aria-label="Ver" options={[{ value: "a" }, { value: "b", count: 2 }]} onChange={(v: "a" | "b") => v} />,
  Select: <UI.Select ref={botao} options={[{ value: "a", label: "A" }]} onChange={(v, o) => v + o.label} />,
  Separator: <UI.Separator orientation="vertical" />,
  ShareChart: <UI.ShareChart variant="bubbles" label="Gastos" parts={[{ id: "a", label: "Casa", value: 3, icon: "star", color: "blue" }]} onChange={(id) => id.trim()} />,
  Skeleton: <UI.Skeleton width="60%" height={12} />,
  Spinner: <UI.Spinner size={20} label="Entrando" />,
  StageFunnel: <><UI.StageFunnel label="Vendas" stages={[{ label: "Contato", value: 9 }, { id: "b", label: "Fechado", value: null }]} unit="pessoas" /><UI.StageFunnel label="x" stages={[]} unit={(n) => (n === 1 ? "um" : "vários")} /></>,
  StatCard: <><UI.StatCard label="Nota" value={82} change={6} changeUnit="pontos" period="em 30 dias" chart={<b />} footer="Hoje" /><UI.StatCard label="Fracas" value="12" betterWhen="lower" loading id="fracas" /></>,
  StepDots: <UI.StepDots step={1} total={3} />,
  // StepDialog é feita só de classes (.ob-etapa); não tem componente,
  Switch: <UI.Switch label="Avisos" placement="end" defaultChecked />,
  TabItem: <UI.TabItem icon="all" label="Início" badge="4" onClick={(e) => e.preventDefault()} />,
  TagInput: <UI.TagInput defaultValue={["a"]} validate={(x) => x.length > 1 || "Curta"} />,
  TextArea: <UI.TextArea label="Nota" counter maxRows={4} />,
  TextField: <UI.TextField ref={campo} label="E-mail" prefixIcon="search" suffix=".com" clearable type="email" />,
  ThemeSwitch: <UI.ThemeSwitch theme="dark" label="Tema" onChange={(x: "light" | "dark") => x} />,
  TimeRange: <UI.TimeRange variant="clock" value={{ start: "22:00", end: "07:00" }} onChange={(v) => v.start.trim()} step={15} />,
  TimedRequest: <UI.TimedRequest title="Visita" seconds={60} left={30} onExpire={nada} actions={[{ id: "s", label: "Liberar", main: true, onSelect: async () => {} }]} errorText={(e: unknown) => String(e)} />,
  ToggleGroup: <><UI.ToggleGroup items={[{ value: "a" }]} onChange={(v: string[]) => v} /><UI.ToggleGroup type="single" variant="tray" items={[{ value: "a" }]} onChange={(v: string | null) => v} /></>,
  Tooltip: <UI.Tooltip content="Copiar" shortcut="⌘C"><button>x</button></UI.Tooltip>,
  TreeView: <UI.TreeView items={[{ id: "a", label: "A", children: [] }]} onSelect={(id, no) => id + no.label} />,
  TrendChart: <><UI.TrendChart label="Nota" labels={["jan", "fev"]} current={[1, null]} previous={[2, 3]} unit="%" height={160} initialPoint={1} /><UI.TrendChart compact label="Nota" labels={[]} current={[]} /></>,
  VoiceBar: <UI.VoiceBar ref={botao} state="speaking" level={0.4} text="Oi" onClick={nada} />,
  VoiceDial: <><UI.VoiceDial /><UI.VoiceDial ref={botao} state="listening" level={() => 0.4} text="Oi" hint="Toque" onClick={nada} disabled /></>,
  WalletCard: <UI.WalletCard variant="stack" currency="BRL" cards={[{ id: "a", name: "Casa", last4: "7730", color: "copper", bill: { amount: 3 } }]} detail={(c) => c.last4} />,
};
export const errados = <>
  {/* @ts-expect-error ação sem ícone: ao deslizar, ela é só um ícone */}
  <UI.RowActions items={[{ id: 1, title: "Um" }]} actions={[{ id: "a", label: "Apagar" }]} />
  {/* @ts-expect-error foto sem dizer o que mostra */}
  <UI.PostCard author="Ana" title="Aviso" photos={[{ src: "a.jpg" }]} />
  {/* @ts-expect-error a cor do plástico é uma das cinco */}
  <UI.WalletCard currency="BRL" cards={[{ id: "a", name: "Casa", last4: "7730", color: "#ff0000" }]} />
  {/* @ts-expect-error o horário tem começo e fim */}
  <UI.TimeRange value={{ start: "22:00" }} />
  {/* @ts-expect-error pedido sem prazo */}
  <UI.TimedRequest title="Visita" actions={[]} />
  {/* @ts-expect-error não existe essa variante */}
  <Button variant="laranja" />
  {/* @ts-expect-error ícone fora do conjunto */}
  <UI.Icon name="nada" />
  {/* @ts-expect-error botão só de ícone precisa de nome */}
  <UI.IconButton icon="copy" />
  {/* @ts-expect-error o dia é um texto, "2026-12-25" */}
  <UI.Calendar value={new Date()} />
  {/* @ts-expect-error o mês é um texto, "2026-12" */}
  <UI.PeriodPicker value={new Date()} />
  {/* @ts-expect-error medidor sem meta */}
  <UI.GoalGauge label="Vendas" value={3} />
  {/* @ts-expect-error sem id, a linha não sabe para onde deslizar */}
  <UI.RankBars label="x" items={[{ label: "Norte", value: 3 }]} />
  {/* @ts-expect-error a mudança precisa dizer como fica */}
  <UI.AskBar onAsk={() => ({ changes: [{ label: "Terça" }] })} />
  {/* @ts-expect-error cada arquivo da lista precisa de um id */}
  <UI.FileUpload files={[{ name: "a.pdf" }]} />
  {/* @ts-expect-error a etapa precisa do nome da permissão */}
  <UI.PermissionFlow steps={[{ id: "a", icon: "bell", title: "Avisos" }]} />
  {/* @ts-expect-error o valor é texto: em número, o zero da frente some */}
  <UI.Keypad value={482} />
  {/* @ts-expect-error item sem nome */}
  <UI.NavItem icon="all" />
  {/* @ts-expect-error tabela de preço sem moeda */}
  <UI.PricingTable plans={[]} />
  {/* @ts-expect-error a dica precisa de um elemento */}
  <UI.Tooltip content="x">texto</UI.Tooltip>
  {/* @ts-expect-error o valor precisa ser uma das opções */}
  <SegmentedControl<"a"> options={[{ value: "a" }]} value="b" />
  {/* @ts-expect-error o cartão precisa de rótulo */}
  <UI.StatCard value={1} />
  {/* @ts-expect-error a variação é um número */}
  <UI.StatCard label="Nota" change="6 pontos" />
  {/* @ts-expect-error quem ouve a tela precisa do nome do gráfico */}
  <UI.TrendChart labels={["jan"]} current={[1]} />
  {/* @ts-expect-error o estado é um dos quatro */}
  <UI.VoiceDial state="ouvindo" />
  {/* @ts-expect-error a mensagem diz de quem é */}
  <UI.Conversation messages={[{ id: 1, text: "Oi" }]} onSend={nada} />
  {/* @ts-expect-error o botão precisa fazer algo */}
  <UI.ActionButton>Adicionar</UI.ActionButton>
  {/* @ts-expect-error sem promessa, a peça não sabe quando a busca terminou */}
  <UI.LoadMore onMore={nada} hasMore count={3} />
  {/* @ts-expect-error o valor é texto, na menor parte da moeda */}
  <UI.AmountField currency="BRL" balance={100} value={26} />
  {/* @ts-expect-error a peça é o saldo e o valor: sem saldo, não */}
  <UI.AmountField currency="BRL" />
  {/* @ts-expect-error quem confirma é o gesto inteiro, e não o clique */}
  <UI.HoldButton onConfirm={nada} onClick={nada}>Segurar</UI.HoldButton>
  {/* @ts-expect-error valor é número */}
  <UI.TrendChart label="Nota" labels={["jan"]} current={["1"]} />
</>;
UI.addMessages("pt-BR", { "produto.itens": { one: "{count} item", other: "{count} itens" } });
UI.trocaTema(nada, null);
export const textos: string[] = [UI.t("produto.itens", { count: 2 }), UI.getLocale(), UI.setLocale("en"), UI.formatNumber(2), ...UI.getLocales(), ...UI.iconNames, ...getLocales(), requestLocale({ chosen: null }), requestTheme(undefined)];
export const outros: (string | null | boolean)[] = [UI.matchLocale("pt"), matchLocale(null), isRtl("ar"), UI.isRtl()];
// apoio.mjs: uma peça de produto, com o traço e o movimento daqui
export function PecaDeProduto({ valor }: { valor: number }) {
  const barra = createRef<HTMLSpanElement>(), texto = useEntraEmFoco(valor);
  useTraco(barra, valor, (el) => traco([el], () => ({ ...reta(el), fim: 13 }), { direto: !quieto() }));
  // @ts-expect-error o destino é um número
  useTraco(barra, "metade", () => null);
  return <><span ref={barra} /><b ref={texto}>{valor}</b><Anel destino={valor} size={28} raio={10.5} grosso={3} chapado /></>;
}
