// Confere os tipos das 49 peças com TypeScript estrito (npm test). Não roda: só precisa compilar.
// Cada @ts-expect-error é um uso errado que os tipos têm de recusar.
import { createRef, type ReactNode } from "react";
import * as UI from "../dist/blipen-ui.mjs";
import { Button, type ButtonProps } from "../dist/pecas/Button.mjs";
import { SegmentedControl } from "../dist/pecas/SegmentedControl.mjs";
import { getLocales, isRtl, matchLocale, requestLocale, requestTheme } from "../dist/servidor.mjs";

const nada = () => {}, botao = createRef<HTMLButtonElement>(), campo = createRef<HTMLInputElement>(), salvar: ButtonProps = { variant: "primary", icon: "check", children: "Salvar" };
export const PECAS: Record<string, ReactNode> = {
  AlertDialog: <UI.AlertDialog title="Excluir?" danger confirmLabel="Excluir" onConfirm={async () => {}} trigger={<button>Excluir</button>} />,
  Avatar: <UI.Avatar name="Marina" size={32} status="online" />,
  AvatarGroup: <UI.AvatarGroup max={3} size={24}><UI.Avatar name="Rui" /></UI.AvatarGroup>,
  Badge: <UI.Badge tone="success" icon="check" dot>Pronto</UI.Badge>,
  BlipenMark: <UI.BlipenMark size={20} className="marca" />,
  Breadcrumb: <UI.Breadcrumb items={[{ label: "Início", href: "/" }]} separator="chevron" />,
  Button: <><Button ref={botao} {...salvar} /><UI.Button loading iconRight={<i />} onClick={(e) => e.currentTarget.blur()}>Ir</UI.Button></>,
  Card: <UI.Card as="section" interactive />,
  CardContent: <UI.CardContent>Texto</UI.CardContent>,
  CardFooter: <UI.CardFooter>Texto</UI.CardFooter>,
  CardHeader: <UI.CardHeader title="Título" titleAs="h2" action={<b />} />,
  Checkbox: <UI.Checkbox label="Lembrar" indeterminate variant="card" onChange={(e) => e.target.checked} />,
  CodeBlock: <UI.CodeBlock code="a" highlightLines={[1]} />,
  Dial: <><UI.Dial state="reading" label="Entrar" onClick={nada} /><UI.Dial value={80} caption="de 100" /></>,
  Dialog: <UI.Dialog open onOpenChange={(aberto: boolean) => void aberto} title="Novo" footer={<b />} />,
  DropdownMenu: <UI.DropdownMenu trigger={({ triggerProps }) => <Button {...triggerProps}>Mais</Button>} items={[{ label: "Copiar", onSelect: nada }]} />,
  EmptyState: <UI.EmptyState title="Vazio" icon="search" />,
  FormField: <><UI.FormField label="Nome"><input /></UI.FormField><UI.FormField label="Tipo">{(c) => <input id={c.id} />}</UI.FormField></>,
  Icon: <UI.Icon name="face" size={20} strokeWidth="2.2" className="x" />,
  IconButton: <UI.IconButton icon="copy" label="Copiar" pressed />,
  ItemMark: <UI.ItemMark initial="B" size="lg" />,
  Kbd: <UI.Kbd keys={["mod", "K"]} platform="mac" />,
  Loading: <UI.Loading label="Carregando"><UI.Skeleton line /></UI.Loading>,
  LocaleRoot: <UI.LocaleRoot locale="pt-BR" className="raiz">Texto</UI.LocaleRoot>,
  NavItem: <><UI.NavItem icon="all" label="Tudo" count={3} current onClick={(e) => e.preventDefault()} /><UI.NavItem href="/a">Filho</UI.NavItem></>,
  NextButton: <UI.NextButton label="Seguir" state="done" />,
  NotificationStack: <UI.NotificationStack notices={[{ id: "a", title: "Oi", text: "Texto" }]} onDismiss={(n) => n.id} />,
  NumberInput: <UI.NumberInput value={3} onValueChange={(n) => n?.toFixed()} unit="min" />,
  OtpInput: <UI.OtpInput length={6} onComplete={(c) => c.length} status="error" />,
  Popover: <UI.Popover open onClose={nada} side="top">Texto</UI.Popover>,
  ProgressBar: <><UI.ProgressBar label="Enviando" value={null} /><UI.ProgressBar aria-label="Enviando" value={3} max={5} valueText="3 de 5" id="barra" /></>,
  ProgressTracker: <UI.ProgressTracker steps={[{ id: "a", label: "A", done: true }]} />,
  ScrollArea: <UI.ScrollArea fade maxHeight={200} aria-label="Lista" />,
  SegmentedControl: <SegmentedControl<"a" | "b"> aria-label="Ver" options={[{ value: "a" }, { value: "b", count: 2 }]} onChange={(v: "a" | "b") => v} />,
  Select: <UI.Select ref={botao} options={[{ value: "a", label: "A" }]} onChange={(v, o) => v + o.label} />,
  Separator: <UI.Separator orientation="vertical" />,
  Skeleton: <UI.Skeleton width="60%" height={12} />,
  Spinner: <UI.Spinner size={20} label="Entrando" />,
  StatCard: <><UI.StatCard label="Nota" value={82} change={6} changeUnit="pontos" period="em 30 dias" chart={<b />} footer="Hoje" /><UI.StatCard label="Fracas" value="12" betterWhen="lower" loading id="fracas" /></>,
  // StepDialog é feita só de classes (.ob-etapa); não tem componente
  Switch: <UI.Switch label="Avisos" placement="end" defaultChecked />,
  TabItem: <UI.TabItem icon="all" label="Início" badge="4" onClick={(e) => e.preventDefault()} />,
  TagInput: <UI.TagInput defaultValue={["a"]} validate={(x) => x.length > 1 || "Curta"} />,
  TextArea: <UI.TextArea label="Nota" counter maxRows={4} />,
  TextField: <UI.TextField ref={campo} label="E-mail" prefixIcon="search" suffix=".com" clearable type="email" />,
  ThemeSwitch: <UI.ThemeSwitch theme="dark" label="Tema" onChange={(x: "light" | "dark") => x} />,
  ToggleGroup: <><UI.ToggleGroup items={[{ value: "a" }]} onChange={(v: string[]) => v} /><UI.ToggleGroup type="single" variant="tray" items={[{ value: "a" }]} onChange={(v: string | null) => v} /></>,
  Tooltip: <UI.Tooltip content="Copiar" shortcut="⌘C"><button>x</button></UI.Tooltip>,
  TrendChart: <><UI.TrendChart label="Nota" labels={["jan", "fev"]} current={[1, null]} previous={[2, 3]} unit="%" height={160} initialPoint={1} /><UI.TrendChart compact label="Nota" labels={[]} current={[]} /></>,
  TreeView: <UI.TreeView items={[{ id: "a", label: "A", children: [] }]} onSelect={(id, no) => id + no.label} />,
};
export const errados = <>
  {/* @ts-expect-error não existe essa variante */}
  <Button variant="laranja" />
  {/* @ts-expect-error ícone fora do conjunto */}
  <UI.Icon name="nada" />
  {/* @ts-expect-error botão só de ícone precisa de nome */}
  <UI.IconButton icon="copy" />
  {/* @ts-expect-error item sem nome */}
  <UI.NavItem icon="all" />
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
  {/* @ts-expect-error valor é número */}
  <UI.TrendChart label="Nota" labels={["jan"]} current={["1"]} />
</>;
UI.addMessages("pt-BR", { "produto.itens": { one: "{count} item", other: "{count} itens" } });
UI.trocaTema(nada, null);
export const textos: string[] = [UI.t("produto.itens", { count: 2 }), UI.getLocale(), UI.setLocale("en"), UI.formatNumber(2), ...UI.getLocales(), ...UI.iconNames, ...getLocales(), requestLocale({ chosen: null }), requestTheme(undefined)];
export const outros: (string | null | boolean)[] = [UI.matchLocale("pt"), matchLocale(null), isRtl("ar"), UI.isRtl()];
