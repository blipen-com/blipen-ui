/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 */
// Tipos dos componentes de window.BlipenUI.
import type { ComponentPropsWithRef, ComponentPropsWithoutRef, CSSProperties, HTMLAttributes, JSX, MouseEvent as ReactMouseEvent, ReactElement, ReactNode, Ref, RefObject, UIEventHandler } from "react";
// @fim-da-cabeca

/** Um ícone do Hugeicons, desenhado em linha. */
export type HugeIcon = readonly (readonly [string, { readonly [key: string]: string | number }])[];

// ---- avatar-clean
export type AvatarSize = 20 | 24 | 32 | 40;
export type AvatarProps = Omit<ComponentPropsWithRef<"span">, "children"> & {
    /** Who it is – the initials, the accessible name and the color come from it */
    name?: string;
    /** The picture; while it loads, and when it fails, the initials show instead */
    src?: string;
    /** 20, 24, 32 or 40 pixels */
    size?: AvatarSize;
    /** circle: people · square: a rounded square for workspaces, teams and agents */
    shape?: "circle" | "square";
    /** A dot on the corner: online green, away amber, busy red – also read out after the name */
    status?: "online" | "away" | "busy";
    /** person: picture or initials · agent: the agent's pixel mark, never initials */
    kind?: "person" | "agent";
    /** What the color and an agent's pattern are made from, e.g. a user or agent id – the name when left out */
    seed?: string;
    /** agent: the mark's color – blue when left out */
    color?: string;
    /** agent: the mark twinkles in a wave while the agent works */
    working?: boolean;
};
export declare function Avatar({ name, src, size, shape, status, kind, seed, color, working, className, style, ...rest }: AvatarProps): JSX.Element;
export type AvatarGroupProps = ComponentPropsWithRef<"div"> & {
    /** How many avatars show before the rest becomes +N */
    max?: number;
    /** The size of every avatar in the group and of the +N */
    size?: AvatarSize;
    /** How many there are in all, when you pass only the first few – +N counts from it */
    total?: number;
};
/** Avatars that overlap, each cut out of the one before by a ring in the background color, ending in +N */
export declare function AvatarGroup({ max, size, total, className, children, ...rest }: AvatarGroupProps): JSX.Element;

// ---- badge-clean
/** An icon from Hugeicons (e.g. `import { Clock01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger" | "purple";
export type BadgeProps = ComponentPropsWithRef<"span"> & {
    /** neutral: gray, the default · info: blue, running · success: green, done · warning: orange, needs you · danger: red, failed · purple: a kind, like Beta */
    tone?: BadgeTone;
    /** sm: 18px high, 11px text · md: 20px high, 12px text */
    size?: "sm" | "md";
    /** A small dot in the tone's color before the text */
    dot?: boolean;
    /** The dot pulses softly – for running, live and recording states */
    live?: boolean;
    /** An icon before the text: any element (an inline SVG) or a Hugeicons icon object */
    icon?: ReactNode | HugeIcon;
    /** Makes it a round count: the number in place of the text, "99+" above max */
    count?: number;
    /** The highest count shown in full – above it the badge reads max+ */
    max?: number;
};
export declare function Badge({ tone, size, dot, live, icon, count, max, className, children, ...rest }: BadgeProps): JSX.Element;

// ---- breadcrumb-clean
/** An icon from Hugeicons (e.g. `import { Folder01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type BreadcrumbItem = {
    label: string;
    /** Makes the crumb a link */
    href?: string;
    /** Makes the crumb a button when there is no href – or runs before a link navigates (e.g. a router's navigate) */
    onClick?: (event: ReactMouseEvent<HTMLElement>) => void;
    /** A 14px glyph before the label: an inline SVG or a Hugeicons icon object */
    icon?: ReactNode | HugeIcon;
};
export type BreadcrumbProps = Omit<ComponentPropsWithRef<"nav">, "children"> & {
    /** From the top down; the last one is the page you are on */
    items: BreadcrumbItem[];
    /** What sits between the crumbs */
    separator?: "slash" | "chevron" | ReactNode;
    /** The most crumbs shown before the middle folds into … (the first and the last ones stay) */
    maxItems?: number;
};
export declare function Breadcrumb({ items, separator, maxItems, className, "aria-label": ariaLabel, ref, ...rest }: BreadcrumbProps): JSX.Element;

// ---- button-clean
export type ButtonProps = ComponentPropsWithRef<"button"> & {
    /** primary: a dark chip · secondary: white with a hairline shadow · ghost: text only · destructive: a light red fill, for deleting */
    variant?: "primary" | "secondary" | "ghost" | "destructive";
    size?: "sm" | "md" | "lg";
    /** Shows a shimmer over the label and blocks clicks */
    loading?: boolean;
    /** Icon before the label, e.g. an inline SVG */
    icon?: ReactNode;
    /** Icon after the label */
    iconRight?: ReactNode;
};
export declare function Button({ variant, size, loading, icon, iconRight, children, className, disabled, onClick, onPointerEnter, type, ref, ...rest }: ButtonProps): JSX.Element;

// ---- Calendar
export type CalendarEvent = {
    id?: string;
    /** O dia, "2026-12-25" */
    date: string;
    /** A hora, já escrita como deve aparecer: "18:00". Sem ela, vem antes dos que têm */
    time?: string;
    title: string;
    /** Onde, em cinza depois do título */
    place?: string;
};
export type CalendarProps = {
    /** O dia escolhido, "2026-12-25". Com ele, quem usa a peça guarda a escolha */
    value?: string;
    /** O dia em que começa, se a peça guarda a escolha. Sem ele, hoje */
    defaultValue?: string;
    onChange?: (value: string) => void;
    view?: "week" | "month";
    defaultView?: "week" | "month";
    onViewChange?: (view: "week" | "month") => void;
    /** Cada um vira um ponto no dia (até três) e uma linha embaixo, quando o dia é o escolhido */
    events?: readonly CalendarEvent[];
    /** Mostra o botão de adicionar. Recebe o dia escolhido */
    onAdd?: (date: string) => void;
    /** O nome do botão de adicionar: "Novo compromisso" */
    addLabel?: string;
    /** Um botão a mais no canto de cima, depois das setas */
    action?: ReactNode;
    /** O dia de hoje, se não for o do aparelho da pessoa */
    today?: string;
    /** 0 começa no domingo e 1, na segunda. Sem ela, o costume do idioma: domingo em português e inglês, segunda nos outros */
    weekStart?: 0 | 1;
    className?: string;
    style?: CSSProperties;
    "aria-label"?: string;
};
export declare function Calendar(props: CalendarProps): JSX.Element;

// ---- card-clean
type CardElement = "div" | "section" | "article" | "li";
export type CardProps = ComponentPropsWithRef<"div"> & {
    /** The element it renders as – section or article for a landmark-like card, li inside a list of cards */
    as?: CardElement;
    /**
     * The whole card is a click target: it lifts on hover, and a link or button in its title (CardHeader's title)
     * covers the card – other buttons inside stay clickable on their own
     */
    interactive?: boolean;
    /** Shown as picked: a gray fill and a firmer edge. Put aria-pressed or aria-current on the title's button or link */
    selected?: boolean;
};
export declare function Card({ as, interactive, selected, className, children, ...rest }: CardProps): JSX.Element;
export type CardHeaderProps = Omit<ComponentPropsWithRef<"div">, "title"> & {
    /** The title – text, or a link / button that makes the whole card clickable when the Card is interactive */
    title?: ReactNode;
    /** A quiet line or two under the title */
    description?: ReactNode;
    /** Something small at the start: an icon, a logo, an agent's mark */
    icon?: ReactNode;
    /** Something at the end of the title line: an icon button, a menu, a badge */
    action?: ReactNode;
    /** The title's element – h3 by default; pick the level that fits the page's outline */
    titleAs?: "h2" | "h3" | "h4" | "p";
};
export declare function CardHeader({ title, description, icon, action, titleAs, className, children, ...rest }: CardHeaderProps): JSX.Element;
export type CardContentProps = ComponentPropsWithRef<"div">;
export declare function CardContent({ className, ...rest }: CardContentProps): JSX.Element;
export type CardFooterProps = ComponentPropsWithRef<"div">;
/** A row at the bottom: a status or meta on the start, buttons on the end (give the first button margin-inline-start: auto) */
export declare function CardFooter({ className, ...rest }: CardFooterProps): JSX.Element;

// ---- checkbox-clean
export type CheckboxProps = Omit<ComponentPropsWithRef<"input">, "type" | "size"> & {
    /** Shown next to the box; clicking it toggles */
    label?: ReactNode;
    /** A quiet second line under the label */
    description?: ReactNode;
    /** "Some of them" – a dash instead of the check, e.g. for Select all */
    indeterminate?: boolean;
    /** Marks it invalid and shows this under it */
    error?: ReactNode;
    /** plain: the box and its text · card: a bordered row that is clickable as a whole and lights up when checked */
    variant?: "plain" | "card";
};
export declare function Checkbox({ label, description, indeterminate, error, variant, className, id, disabled, ref, "aria-describedby": describedBy, ...rest }: CheckboxProps): JSX.Element;

// ---- code-block-clean
export type CodeBlockProps = {
    /** The code – copied exactly as given */
    code: string;
    /** ts, tsx, js, jsx, json, bash, sh, python … – colors the code when known, otherwise plain text */
    language?: string;
    /** Shown in the header, e.g. "agent.config.ts" – without it the header names the language */
    filename?: string;
    /** Numbers in front of every line, they stay in place while the code scrolls sideways */
    showLineNumbers?: boolean;
    /** Lines to mark, counted from 1 – e.g. [3, 4, 5] */
    highlightLines?: number[];
    /** Long lines wrap instead of scrolling sideways */
    wrap?: boolean;
    /** After this height the code scrolls inside, e.g. 320 or "40vh" */
    maxHeight?: number | string;
    /** The copy button in the header */
    copyable?: boolean;
    /** Called after the code was copied – e.g. for a toast */
    onCopy?: (code: string) => void;
    className?: string;
    style?: CSSProperties;
};
export declare function CodeBlock({ code, language, filename, showLineNumbers, highlightLines, wrap, maxHeight, copyable, onCopy, className, style, }: CodeBlockProps): JSX.Element;

// ---- dialog-clean
type TriggerProps = {
    onClick?: (e: ReactMouseEvent<HTMLElement>) => void;
    "aria-haspopup"?: "dialog";
    "aria-expanded"?: boolean;
};
type Shared = Omit<ComponentPropsWithoutRef<"dialog">, "title" | "open" | "children" | "onCancel" | "onClose"> & {
    /** Shows it – pass it with onOpenChange to control it, or leave it out and use trigger */
    open?: boolean;
    /** Open from the start when it isn't controlled */
    defaultOpen?: boolean;
    /** Called with false on Escape, a backdrop press, the × or an action – and with true from the trigger */
    onOpenChange?: (open: boolean) => void;
    /** A button that opens it – it gets the click, aria-haspopup and aria-expanded, and the focus back on close */
    trigger?: ReactElement<TriggerProps>;
    /** The heading – it also names the dialog */
    title: ReactNode;
    /** A quiet line under the title – read out with it */
    description?: ReactNode;
    /** sm: 400px · md: 480px · lg: 720px – never wider than the window */
    size?: "sm" | "md" | "lg";
    /** Any width instead of a size, e.g. 560 or "40rem" */
    width?: number | string;
    /** The control that gets the focus on open – by default the first one in the content, then in the footer */
    initialFocus?: RefObject<HTMLElement | null>;
    /** Stays inside its nearest positioned parent (an app frame, a preview) instead of covering the window */
    contained?: boolean;
};
export type DialogProps = Shared & {
    /** The content – it scrolls when it is taller than the window */
    children?: ReactNode;
    /** The actions, aligned to the end – they stay in view while the content scrolls */
    footer?: ReactNode;
    /** A press on the backdrop closes it */
    closeOnBackdrop?: boolean;
    /** Shows the close × in the corner */
    closeButton?: boolean;
    /** The ×'s accessible name and tooltip */
    closeLabel?: string;
};
export declare function Dialog({ open, defaultOpen, onOpenChange, trigger, title, description, size, width, initialFocus, contained, children, footer, closeOnBackdrop, closeButton, closeLabel, ...rest }: DialogProps): JSX.Element;
export type AlertDialogProps = Shared & {
    /** More than the description – a list of what goes, a checkbox */
    children?: ReactNode;
    /** The confirm button's label – say what happens, e.g. "Delete agent" */
    confirmLabel?: ReactNode;
    /** The safe button's label – it gets the focus */
    cancelLabel?: ReactNode;
    /** Confirmed – return a promise to keep it open with a busy button until it settles (it stays open if it fails) */
    onConfirm?: () => void | Promise<unknown>;
    /** Cancelled – by the button, Escape or the trigger again */
    onCancel?: () => void;
    /** A red confirm button – for things that can't be undone */
    danger?: boolean;
};
export declare function AlertDialog({ open, defaultOpen, onOpenChange, trigger, title, description, size, width, initialFocus, contained, children, confirmLabel, cancelLabel, onConfirm, onCancel, danger, ...rest }: AlertDialogProps): JSX.Element;

// ---- dropdown-menu-clean
/** An icon from Hugeicons (e.g. `import { Copy01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type DropdownMenuItem = {
    label: string;
    /** A second line in a lighter color */
    description?: string;
    /** A 16px glyph before the label: an inline SVG or a Hugeicons icon object */
    icon?: ReactNode | HugeIcon;
    /** A brand mark (Gmail, Slack …) in place of the icon, in its own colors */
    logo?: ReactNode;
    /** Shows a check – the item becomes a choice (true or false; leave it out for a plain action) */
    checked?: boolean;
    /** How a choice is announced: one of a set (radio, the default) or on/off on its own (checkbox) */
    type?: "radio" | "checkbox";
    /** Red text and icon, e.g. Delete */
    danger?: boolean;
    /** A keyboard shortcut on the right, e.g. "⌥⌘R" – shown only, wire the keys up yourself */
    shortcut?: string;
    /** A line above this item, to group the ones after it */
    divider?: boolean;
    /** Shown, but can't be picked; the arrow keys skip it */
    disabled?: boolean;
    /** The menu stays open after a pick – for checkboxes you tick several of */
    keepOpen?: boolean;
    /** More items that open to the side on hover, →, Enter or Space */
    submenu?: DropdownMenuItem[];
    onSelect?: () => void;
};
/** Spread these on the trigger: they wire up its name, state and the click */
export type DropdownMenuTriggerProps = {
    id: string;
    "aria-haspopup": "menu";
    "aria-expanded": boolean;
    "aria-controls"?: string;
    onClick: (event?: {
        detail?: number;
    }) => void;
};
export type DropdownMenuProps = {
    /** Draws the trigger – it gets the open state, a toggle and the props to spread on it */
    trigger: (props: {
        open: boolean;
        toggle: (event?: {
            detail?: number;
        }) => void;
        triggerProps: DropdownMenuTriggerProps;
    }) => ReactNode;
    items: DropdownMenuItem[];
    /** start: the menu's left edge on the trigger's · end: the right edges line up */
    align?: "start" | "end";
    /** Where it opens; it flips when there is no room */
    side?: "bottom" | "top";
    /** A small heading above the items – it also names the menu */
    title?: string;
    /** Anything above the items, e.g. who is signed in */
    header?: ReactNode;
    /** Makes it controlled */
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Classes on the menu panel itself (className goes on the wrapper around trigger and menu) */
    menuClassName?: string;
    /** The menu's width – by default it fits its items (at least 168px) */
    width?: number | string;
    /** Shown when there are no items */
    empty?: ReactNode;
    /** On the wrapper around the trigger */
    className?: string;
    /** Names the menu when there is no title */
    "aria-label"?: string;
};
export declare function DropdownMenu({ trigger, items, align, side, title, header, open: openProp, defaultOpen, onOpenChange, menuClassName, width, empty, className, "aria-label": ariaLabel, }: DropdownMenuProps): JSX.Element;

// ---- Dropzone
export type FileRejection = { file: File; /** Tipo fora do `accept`, maior que `maxSize`, ou mais de um onde só cabe um */ reason: "type" | "size" | "count" };
export type DropzoneProps = {
    /** Os arquivos que passaram por `accept` e `maxSize`. O envio é de quem usa */
    onFiles?: (files: File[]) => void;
    /** Os que ficaram de fora. A peça já mostra o motivo na gaveta */
    onReject?: (rejected: FileRejection[]) => void;
    /** Como no campo de arquivo: ".png,.pdf", "image/*" ou "application/pdf" */
    accept?: string;
    /** Em bytes, de mil em mil: 20e6 são 20 MB */
    maxSize?: number;
    multiple?: boolean;
    disabled?: boolean;
    label?: ReactNode;
    /** O texto com o arquivo em cima: "Solte para enviar" */
    activeLabel?: ReactNode;
    /** Sem ela, a peça escreve a partir de `accept` e `maxSize`: "PNG ou PDF · até 20 MB" */
    hint?: ReactNode;
    /** Abre a gaveta com esta mensagem */
    error?: ReactNode;
    /** Nome do campo, para mandar junto com um formulário. Só vale para o que foi escolhido no aparelho, não para o que foi solto */
    name?: string;
    className?: string;
    style?: CSSProperties;
    "aria-label"?: string;
};
export declare function Dropzone(props: DropzoneProps): JSX.Element;

// ---- empty-state-clean
/** An icon from Hugeicons (e.g. `import { Plug01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type EmptyStateProps = Omit<ComponentPropsWithRef<"div">, "title"> & {
    /** What's empty, e.g. "No schedules yet" */
    title: ReactNode;
    /** One line on what will show up here, or how to get there */
    text?: ReactNode;
    /** The first step – usually a small secondary Button; several buttons sit in a row */
    action?: ReactNode;
    /** The glyph on the tile: an inline SVG or a Hugeicons icon object. Defaults to a file; null shows no tile */
    icon?: ReactNode | HugeIcon;
    /** Without the frame – for a panel or page where it is the only content */
    bare?: boolean;
    /** Fills its parent's height and centres itself in it – for a list or table area that keeps its size */
    tall?: boolean;
};
export declare function EmptyState({ title, text, action, icon, bare, tall, className, ...rest }: EmptyStateProps): JSX.Element;

// ---- FileItem e FileUpload
export type FileStatus = "waiting" | "uploading" | "done" | "error";
type FileInfo = {
    name: string;
    /** Em bytes */
    size?: number;
    /** Quantos bytes já foram. Sem ele, o arquivo é dado como enviado */
    loaded?: number;
    /** Sem ele, sai de `error`, `loaded` e `size` */
    status?: FileStatus;
    /** O que deu errado, em poucas palavras */
    error?: string;
    /** O arquivo do aparelho, como `onFiles` e `onAdd` o entregam. Se for imagem, a linha mostra a miniatura dela */
    file?: Blob;
    /** O endereço da miniatura, para o que já está no servidor. Sem `src` e sem `file`, a marca é o ícone do tipo do arquivo */
    src?: string;
    /** Segundos que faltam. Sem ele, a peça calcula pela velocidade */
    secondsLeft?: number;
};
export type FileItemProps = FileInfo & {
    /** O que o clique na linha faz. Sem ele, a peça mostra o que sabe: imagem e texto em uma janela; PDF, vídeo e áudio em uma aba */
    onOpen?: () => void;
    onRemove?: () => void;
    /** Mostra o botão de tentar de novo quando o envio falha */
    onRetry?: () => void;
    className?: string;
    style?: CSSProperties;
};
export declare function FileItem(props: FileItemProps): JSX.Element;
export type FileEntry = FileInfo & { id: string };
export type FileUploadProps = Pick<DropzoneProps, "accept" | "maxSize" | "multiple" | "disabled" | "label" | "hint" | "error" | "onReject"> & {
    files?: readonly FileEntry[];
    onAdd?: (files: File[]) => void;
    /** No lugar do que a linha faz ao clicar */
    onOpen?: (id: string) => void;
    onRemove?: (id: string) => void;
    onRetry?: (id: string) => void;
    /** `null` tira o título */
    title?: ReactNode;
    /** Sem ela, conta os arquivos. `null` tira a linha */
    description?: ReactNode;
    /** Mostra o botão de concluir, que espera os envios terminarem */
    onDone?: () => void;
    /** Já concluído: o botão afunda e mostra `doneMessage` */
    done?: boolean;
    doneLabel?: ReactNode;
    doneMessage?: ReactNode;
    className?: string;
    style?: CSSProperties;
    "aria-label"?: string;
};
export declare function FileUpload(props: FileUploadProps): JSX.Element;

// ---- form-field-clean
/** What the field hands its control – spread it onto the element that takes focus */
export type FormFieldControlProps = {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: true;
    "aria-required"?: true;
    /** The label's id – for controls a <label> can't name, like a radio group: pass it as aria-labelledby */
    labelId: string;
    disabled?: boolean;
};
export type FormFieldProps = Omit<ComponentPropsWithRef<"div">, "children"> & {
    /** Shown above the control and tied to it */
    label?: ReactNode;
    /** A quiet line under the control – the error takes its place while there is one */
    hint?: ReactNode;
    /** Marks the control invalid and shows this under it, in place of the hint; true marks it without a message */
    error?: ReactNode;
    /** A small mark after the label, and aria-required on the control */
    required?: boolean;
    /** "Optional" next to the label – for forms where most fields are required */
    optional?: boolean;
    /** Under the control at the end, e.g. "12/40" – read out with the hint */
    counter?: ReactNode;
    /** Dims the field and disables the control */
    disabled?: boolean;
    /** The control's id – it keeps its own id if it has one, otherwise one is made up */
    htmlFor?: string;
    /** One control element – it gets the ids and aria attributes – or a function that spreads them where they belong */
    children: ReactElement | ((control: FormFieldControlProps) => ReactNode);
};
export declare function FormField({ label, hint, error, required, optional, counter, disabled, htmlFor, className, children, ...rest }: FormFieldProps): JSX.Element;

// ---- icon-button-clean
/** An icon from Hugeicons (e.g. `import { Search01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type IconButtonProps = Omit<ComponentPropsWithRef<"button">, "children"> & {
    /** The glyph: any element (an inline SVG) or a Hugeicons icon object */
    icon: ReactNode | HugeIcon;
    /** What the button does – read out by screen readers and shown as the tooltip */
    label: string;
    /** ghost: just the icon, a soft wash on hover · secondary: white with a hairline shadow · primary: a dark chip */
    variant?: "ghost" | "secondary" | "primary";
    /** sm: 24 × 24 · md: 28 × 28 – the hit area grows on touch screens */
    size?: "sm" | "md";
    /** Makes it a toggle: true or false sets aria-pressed and keeps it looking pressed while true */
    pressed?: boolean;
};
export declare function IconButton({ icon, label, variant, size, pressed, title, className, type, ...rest }: IconButtonProps): JSX.Element;

// ---- kbd-clean
export type KbdPlatform = "mac" | "other";
export type KbdProps = ComponentPropsWithRef<"kbd"> & {
    /**
     * One key or a combo, e.g. "esc" or ["mod", "K"]. Named keys: mod, cmd, ctrl, alt (option), shift, enter, esc, tab,
     * space, backspace, delete, up, down, left, right, pageup, pagedown, home, end – anything else is shown as it is.
     * Leave it out to show the children as one plain key.
     */
    keys?: string | readonly string[];
    /** sm: 16px high, 10.5px text – in menus and hints · md: 20px high, 12px text – in lists and help */
    size?: "sm" | "md";
    /** Draw the keys for a Mac (⌘ ⌥ ⇧) or for Windows and Linux (Ctrl, Alt, Shift) – found out on its own when left out */
    platform?: KbdPlatform;
};
export declare function Kbd({ keys, size, platform, className, children, ...rest }: KbdProps): JSX.Element;

// ---- notification-stack-clean
export type NoticePattern = "orbit" | "grid" | "rays";
export type Notice = {
    id: string;
    /** Small label in the pill, e.g. "Notice" */
    badge?: string;
    title: string;
    text: string;
    action?: {
        label: string;
        href?: string;
        onClick?: () => void;
        external?: boolean;
    };
    /** Line art in the top-right corner */
    pattern?: NoticePattern;
};
export type NotificationStackProps = {
    notices: Notice[];
    /** Called after a notice was dismissed */
    onDismiss?: (notice: Notice) => void;
    className?: string;
};
export declare function NotificationStack({ notices, onDismiss, className }: NotificationStackProps): JSX.Element;

// ---- number-input-clean
export type NumberInputProps = Omit<ComponentPropsWithRef<"input">, "type" | "size" | "prefix" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> & {
    /** The number; null is an empty field. Pass it with onValueChange to control the field */
    value?: number | null;
    /** The starting number when the field keeps its own value */
    defaultValue?: number | null;
    /** Called with the new number after a step, or when typing is done (blur or Enter) – null when emptied */
    onValueChange?: (value: number | null) => void;
    /** The lowest value – typing less is raised to it, − stops there */
    min?: number;
    /** The highest value – typing more is lowered to it, + stops there */
    max?: number;
    /** How much − / + and the arrow keys change the value */
    step?: number;
    /** How much Page Up / Page Down change it – 10 steps by default */
    largeStep?: number;
    /** Text after the value – e.g. "tokens" or "%" */
    unit?: ReactNode;
    /** Text or an icon before the value – e.g. "$" */
    prefix?: ReactNode;
    /** The locale the value is shown and read in – the browser's by default */
    locale?: string;
    /** How the value is shown, e.g. { maximumFractionDigits: 2 } or { style: "percent" } */
    formatOptions?: Intl.NumberFormatOptions;
    /** Shown above the field and tied to it */
    label?: ReactNode;
    /** A quiet line under the field – the error takes its place while there is one */
    hint?: ReactNode;
    /** Marks the field invalid and shows this under it, in place of the hint */
    error?: ReactNode;
    /** "Optional" next to the label */
    optional?: boolean;
    /** sm 28 · md 32 · lg 36 high */
    size?: "sm" | "md" | "lg";
    /** Extra class on the input itself; className goes on the wrapper */
    inputClassName?: string;
};
export declare function NumberInput({ value, defaultValue, onValueChange, min, max, step, largeStep, unit, prefix, locale, formatOptions, label, hint, error, optional, size, className, inputClassName, id, name, form, disabled, readOnly, placeholder, onKeyDown, onBlur, ref, "aria-describedby": describedBy, ...rest }: NumberInputProps): JSX.Element;

// ---- otp-input-clean
export type OtpStatus = "idle" | "verifying" | "error" | "success";
export type OtpInputProps = {
    /** Number of boxes */
    length?: number;
    /** A small dash between the boxes – `true` puts it in the middle, a number after that many boxes */
    separator?: boolean | number;
    /** Digits only (numeric keyboard on phones); `false` allows letters too, shown in capitals */
    numeric?: boolean;
    /** The code – makes it controlled */
    value?: string;
    /** Starting code when uncontrolled */
    defaultValue?: string;
    onChange?: (code: string) => void;
    /** Called once the last box is filled – typed, pasted or autofilled */
    onComplete?: (code: string) => void;
    status?: OtpStatus;
    /** Shown below the boxes while `status` is "error" */
    errorMessage?: ReactNode;
    /** Clears the boxes shortly after an error, ready for the next try */
    clearOnError?: boolean;
    /** Text in the pill after a successful check */
    successLabel?: string;
    /** Shows "Resend code" below the boxes once the countdown is over */
    onResend?: () => void;
    /** Seconds until the code can be resent */
    resendIn?: number;
    /** Center the boxes and the lines below them */
    align?: "start" | "center";
    disabled?: boolean;
    autoFocus?: boolean;
    /** Accessible name of the field */
    label?: string;
    className?: string;
};
export declare function OtpInput({ length: lengthProp, separator, numeric, value, defaultValue, onChange, onComplete, status, errorMessage, clearOnError, successLabel, onResend, resendIn: resendInProp, align, disabled, autoFocus, label, className, }: OtpInputProps): JSX.Element;

// ---- popover-clean
export type PopoverProps = Omit<ComponentPropsWithoutRef<"div">, "title" | "children"> & {
    open: boolean;
    /** Called on a press outside, Escape, or when the focus leaves – set open to false here */
    onClose: () => void;
    children?: ReactNode;
    /** Where it opens; it flips to the other side when there is no room */
    side?: "bottom" | "top" | "right" | "left";
    /** Which edges line up: start (left, or top beside it) · center · end */
    align?: "start" | "center" | "end";
    /** Gap to the trigger in px */
    offset?: number;
    /** The element it is attached to – by default its parent element (wrap trigger and Popover in one element) */
    anchor?: RefObject<HTMLElement | null>;
    /** A heading at the top – it also names the popover */
    title?: ReactNode;
    /** A quiet line under the title – read out with it */
    description?: ReactNode;
    /** The card's width – by default it fits its content */
    width?: number | string;
    /** Moves the focus to the first control inside when it opens (or onto the card when there is none) */
    focusOnOpen?: boolean;
    /** Only the placing and the open/close: no card, padding or type of its own – your className draws it */
    unstyled?: boolean;
    ref?: Ref<HTMLDivElement>;
};
export declare function Popover({ open, onClose, children, side, align, offset, anchor, title, description, width, focusOnOpen, unstyled, className, style, role, ref, ...rest }: PopoverProps): JSX.Element;

// ---- PricingTable
export type PricingPeriod = "month" | "year";
export type PricingPlan = {
    id: string;
    name: string;
    /** Para quem é, embaixo do nome */
    description?: ReactNode;
    /** Nome de um ícone do conjunto, ou um elemento */
    icon?: IconName | ReactElement;
    /** Um selo no canto: "Popular" */
    badge?: ReactNode;
    /** O plano em destaque: sobe mais, tem o botão principal e começa à frente. Um só por tabela */
    featured?: boolean;
    /** Quanto custa por mês. `year` também é por mês, na cobrança anual: dele saem o desconto e a economia */
    price?: number | { month: number; year?: number };
    /** No lugar do preço, para plano sem valor fixo: "Sob consulta" */
    priceLabel?: string;
    /** No lugar da linha embaixo do preço, que diz a cobrança e a economia do ano */
    note?: ReactNode;
    /** Preço por pessoa: mostra o controle deslizante e multiplica o preço */
    seats?: { min?: number; max: number; defaultValue?: number; /** No lugar de "Pessoas" */ label?: string };
    /** Um parágrafo curto antes da lista */
    text?: ReactNode;
    features?: readonly ReactNode[];
    /** No lugar de "Escolher <plano>" */
    chooseLabel?: string;
    /** No lugar do botão inteiro, por exemplo um link */
    action?: ReactNode;
};
/** O que a pessoa escolheu. `total` é por mês, já com o número de pessoas */
export type PricingChoice = { plan: string; period: PricingPeriod; seats: number | undefined; total: number | undefined };
export type PricingTableProps = {
    plans: readonly PricingPlan[];
    /** Código da moeda: "BRL", "USD" */
    currency: string;
    period?: PricingPeriod;
    defaultPeriod?: PricingPeriod;
    onPeriodChange?: (period: PricingPeriod) => void;
    /** O plano à frente, quando não cabem em fileira. Sem ele, começa no destaque */
    plan?: string;
    defaultPlan?: string;
    onPlanChange?: (plan: string) => void;
    /** O botão de um plano. Pode devolver uma promessa: o botão espera, e o cartão vira quando ela termina. Com `false`, não vira */
    onChoose?: (choice: PricingChoice) => void | boolean | Promise<void | boolean>;
    /** Os textos do verso do cartão e o botão dele. Sem `onContinue`, o botão desvira o cartão */
    confirmation?: { title?: ReactNode; text?: ReactNode; label?: string; onContinue?: (choice: PricingChoice) => void };
    /** auto: fileira onde cabe, um à frente onde não cabe · carousel: sempre um à frente · row: sempre em fileira */
    layout?: "auto" | "carousel" | "row";
    className?: string;
    style?: CSSProperties;
    "aria-label"?: string;
};
export declare function PricingTable(props: PricingTableProps): JSX.Element;

// ---- progress-tracker-clean
export type ProgressStep = {
    id: string;
    label: string;
    done?: boolean;
    /** Small icon on the right, e.g. the app the step belongs to */
    icon?: ReactNode;
};
export type ProgressTrackerProps = {
    title?: string;
    steps: ProgressStep[];
    /** Ticks the open steps one after another, then starts over – stops as soon as someone interacts */
    autoPlay?: boolean;
    /** Pause between two automatic steps, in ms */
    interval?: number;
    onChange?: (steps: ProgressStep[]) => void;
    className?: string;
};
export declare function ProgressTracker({ title, steps: initial, autoPlay, interval, onChange, className, }: ProgressTrackerProps): JSX.Element;

// ---- scroll-area-clean
export type ScrollAreaProps = Omit<ComponentPropsWithRef<"div">, "onScroll"> & {
    /** Which way it scrolls – vertical, horizontal or both */
    orientation?: "vertical" | "horizontal" | "both";
    /** When the scrollbar shows: on hover and while scrolling · only while scrolling · always (when there is more) */
    type?: "hover" | "scroll" | "always";
    /** Soft fades at the edges where there is more to scroll */
    fade?: boolean;
    /** The most it grows before it scrolls – or give it a height with className / style */
    maxHeight?: number | string;
    /** The element that scrolls – for scrollTo, scrollTop or an observer */
    viewportRef?: Ref<HTMLDivElement>;
    /** Fires on the element that scrolls */
    onScroll?: UIEventHandler<HTMLDivElement>;
};
export declare function ScrollArea({ orientation, type, fade, maxHeight, viewportRef, onScroll, className, style, children, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, ref, ...rest }: ScrollAreaProps): JSX.Element;

// ---- segmented-control-clean
export type SegmentOption<T extends string = string> = {
    value: T;
    label?: ReactNode;
    icon?: ReactNode;
    /** A small gray number after the label, e.g. unread items */
    count?: number | string;
    /** A small tinted tag after the label, e.g. "Save 20%" */
    badge?: ReactNode;
    disabled?: boolean;
    /** Accessible name – needed when the option only shows an icon */
    ariaLabel?: string;
    /** With kind="tabs": the id of the panel this tab shows */
    controls?: string;
};
export type SegmentedControlProps<T extends string = string> = {
    options: SegmentOption<T>[];
    /** Controlled value */
    value?: T;
    /** Starting value when uncontrolled – defaults to the first enabled option */
    defaultValue?: T;
    onChange?: (value: T) => void;
    size?: "sm" | "md" | "lg";
    /** "buttons" = separate chips, the active one filled; "tray" = light track with a raised pill; "underline" = text tabs with a sliding line */
    variant?: "buttons" | "tray" | "underline";
    /** Fill the container with equal segments */
    fullWidth?: boolean;
    /** "radio" (a radiogroup, the default) or "tabs" (a tablist that switches panels) */
    kind?: "radio" | "tabs";
    disabled?: boolean;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    className?: string;
};
export declare function SegmentedControl<T extends string = string>({ options: rawOptions, value, defaultValue, onChange, size: sizeProp, variant: variantProp, fullWidth, kind, disabled, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, className, }: SegmentedControlProps<T>): JSX.Element;

// ---- select-clean
export type SelectOption = {
    value: string;
    label: string;
    /** A quiet second line under the label */
    description?: string;
    /** A 16px icon before the label, e.g. an inline SVG */
    icon?: ReactNode;
    disabled?: boolean;
};
export type SelectProps = {
    options: SelectOption[];
    /** The chosen value – makes it controlled */
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string, option: SelectOption) => void;
    /** Shown while nothing is chosen */
    placeholder?: string;
    /** Shown above the field and tied to it */
    label?: ReactNode;
    /** A quiet line under the field – the error takes its place while there is one */
    hint?: ReactNode;
    /** Marks the field invalid and shows this under it, in place of the hint */
    error?: ReactNode;
    /** "Optional" next to the label */
    optional?: boolean;
    /** sm 28 · md 32 · lg 36 high */
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    /** Sends the value with a form, through a hidden input */
    name?: string;
    required?: boolean;
    id?: string;
    className?: string;
    "aria-label"?: string;
    ref?: Ref<HTMLButtonElement>;
};
export declare function Select({ options, value: valueProp, defaultValue, onChange, placeholder, label, hint, error, optional, size, disabled, name, required, id, className, "aria-label": ariaLabel, ref, }: SelectProps): JSX.Element;

// ---- separator-clean
export type SeparatorProps = Omit<ComponentPropsWithRef<"div">, "children"> & {
    /** horizontal: a line across, as wide as its container · vertical: an upright line, 16px high in a row */
    orientation?: "horizontal" | "vertical";
    /**
     * true (the default): only a visual line, hidden from screen readers · false: a real separator (role="separator")
     * that splits content into sections screen readers announce
     */
    decorative?: boolean;
    /** A short word in the middle of a horizontal line – "or", "Earlier", "Today" */
    label?: ReactNode;
};
export declare function Separator({ orientation, decorative, label, className, ...rest }: SeparatorProps): JSX.Element;

// ---- skeleton-clean
type Length = number | string;
export type SkeletonProps = Omit<ComponentPropsWithRef<"span">, "children"> & {
    /** px or any CSS length */
    width?: Length;
    /** The shape's own height – px or any CSS length */
    height?: Length;
    /** Corner radius – px, "50%" for a circle */
    radius?: Length;
    /**
     * Sits the shape in a box as tall as the text line it replaces (true = 1lh, or a length), centered in it –
     * a 10px bar in a 20px line, so the row is exactly as tall as it will be with text
     */
    line?: boolean | Length;
};
export declare function Skeleton({ width, height, radius, line, className, style, ...rest }: SkeletonProps): JSX.Element;
export type LoadingProps = Omit<ComponentPropsWithRef<"div">, "role"> & {
    /** What loads, for screen readers – "Loading runs" */
    label?: string;
};
/**
 * Wraps the skeletons that stand in for one area: role="status" with aria-busy, and a fade-in after 150ms.
 * Give it the real layout's class, so the grid or list is the same one the data fills.
 */
export declare function Loading({ label, className, children, ...rest }: LoadingProps): JSX.Element;

// ---- spinner-clean
export type SpinnerProps = Omit<ComponentPropsWithRef<"span">, "children"> & {
    /** Width and height in px – 18 by default */
    size?: number;
    /** Announced to screen readers as a status – leave it out when text next to it already says what happens */
    label?: string;
};
export declare function Spinner({ size, label, className, ...rest }: SpinnerProps): JSX.Element;

// ---- StatCard
/** Um número com contexto, em um painel de resumo. */
export type StatCardProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "role" | "aria-labelledby"> & {
  /** O que o número mede. É também o nome do cartão para o leitor de tela. */
  label: string;
  /** Número sai no formato do idioma em uso; texto sai como veio. Sem valor, um traço. */
  value?: number | string | null;
  /** Quanto mudou em relação ao período anterior: positivo subiu, negativo caiu, 0 ficou igual. Sem ele, a linha não aparece. */
  change?: number | null;
  /** Unidade da variação: "pontos". Com "%", o sinal segue o idioma. */
  changeUnit?: string;
  /** Em quanto tempo mudou: "em 30 dias". */
  period?: string;
  /** Qual lado é bom. Em "senhas fracas", "lower". Padrão: "higher" */
  betterWhen?: "higher" | "lower";
  /** Um gráfico pequeno: `<TrendChart compact />`. */
  chart?: ReactNode;
  /** Conteúdo pequeno no fim, abaixo de uma linha fina. */
  footer?: ReactNode;
  /** O valor ainda não chegou. Passe já `period`, `chart` e `footer`: eles guardam o lugar. */
  loading?: boolean;
};
export declare function StatCard(props: StatCardProps): JSX.Element;

// ---- GoalGauge
export type GoalGaugeProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "role"> & {
    /** Quanto já foi. Sem valor, um traço */
    value?: number | null;
    /** A meta. Precisa ser maior que zero */
    goal: number;
    /** Até onde o arco vai. Sem ele, 25% além da meta, para o que passa dela também aparecer */
    max?: number;
    /** O que se mede. É o nome da peça para o leitor de tela */
    label: string;
    /** O nome curto ao lado da marca. Sem ele, "Meta", no idioma em uso */
    goalLabel?: string;
    /** Escreve o valor e o que falta: (n) => "R$ " + n + " mil". Sem ela, o formato do idioma em uso */
    format?: (value: number) => string;
};
export declare function GoalGauge(props: GoalGaugeProps): JSX.Element;

// ---- RankBars
export type RankBarsItem = { /** Diferente em cada um, e o mesmo quando os valores mudam: é por ele que a linha desliza */ id: string | number; label: string; value?: number | null };
export type RankBarsProps = Omit<ComponentPropsWithoutRef<"ol">, "children" | "role" | "aria-label"> & {
    /** Em qualquer ordem: a peça ordena do maior para o menor */
    items: readonly RankBarsItem[];
    /** O que se compara. É o nome da lista para o leitor de tela */
    label: string;
    format?: (value: number) => string;
};
export declare function RankBars(props: RankBarsProps): JSX.Element;

// ---- StageFunnel
export type StageFunnelStage = { id?: string | number; label: string; value?: number | null };
export type StageFunnelProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "role" | "aria-label"> & {
    /** As etapas, da primeira à última. De três a cinco */
    stages: readonly StageFunnelStage[];
    /** Que caminho é este. É o nome do grupo para o leitor de tela */
    label: string;
    format?: (value: number) => string;
    /** O que se conta, na linha da maior perda: "pessoas", ou uma função que escolhe o plural */
    unit?: string | ((count: number) => string);
};
export declare function StageFunnel(props: StageFunnelProps): JSX.Element;

// ---- AskBar
export type AskBarChange = { id?: string | number; /** O que muda */ label: string; /** Como está. Sem ele, é algo novo */ from?: string | null; /** Como fica */ to: string };
export type AskBarProposal = { /** O que o pedido muda. A pessoa vê antes de aplicar */ changes: readonly AskBarChange[]; /** O que se lê depois de aplicar. Sem ele, "Pronto" */ done?: string };
export type AskBarProps<R extends AskBarProposal = AskBarProposal> = Omit<ComponentPropsWithRef<"input">, "type" | "value" | "defaultValue" | "onChange" | "placeholder" | "aria-label"> & {
    /** Entende o pedido. Texto é uma resposta; `changes` é uma mudança, que espera a pessoa aplicar. `signal` avisa que ela desistiu */
    onAsk: (request: string, options: { signal: AbortSignal }) => string | { answer: string; changes?: undefined } | R | Promise<string | { answer: string; changes?: undefined } | R>;
    /** Só aqui a mudança acontece. Se a promessa falhar, a peça avisa e deixa tentar de novo */
    onApply?: (proposal: R) => void | Promise<void>;
    /** Volta ao que era. Sem ela, não há botão Desfazer */
    onUndo?: (proposal: R) => void | Promise<void>;
    onDiscard?: (proposal: R) => void;
    /** Pedidos prontos, em botões abaixo do campo. Dois ou três */
    suggestions?: readonly string[];
    /** O texto do campo. Com ele, passe também `onChange` */
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** Começa e para o ditado. Com ela, o botão do campo vazio é um microfone. Quem ouve é o produto, que escreve em `value` */
    onDictate?: () => void;
    /** O produto está ouvindo: o botão vira o de parar */
    dictating?: boolean;
    /** O nome do campo para o leitor de tela. Sem ele, "Faça um pedido" */
    label?: string;
    placeholder?: string;
};
export declare function AskBar<R extends AskBarProposal = AskBarProposal>(props: AskBarProps<R>): JSX.Element;

// ---- VoiceDial
export type VoiceDialState = "idle" | "listening" | "thinking" | "speaking";
export type VoiceDialProps = Omit<ComponentPropsWithRef<"button">, "children" | "type"> & {
    /** Em que ponto a conversa está. Quem muda é o produto, em `onClick` e quando a voz começa ou acaba */
    state?: VoiceDialState;
    /** O volume da voz, de 0 a 1, do microfone ou da resposta. Uma função é lida a cada quadro, sem refazer a tela. Sem ele, um balanço calmo */
    level?: number | (() => number);
    /** O que se ouviu até agora, ou o que o assistente está dizendo. Pode crescer aos poucos: só as palavras novas entram */
    text?: string;
    /** A frase de quando está parado e sem texto. Sem ela, "Toque e diga o que precisa" */
    hint?: string;
};
export declare function VoiceDial(props: VoiceDialProps): JSX.Element;

// ---- VoiceBar
export type VoiceBarProps = VoiceDialProps;
export declare function VoiceBar(props: VoiceBarProps): JSX.Element;

// ---- Conversation
export type ConversationMessage = { /** Diferente em cada uma, e o mesmo enquanto o texto cresce */ id: string | number; from: "me" | "them"; text: ReactNode };
export type ConversationProps = Omit<ComponentPropsWithRef<"input">, "type" | "value" | "defaultValue" | "onChange" | "placeholder" | "aria-label"> & {
    /** Da mais antiga à mais nova */
    messages: readonly ConversationMessage[];
    /** A pessoa enviou. Se devolver uma promessa, o campo espera por ela; se falhar, o texto volta e a peça avisa */
    onSend: (text: string) => unknown;
    /** A resposta está sendo escrita: três pontos no lugar dela */
    waiting?: boolean;
    /** Quem responde, para o leitor de tela. Sem ele, "Resposta" */
    theirName?: string;
    /** O nome da conversa para o leitor de tela */
    label?: string;
    /** Mensagens prontas, em botões abaixo do campo */
    suggestions?: readonly string[];
    /** Começa e para o ditado. Com ela, o botão do campo vazio é um microfone. Quem ouve é o produto, que escreve em `value` */
    onDictate?: () => void;
    /** O produto está ouvindo: o botão vira o de parar */
    dictating?: boolean;
    /** O texto do campo. Com ele, passe também `onChange` */
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
};
export declare function Conversation(props: ConversationProps): JSX.Element;

// ---- DayStrip
export type DayStripItem = { id?: string | number; /** A hora, como "07:30", em 24 horas */ time: string; /** O nome, em uma ou duas palavras */ label: string; icon?: IconName | ReactElement; /** A hora de antes, se ela mudou */ was?: string };
export type DayStripProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "aria-label"> & {
    /** Em qualquer ordem. De um a quatro; se forem mais, aparecem o que acabou de passar e os três seguintes */
    items?: readonly DayStripItem[];
    /** A hora de agora, como "06:10" ou uma data. Sem ela, o relógio do aparelho */
    now?: string | Date;
    /** O nome da lista para o leitor de tela */
    label?: string;
    /** O que se lê quando não há mais nada. Sem ele, "Nada mais por hoje" */
    doneText?: string;
    loading?: boolean;
    /** Escreve a hora. Sem ela, o formato do idioma em uso */
    format?: (time: string) => string;
};
export declare function DayStrip(props: DayStripProps): JSX.Element;

// ---- ActionButton
export type ActionButtonProps = Omit<ComponentPropsWithRef<"button">, "type" | "onClick" | "children"> & {
    /** O que o botão faz: "Adicionar ao calendário" */
    children: ReactNode;
    icon?: IconName | ReactElement;
    /** Faz. Se devolver uma promessa, a peça espera; se ela falhar, a peça avisa e deixa tentar de novo */
    onAction: () => unknown;
    /** Volta ao que era. Sem ela, não há botão Desfazer */
    onUndo?: () => unknown;
    /** Enquanto faz: "Adicionando". Sem ele, o rótulo continua */
    busyLabel?: string;
    /** O que se lê depois: "No seu calendário". Sem ele, "Pronto" */
    doneLabel?: string;
    /** O que houve e o que fazer. Uma função recebe o erro. Sem ele, "Não deu certo agora. Tente de novo." */
    errorText?: string | ((error: unknown) => string);
    /** Já estava feito quando a tela abriu */
    defaultDone?: boolean;
};
export declare function ActionButton(props: ActionButtonProps): JSX.Element;

// ---- Notice
export type NoticeTone = "neutral" | "success" | "warning" | "danger";
export type NoticeProps = Omit<ComponentPropsWithoutRef<"div">, "role"> & {
    /** Neutro conta, sucesso confirma, atenção pede cuidado, perigo é o que não deu certo */
    tone?: NoticeTone;
    /** Sem ele, o do tom: certo ou alerta. No neutro, nenhum. `null` tira o ícone */
    icon?: IconName | ReactElement | null;
    /** Um botão ou mais, embaixo da frase */
    action?: ReactNode;
    /** Uma frase pequena, depois dos botões */
    note?: ReactNode;
    /** Como o leitor de tela recebe a frase quando ela aparece: na hora, na vez dela ou só ao chegar nela. Sem ele: perigo na hora, sucesso na vez dela, os outros `off` */
    live?: "assertive" | "polite" | "off";
    /** A frase: o que houve e o que fazer */
    children: ReactNode;
};
export declare function Notice(props: NoticeProps): JSX.Element;

// ---- LoadMore
export type LoadMoreProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
    /** Busca a próxima parte e a põe na lista. A peça espera a promessa; se ela falhar, avisa e deixa tentar de novo */
    onMore: () => Promise<unknown>;
    /** Ainda há o que buscar. Sem mais nada, o botão some */
    hasMore: boolean;
    /** Quantas linhas estão na tela */
    count: number;
    /** Quantas há ao todo, na resposta mais nova. Sem ele, ou se não combina com `count` e `hasMore`, não há conta */
    total?: number | null;
    /** O botão. Sem ele, "Ver mais" */
    label?: string;
    /** O botão depois de uma falha. Sem ele, "Tentar de novo" */
    retryLabel?: string;
    /** O que houve. Uma função recebe o erro. Sem ele, "Não deu para buscar o resto." */
    errorText?: string | ((error: unknown) => string);
    /** A conta. Sem ela, "50 de 56" */
    countText?: (count: number, total: number) => string;
    /** O que o leitor de tela diz quando chegam linhas. Sem ela, "6 linhas novas" */
    addedText?: (added: number) => string;
    /** O que o leitor de tela lê no fim, quando não há conta. Sem ele, "Fim da lista" */
    endText?: string;
};
export declare function LoadMore(props: LoadMoreProps): JSX.Element;

// ---- HoldButton
export type HoldButtonProps = Omit<ComponentPropsWithRef<"button">, "type" | "children" | "onClick" | "onPointerDown" | "onPointerUp" | "onPointerCancel" | "onLostPointerCapture" | "onBlur" | "onContextMenu" | "onKeyDown" | "onKeyUp"> & {
    /** O gesto e o que ele faz: "Segurar para enviar" */
    children: ReactNode;
    /** O desenho do disco. Sem ele, o de enviar */
    icon?: IconName | ReactElement;
    /** Faz, quando a pessoa segura até o fim. Se devolver uma promessa, a peça espera; se ela falhar, avisa e deixa tentar de novo */
    onConfirm: () => unknown;
    /** Quanto se segura, em ms. Padrão: 1300. Nunca menos que 600 */
    duration?: number;
    /** Enquanto faz: "Enviando". Sem ele, "Aguarde" */
    busyLabel?: string;
    /** O que se lê depois: "Enviado". Sem ele, "Pronto" */
    doneLabel?: string;
    /** Depois de um toque curto. Sem ele, "Segure até o fim" */
    hintLabel?: string;
    /** O segundo toque de quem usa o leitor de tela: "Toque de novo para enviar". Sem ele, "Toque de novo para confirmar" */
    againLabel?: string;
    /** Depois de uma falha. Sem ele, "Segurar e tentar de novo" */
    retryLabel?: string;
    /** O que houve e o que fazer. Uma função recebe o erro. Sem ele, "Não deu certo agora. Tente de novo." */
    errorText?: string | ((error: unknown) => string);
};
export declare function HoldButton(props: HoldButtonProps): JSX.Element;

// ---- AmountField
export type AmountFieldProps = Omit<ComponentPropsWithRef<"input">, "type" | "inputMode" | "value" | "defaultValue" | "onChange" | "onSelect" | "aria-label" | "aria-invalid" | "aria-describedby"> & {
    /** Os dígitos, na menor parte da moeda: "26000" são R$ 260,00. É o mesmo texto do Keypad. Com ele, passe também `onChange` */
    value?: string;
    defaultValue?: string;
    /** Recebe os dígitos, sem zeros na frente. Vazio é "" */
    onChange?: (value: string) => void;
    /** O código da moeda: "BRL" */
    currency: string;
    /** Quanto há para gastar, na menor parte da moeda */
    balance: number;
    /** Quanto cada atalho soma, na menor parte da moeda: [5000, 10000]. O atalho Tudo vem sempre */
    steps?: readonly number[];
    /** O nome do campo para o leitor de tela. Sem ele, "Valor" */
    label?: string;
    /** O que está errado e o que fazer. O aviso de saldo a peça já dá */
    error?: string | null;
};
export declare function AmountField(props: AmountFieldProps): JSX.Element;

// ---- PersonPicker
export type PersonPickerPerson<T extends string | number = string> = { id: T; /** O nome inteiro: é o que o leitor de tela diz */ name: string; /** O que se lê embaixo do rosto. Sem ele, a primeira palavra do nome */ shortName?: string; /** A foto. Sem ela, as iniciais */ src?: string; /** De onde sai a cor das iniciais. Sem ele, o nome */ seed?: string };
export type PersonPickerProps<T extends string | number = string> = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "role" | "aria-label"> & {
    people: readonly PersonPickerPerson<T>[];
    /** O `id` da pessoa escolhida. Com ele, passe também `onChange` */
    value?: T;
    /** Sem ele, ninguém começa escolhido */
    defaultValue?: T;
    onChange?: (id: T) => void;
    /** Abre a escolha de alguém que não está na fila. Sem ela, não há o botão do fim */
    onOther?: () => void;
    /** O botão do fim. Sem ele, "Outra" */
    otherLabel?: string;
    /** O nome da escolha para o leitor de tela. Sem ele, "Para quem" */
    label?: string;
    disabled?: boolean;
};
export declare function PersonPicker<T extends string | number = string>(props: PersonPickerProps<T>): JSX.Element;

// ---- Receipt
export type ReceiptStatus = "done" | "pending" | "failed";
export type ReceiptRow = { id?: string | number; label: string; value: string };
export type ReceiptProps = Omit<ComponentPropsWithRef<"section">, "title" | "children"> & {
    /** Feito, em análise ou não feito. Quando muda, sai outro papel */
    status?: ReceiptStatus;
    /** Como ficou, em palavras. Sem ele, "Enviado", "Em análise" ou "Não enviado" */
    statusLabel?: string;
    /** O que mais importa, já escrito: "R$ 260,00" */
    title: string;
    /** Uma linha embaixo: "para Nina Prado" */
    detail?: string;
    /** Os dados: data, tarifa, código */
    rows?: readonly ReceiptRow[];
    /** O botão que copia tudo como texto. Não aparece no que falhou. Padrão: true */
    copyable?: boolean;
    /** Tenta de novo o que falhou. Se devolver uma promessa, o botão espera. Quando der certo, mude `status` */
    onRetry?: () => unknown;
    /** Outros botões, ao lado: compartilhar, ver detalhes */
    actions?: ReactNode;
};
export declare function Receipt(props: ReceiptProps): JSX.Element;

// ---- SendFlight
export type SendFlightProps = ComponentPropsWithRef<"div"> & {
    /** Quando passa a ser verdadeiro, o fio sai. Enquanto continua, o valor fica fora da tela */
    active?: boolean;
    /** O valor chegou a quem recebe */
    onArrive?: () => void;
    /** O fio se recolheu: hora de trocar a tela. Sem o par na tela ou com movimento reduzido, vem logo depois de `onArrive` */
    onEnd?: () => void;
    /** Um elemento com `data-flight="from"` e outro com `data-flight="to"`. O AmountField e o PersonPicker já trazem os seus */
    children: ReactNode;
};
export declare function SendFlight(props: SendFlightProps): JSX.Element;

// ---- WaterSurface
export type WaterSurfaceProps = ComponentPropsWithRef<"div"> & {
    /** De onde as ondas saem, de 0 a 1, da esquerda e do alto. Ou uma função da largura e da altura da caixa, em px. Padrão: [0.5, 0.5] */
    center?: readonly [number, number] | ((width: number, height: number) => readonly [number, number]);
    /** O tamanho das ondas, em relação à caixa. Padrão: 0.5 */
    size?: number;
    /** A força das ondas que andam sozinhas. 0 deixa só as do ponteiro. Padrão: 0.055 */
    strength?: number;
    /** A faixa, em px, em que a água some antes da borda. Padrão: 60 */
    fade?: number;
    /** O ponteiro deixa um rastro, e o toque faz uma onda. Padrão: true */
    interactive?: boolean;
    /** Para as ondas onde estão. Com movimento reduzido ou fora da tela elas já param */
    paused?: boolean;
};
export declare function WaterSurface(props: WaterSurfaceProps): JSX.Element;

// ---- ReliefText
export type ReliefTextProps = Omit<ComponentPropsWithRef<"div">, "children" | "aria-hidden"> & {
    /** Uma ou duas palavras. É só enfeite: escreva o nome também em texto comum */
    children: string;
    /** O maior tamanho da letra, em px. Abaixo dele, o nome ocupa a largura de onde está. Padrão: 292 */
    maxSize?: number;
};
export declare function ReliefText(props: ReliefTextProps): JSX.Element;

// ---- LitText
export type LitTextProps = Omit<ComponentPropsWithRef<"p">, "children" | "ref"> & {
    /** A frase, sem outras etiquetas dentro */
    children: string;
    /** A etiqueta. Padrão: "p" */
    as?: "p" | "h1" | "h2" | "h3" | "blockquote" | "div" | "span";
    /** De 0 a 1: quanto da frase está aceso. Sem ele, quem acende é a rolagem */
    progress?: number;
    ref?: Ref<HTMLElement>;
};
export declare function LitText(props: LitTextProps): JSX.Element;

// ---- QrCode
export type QrCodeProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "aria-label"> & {
    /** O que a câmera lê. Até 2331 bytes. Não sai do aparelho */
    value: string;
    /** O nome para o leitor de tela: para que serve o código. Nunca o conteúdo dele */
    label: string;
    /** O lado do código, sem a margem clara, em px. Padrão: 164 */
    size?: number;
};
export declare function QrCode(props: QrCodeProps): JSX.Element;

// ---- FeatureGrid
export type FeatureGridItem = { id?: string | number; label: string; icon?: IconName | ReactElement; /** Um dos principais: vai em cima, no azulejo grande */ main?: boolean };
export type FeatureGridProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "aria-label"> & {
    items: readonly FeatureGridItem[];
    /** O nome da lista para o leitor de tela: "O que está incluído" */
    label?: string;
};
export declare function FeatureGrid(props: FeatureGridProps): JSX.Element;

// ---- PeriodPicker
export type PeriodPickerProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "aria-label"> & {
    /** O mês, como "2026-12". Com ele, passe também `onChange` */
    value?: string | null;
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** O primeiro mês que se pode escolher, como "2024-01" */
    min?: string;
    /** O último. Sem ele, o mês de hoje; com `null`, não há limite */
    max?: string | null;
    /** O que o mês filtra, em uma ou duas palavras. Vem antes do mês no nome do botão, para o leitor de tela */
    label?: string;
    /** O lado do botão com que o painel se alinha */
    align?: "start" | "center" | "end";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    defaultOpen?: boolean;
};
export declare function PeriodPicker(props: PeriodPickerProps): JSX.Element;

// ---- DockBar
export type DockBarItem = Omit<TabItemProps, "current"> & { id: string };
export type DockBarAction = { id: string; label: string; /** O que ela pede, em poucas palavras */ description?: string; icon?: IconName | ReactElement; onSelect?: () => void };
export type DockBarProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "onChange" | "defaultValue"> & {
    /** De duas a quatro abas, sempre com nome */
    items: readonly DockBarItem[];
    /** O `id` da aba aberta. Com ele, passe também `onChange` */
    value?: string;
    /** Sem ele, começa na primeira */
    defaultValue?: string;
    onChange?: (id: string) => void;
    /** O que o botão + mostra. Sem elas, não há botão */
    actions?: readonly DockBarAction[];
    /** O nome da barra para o leitor de tela */
    label?: string;
    /** O nome do botão + para o leitor de tela. Sem ele, "Criar" */
    actionsLabel?: string;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};
export declare function DockBar(props: DockBarProps): JSX.Element;

// ---- RowActions
export type RowActionsItem = { id: string | number; title: string; detail?: ReactNode; icon?: IconName | ReactElement };
export type RowActionsAction<T extends RowActionsItem = RowActionsItem> = {
    id: string; label: string; icon: IconName | ReactElement;
    /** Vermelha: apagar, remover */
    danger?: boolean;
    /** O que se lê no lugar da linha: "Corrida apagada". Com ele, há o Desfazer, e `onSelect` só é chamada quando o prazo acaba */
    doneLabel?: string | ((item: T) => string);
    /** Com `doneLabel`, tire aqui a linha de `items`. Se a promessa falhar, a linha volta */
    onSelect?: (item: T) => unknown;
};
export type RowActionsProps<T extends RowActionsItem = RowActionsItem> = Omit<ComponentPropsWithoutRef<"ul">, "children" | "aria-label"> & {
    items: readonly T[];
    /** Uma ou duas em "swipe"; até cinco em "hold" */
    actions: readonly RowActionsAction<T>[];
    /** Como as ações aparecem: ao deslizar a linha ou ao segurar */
    variant?: "swipe" | "hold";
    /** O toque na linha. Sem ela, o toque abre as ações */
    onOpen?: (item: T) => void;
    /** O nome da lista para o leitor de tela */
    label?: string;
};
export declare function RowActions<T extends RowActionsItem>(props: RowActionsProps<T>): JSX.Element;

// ---- DayList
export type DayListItem = { id?: string | number; /** A hora, como "09:05", em 24 horas */ time: string; title: ReactNode; detail?: ReactNode; /** À direita: um valor ou como terminou */ value?: ReactNode; /** Verde ou vermelho no ponto e no valor */ tone?: "good" | "bad" };
export type DayListProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "aria-label"> & {
    /** Na ordem em que aparecem. Dia sem nada não é mostrado */
    days: readonly { id?: string | number; /** "Hoje", "Ontem", "12 de dezembro" */ label: string; items: readonly DayListItem[] }[];
    label?: string;
    /** O que se lê quando não há nada em dia nenhum */
    emptyText?: ReactNode;
    /** Escreve a hora. Sem ela, o formato do idioma em uso */
    format?: (time: string) => string;
    /** O nível do título de cada dia */
    titleAs?: "h2" | "h3" | "h4";
};
export declare function DayList(props: DayListProps): JSX.Element;

// ---- CallPanel
export type CallPanelProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
    state: "ringing" | "talking" | "ended" | "declined";
    /** Quem chama */
    name: string;
    /** De onde: "Entrada principal" */
    detail?: ReactNode;
    /** O desenho do meio. Sem ele, uma pessoa */
    icon?: IconName | ReactElement;
    /** Uma foto, no lugar do ícone */
    picture?: ReactElement;
    /** Quando a conversa começou. Sem ela, conta de quando `state` virou "talking" */
    startedAt?: Date | number;
    onAnswer?: () => unknown;
    onDecline?: () => unknown;
    onHangUp?: () => unknown;
    muted?: boolean;
    /** Sem ela, não há botão do microfone */
    onMutedChange?: (muted: boolean) => void;
    speaker?: boolean;
    /** Sem ela, não há botão do alto-falante */
    onSpeakerChange?: (speaker: boolean) => void;
    /** O que se pode fazer depois do fim */
    footer?: ReactNode;
    titleAs?: "h1" | "h2" | "h3" | "h4";
};
export declare function CallPanel(props: CallPanelProps): JSX.Element;

// ---- TimedRequest
export type TimedRequestAction = { id: string; label: string; icon?: IconName | ReactElement; /** A resposta esperada: uma só */ main?: boolean; danger?: boolean; /** O que se lê depois: "Entrada liberada". Sem ele, o rótulo */ doneTitle?: string; doneText?: string; /** Se devolver uma promessa, a peça espera; se ela falhar, a peça avisa e deixa tentar de novo */ onSelect?: () => unknown };
export type TimedRequestProps = Omit<ComponentPropsWithoutRef<"section">, "title" | "children"> & {
    title: ReactNode;
    text?: ReactNode;
    /** Duas respostas, a principal primeiro */
    actions: readonly TimedRequestAction[];
    /** O prazo inteiro, em segundos: o anel cheio */
    seconds: number;
    /** Quanto falta quando a tela abre. Sem ele, o prazo inteiro. Mudar recomeça a conta */
    left?: number;
    /** Com quantos segundos o número fica laranja */
    urgentAt?: number;
    /** O prazo acabou sem resposta */
    onExpire?: () => void;
    expiredTitle?: string;
    expiredText?: string;
    errorText?: string | ((error: unknown) => string);
    titleAs?: "h1" | "h2" | "h3" | "h4";
};
export declare function TimedRequest(props: TimedRequestProps): JSX.Element;

// ---- TimeRange
/** Horas em 24 horas: "22:00". Se o fim vem antes do começo, é no dia seguinte */
export type TimeRangeValue = { start: string; end: string };
export type TimeRangeProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "role" | "aria-label"> & {
    value?: TimeRangeValue;
    defaultValue?: TimeRangeValue;
    /** Chamada a cada passo do arrasto */
    onChange?: (value: TimeRangeValue) => void;
    /** Uma régua do dia ou um relógio de 24 horas */
    variant?: "ruler" | "clock";
    /** Para que serve: "Não perturbe" */
    label?: string;
    startLabel?: string;
    endLabel?: string;
    startIcon?: IconName | ReactElement;
    endIcon?: IconName | ReactElement;
    /** De quantos em quantos minutos */
    step?: number;
    /** A menor duração, em minutos */
    min?: number;
    disabled?: boolean;
    /** Escreve a hora. Sem ela, o formato do idioma em uso */
    format?: (time: string) => string;
};
export declare function TimeRange(props: TimeRangeProps): JSX.Element;

// ---- ReorderList
export type ReorderListProps<K extends string | number = string | number> = Omit<ComponentPropsWithoutRef<"div">, "children" | "onChange"> & {
    /** Na ordem em uso */
    items: readonly { id: K; label: string; detail?: ReactNode }[];
    /** Os `id` na ordem nova, quando a pessoa solta */
    onChange?: (ids: K[]) => void;
    label?: string;
    disabled?: boolean;
};
export declare function ReorderList<K extends string | number>(props: ReorderListProps<K>): JSX.Element;

// ---- PostCard
export type PostCardComment = {
    id: string | number; author: string; /** Uma foto. Sem ela, as iniciais */ picture?: string;
    /** Quando, e de onde: "Hoje, 11:20" */
    detail?: ReactNode;
    text?: string;
    /** O `id` do comentário a que responde */
    replyTo?: string | number | null;
    /** É de quem está lendo: mostra o botão de apagar */
    mine?: boolean;
    /** Apagado, mas com respostas: no lugar fica "Comentário apagado" */
    deleted?: boolean;
};
export type PostCardFile = { id?: string | number; name: string; /** "2 páginas, 180 KB" */ detail?: ReactNode; /** Abre em outra aba. Sem ele, chama `onOpenFile` */ href?: string };
export type PostCardProps = Omit<ComponentPropsWithoutRef<"article">, "title" | "children"> & {
    author: string;
    /** Uma foto, no lugar do ícone */
    picture?: string;
    icon?: IconName | ReactElement;
    /** Quando foi publicado, já escrito */
    date?: ReactNode;
    pinned?: boolean;
    title: string;
    /** Quando acontece o que o aviso diz */
    when?: { title: ReactNode; detail?: ReactNode };
    text?: ReactNode;
    /** `alt` diz o que a foto mostra. Aparecem até quatro; o visor mostra todas */
    photos?: readonly { src: string; alt: string }[];
    files?: readonly PostCardFile[];
    onOpenFile?: (file: PostCardFile) => void;
    likes?: number;
    liked?: boolean;
    defaultLiked?: boolean;
    /** Sem ela e sem `liked`, não há botão de curtir */
    onLike?: (liked: boolean) => void;
    /** Do mais antigo ao mais novo. Sem eles, não há botão de comentários */
    comments?: readonly PostCardComment[];
    /** Envia. `replyTo` é o comentário respondido. Se a promessa falhar, o texto continua no campo */
    onComment?: (text: string, replyTo?: string | number) => unknown;
    /** Chamada quando acaba o prazo do Desfazer */
    onDeleteComment?: (id: string | number) => unknown;
    /** Quantas letras cabem em um comentário */
    maxLength?: number;
    /** O endereço que o botão de compartilhar copia */
    link?: string;
    /** Os comentários começam à mostra */
    defaultOpen?: boolean;
    titleAs?: "h1" | "h2" | "h3" | "h4";
};
export declare function PostCard(props: PostCardProps): JSX.Element;

// ---- CodeScanner
export type CodeScannerProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
    /** Procurando, leu, ou sem acesso à câmera */
    state?: "scanning" | "found" | "blocked";
    /** A imagem da câmera, de `getUserMedia` */
    stream?: MediaStream | null;
    /** No lugar de `stream`: o seu vídeo ou a sua imagem */
    children?: ReactNode;
    hint?: ReactNode;
    foundText?: ReactNode;
    /** A saída de quem não consegue ler. Sem ela, não há botão */
    onType?: () => void;
    typeLabel?: string;
    /** Abre os ajustes do aparelho. Só aparece em "blocked" */
    onSettings?: () => void;
    blockedTitle?: ReactNode;
    blockedText?: ReactNode;
};
export declare function CodeScanner(props: CodeScannerProps): JSX.Element;

// ---- WalletCard
export type WalletCardItem = {
    id: string; name: string; /** Só os quatro últimos números */ last4: string;
    /** "Crédito", "Débito" */
    kind?: string; holder?: string; /** "08/29" */ expires?: string;
    color?: "blue" | "green" | "purple" | "graphite" | "copper";
    /** A marca do cartão: um texto ou o seu desenho */
    brand?: ReactNode;
    /** Com `false`, sem chip: um cartão virtual */
    chip?: boolean;
    /** Sem `limit`, não há barra */
    bill?: { amount: number; limit?: number; note?: ReactNode; /** Sem ele, "Fatura atual" */ label?: string };
};
export type WalletCardProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange"> & {
    cards: readonly WalletCardItem[];
    /** Uma fila que passa de lado ou uma pilha */
    variant?: "queue" | "stack";
    /** O `id` do cartão da frente. Com ele, passe também `onChange` */
    value?: string;
    defaultValue?: string;
    onChange?: (id: string) => void;
    /** A moeda da fatura: "BRL", "USD" */
    currency: string;
    label?: string;
    /** O que vem embaixo de cada cartão, no lugar da fatura */
    detail?: (card: WalletCardItem) => ReactNode;
};
export declare function WalletCard(props: WalletCardProps): JSX.Element;

// ---- ShareChart
export type ShareChartProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "role" | "aria-label"> & {
    /** Da maior para a menor. Da quinta em diante, somam-se em "Outros" */
    parts: readonly { id: string; label: string; value: number; icon?: IconName | ReactElement; /** Sem ela, a cor segue a ordem */ color?: "purple" | "amber" | "teal" | "red" | "blue" | "green" | "orange" | "pink" | "cyan" }[];
    /** Um anel com a lista, blocos ou bolhas */
    variant?: "ring" | "blocks" | "bubbles";
    /** O `id` da parte em destaque */
    value?: string;
    /** Sem ele, começa na primeira */
    defaultValue?: string;
    /** "outros" é o que passou da quarta */
    onChange?: (id: string) => void;
    /** De que é o total: "Gastos de dezembro" */
    label: string;
    format?: (value: number) => string;
};
export declare function ShareChart(props: ShareChartProps): JSX.Element;

// ---- FlowChart
export type FlowChartPeriod = { id?: string; /** Curto, embaixo da barra: "Dez" */ label: string; /** Por extenso, na frase: "dezembro" */ name?: string; in: number; out: number; /** O que se tinha no começo. Sem ele, a conta vem dos períodos anteriores */ opening?: number };
export type FlowChartProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "role" | "aria-label"> & {
    /** De dois a seis, do mais antigo ao mais novo */
    periods: readonly FlowChartPeriod[];
    /** Barras lado a lado, uma para cada lado do zero, ou do que se tinha ao que ficou */
    variant?: "pairs" | "mirror" | "bridge";
    /** O `id` do período em destaque; sem `id`, o `label` */
    value?: string;
    /** Sem ele, começa no último */
    defaultValue?: string;
    onChange?: (id: string) => void;
    /** Em "bridge": o que se tinha antes do primeiro período */
    opening?: number;
    label: string;
    format?: (value: number) => string;
    /** Em "bridge": o número em cima da barra, bem curto */
    formatShort?: (value: number) => string;
};
export declare function FlowChart(props: FlowChartProps): JSX.Element;

// ---- ColorPicker
export type ColorPickerProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "role" | "aria-label"> & {
    /** A cor escrita: "#4BC87A" */
    value?: string;
    defaultValue?: string;
    /** Chamada enquanto se arrasta */
    onChange?: (color: string) => void;
    /** Para que serve: "Cor da categoria" */
    label?: string;
    /** O que aparece no meio, sobre a cor */
    icon?: IconName | ReactElement;
    disabled?: boolean;
};
export declare function ColorPicker(props: ColorPickerProps): JSX.Element;

// ---- Keypad
export type KeypadProps = Omit<ComponentPropsWithRef<"div">, "children" | "defaultValue" | "onChange" | "role" | "dir"> & {
    /** Os dígitos, como texto: "0482". Com ele, passe também `onChange` */
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** Quantos dígitos cabem. Sem ele, não há limite */
    length?: number;
    /** Chamada quando entra o último dígito. Precisa de `length` */
    onComplete?: (value: string) => void;
    /** As letras do telefone embaixo dos números */
    letters?: boolean;
    /** A tecla à esquerda do zero, por exemplo a biometria. Sem ela, o lugar fica vazio */
    action?: { /** Nome de um ícone do conjunto, ou um elemento */ icon: IconName | ReactElement; label: string; onClick: () => void };
    /** Apaga o teclado e ignora os toques, por exemplo enquanto o código é conferido */
    disabled?: boolean;
};
export declare function Keypad(props: KeypadProps): JSX.Element;

// ---- ScrollSelect
export type ScrollSelectProps = Omit<ComponentPropsWithRef<"input">, "type" | "size" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> & {
    /** O valor. Com ele, passe também `onChange` */
    value?: number;
    /** O valor inicial, quando a peça guarda o próprio valor. Sem ele, `min` */
    defaultValue?: number;
    /** Chamada a cada passo, também no meio do giro */
    onChange?: (value: number) => void;
    min?: number;
    max?: number;
    /** De quanto em quanto o valor anda */
    step?: number;
    /** O nome do que se ajusta, em uma ou duas palavras, sob o número. Sem ele, passe `aria-label` */
    label?: string;
    /** Escreve o valor no meio e nas pontas: (n) => n + "%". Sem ela, o formato do idioma em uso */
    format?: (value: number) => string;
    /** md 280 · sm 208 */
    size?: "sm" | "md";
};
export declare function ScrollSelect(props: ScrollSelectProps): JSX.Element;

// ---- ScrollRuler
export type ScrollRulerProps = Omit<ComponentPropsWithRef<"div">, "children" | "role"> & {
    /** A área que rola. A régua vai ao lado dela, com a mesma altura */
    target: RefObject<HTMLElement | null>;
    /** O que ela rola, para o leitor de tela: "Rolar a lista" */
    label: string;
    /** O que se lê ao lado do dedo, como a letra do item: recebe o ponto da lista, de 0 a 1 */
    tip?: (part: number) => string;
};
export declare function ScrollRuler(props: ScrollRulerProps): JSX.Element;

// ---- ArcSlider
export type ArcSliderProps = Omit<ComponentPropsWithRef<"input">, "type" | "size" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> & {
    /** O valor. Com ele, passe também `onChange` */
    value?: number;
    /** O valor inicial, quando a peça guarda o próprio valor. Sem ele, `min` */
    defaultValue?: number;
    /** Chamada a cada passo, também no meio do arrasto */
    onChange?: (value: number) => void;
    min?: number;
    max?: number;
    /** De quanto em quanto o valor anda */
    step?: number;
    /** O nome do que se ajusta, em uma ou duas palavras, sobre o número. Sem ele, passe `aria-label` */
    label?: string;
    /** Um ícone do conjunto, antes do nome */
    icon?: IconName;
    /** Uma linha curta sob o número */
    detail?: string;
    /** A unidade, menor, ao lado do número: "%", "min" */
    unit?: string;
    /** Escreve o número: (n) => n + "°". Sem ela, o formato do idioma em uso */
    format?: (value: number) => string;
    /** Desligado: o arco se recolhe, `offText` entra no lugar do número e o valor fica guardado */
    off?: boolean;
    /** O que se lê quando está desligado. Sem ele, "Desligado", no idioma em uso */
    offText?: string;
    /** md 280 · sm 208 */
    size?: "sm" | "md";
};
export declare function ArcSlider(props: ArcSliderProps): JSX.Element;

// ---- switch-clean
export type SwitchProps = Omit<ComponentPropsWithRef<"input">, "type" | "size" | "role"> & {
    /** Shown next to the switch; clicking it toggles */
    label?: ReactNode;
    /** A quiet second line under the label */
    description?: ReactNode;
    /** start: the switch before the text · end: after it, across the row – the settings look */
    placement?: "start" | "end";
    /** sm 16 · md 20 high */
    size?: "sm" | "md";
};
export declare function Switch({ label, description, placement, size, className, id, disabled, ref, "aria-describedby": describedBy, ...rest }: SwitchProps): JSX.Element;

// ---- tag-input-clean
export type TagInputProps = {
    /** The chips – makes it controlled */
    value?: string[];
    defaultValue?: string[];
    onChange?: (tags: string[]) => void;
    /** Shown above the field and tied to it */
    label?: ReactNode;
    /** A quiet line under the field – a message takes its place while there is one */
    hint?: ReactNode;
    /** Marks the field invalid and shows this under it */
    error?: ReactNode;
    /** "Optional" next to the label */
    optional?: boolean;
    placeholder?: string;
    /** Checks a value before it becomes a chip: true to accept, or a message that says what's wrong */
    validate?: (tag: string) => true | string;
    /** Cleans a value before it's checked, e.g. trims and lowercases an email (default: trim) */
    normalize?: (tag: string) => string;
    /** Also split on spaces – right for emails and single words, wrong for names with spaces */
    splitOnSpace?: boolean;
    /** At most this many chips */
    max?: number;
    /** A small circle with the first letter on every chip, e.g. for people */
    avatar?: boolean;
    disabled?: boolean;
    /** Sends the chips with a form, as one hidden input per chip */
    name?: string;
    id?: string;
    className?: string;
    "aria-label"?: string;
    ref?: Ref<HTMLInputElement>;
};
export declare function TagInput({ value, defaultValue, onChange, label, hint, error, optional, placeholder, validate, normalize, splitOnSpace, max, avatar, disabled, name, id, className, "aria-label": ariaLabel, ref, }: TagInputProps): JSX.Element;

// ---- text-area-clean
export type TextAreaProps = Omit<ComponentPropsWithRef<"textarea">, "rows"> & {
    /** Shown above the field and tied to it */
    label?: ReactNode;
    /** A quiet line under the field – the error takes its place while there is one */
    hint?: ReactNode;
    /** Marks the field invalid and shows this under it, in place of the hint */
    error?: ReactNode;
    /** "Optional" next to the label */
    optional?: boolean;
    /** Shows "120/2000" under the field; needs maxLength */
    counter?: boolean;
    /** Height when empty, in lines */
    minRows?: number;
    /** It grows with the text up to this many lines, then scrolls */
    maxRows?: number;
    /** A small button in the corner that gives the field more room (expandedRows) and back */
    expandable?: boolean;
    /** Lines while expanded */
    expandedRows?: number;
    /** Controls the expanded state from outside */
    expanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    /** ⌘/Ctrl+Enter – e.g. save or send without leaving the keyboard */
    onSubmitShortcut?: (value: string) => void;
    /** Extra class on the textarea itself; className goes on the wrapper */
    inputClassName?: string;
};
export declare function TextArea({ label, hint, error, optional, counter, minRows, maxRows, expandable, expandedRows, expanded: expandedProp, onExpandedChange, onSubmitShortcut, className, inputClassName, id, value, defaultValue, onChange, onKeyDown, disabled, readOnly, maxLength, ref, "aria-describedby": describedBy, ...rest }: TextAreaProps): JSX.Element;

// ---- text-field-clean
export type TextFieldProps = Omit<ComponentPropsWithRef<"input">, "size" | "prefix"> & {
    /** Um ícone do conjunto antes do texto, pelo nome – no lugar de `prefix` */
    prefixIcon?: IconName;
    /** Um ícone do conjunto depois do texto, pelo nome – no lugar de `suffix` */
    suffixIcon?: IconName;
    /** Shown above the field and tied to it */
    label?: ReactNode;
    /** A quiet line under the field – the error takes its place while there is one */
    hint?: ReactNode;
    /** Marks the field invalid and shows this under it, in place of the hint */
    error?: ReactNode;
    /** Text or an icon inside the field, before the value – e.g. "https://" or a search icon */
    prefix?: ReactNode;
    /** Text or an icon inside the field, after the value – e.g. ".acme.app" or "USD" */
    suffix?: ReactNode;
    /** sm 28 · md 32 · lg 36 high */
    size?: "sm" | "md" | "lg";
    /** "Optional" next to the label */
    optional?: boolean;
    /** A small × that empties the field while it has a value */
    clearable?: boolean;
    /** A copy button – for API keys, links and IDs, usually with readOnly */
    copyable?: boolean;
    /** Shows "12/40" under the field; needs maxLength */
    counter?: boolean;
    /** Called after the × emptied the field (onChange fires too) */
    onClear?: () => void;
    /** Extra class on the input itself; className goes on the wrapper */
    inputClassName?: string;
};
export declare function TextField({ label, hint, error, prefix, suffix, size, optional, clearable, copyable, counter, onClear, onKeyDown, className, inputClassName, id, type, value, defaultValue, onChange, disabled, readOnly, maxLength, ref, "aria-describedby": describedBy, ...rest }: TextFieldProps): JSX.Element;

// ---- toggle-group-clean
export type ToggleGroupItem<T extends string = string> = {
    value: T;
    label?: ReactNode;
    icon?: ReactNode;
    /** Accessible name and tooltip – needed when the item only shows an icon */
    ariaLabel?: string;
    disabled?: boolean;
};
type ToggleShared<T extends string> = {
    items: ToggleGroupItem<T>[];
    /** sm 24 · md 28 · lg 32 high – bigger on touch screens */
    size?: "sm" | "md" | "lg";
    /** "buttons" = separate chips with a hairline that wrap · "tray" = a compact light-gray track, pressed items raised */
    variant?: "buttons" | "tray";
    /** Disables every item */
    disabled?: boolean;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    className?: string;
};
export type ToggleGroupProps<T extends string = string> = ToggleShared<T> & ({
    /** Any number of items can be on */
    type?: "multiple";
    value?: T[];
    defaultValue?: T[];
    onChange?: (value: T[]) => void;
} | {
    /** At most one item is on; pressing it again turns it off (null) */
    type: "single";
    value?: T | null;
    defaultValue?: T | null;
    onChange?: (value: T | null) => void;
});
export declare function ToggleGroup<T extends string = string>(props: ToggleGroupProps<T>): JSX.Element;

// ---- tooltip-clean
export type TooltipProps = {
    /** The label – a few words; it wraps at about 240px. Empty or null: only the child is rendered */
    content: ReactNode;
    /** A keyboard shortcut shown after the label, e.g. "⌘K" */
    shortcut?: string;
    /** Exactly one element that takes a ref and focus – a button, a link, an Icon Button */
    children: ReactElement;
    /** Where it shows; it flips to the other side when there is no room */
    side?: "top" | "bottom" | "left" | "right";
    /** Which edges line up: start · center · end (start is the left, or the right in RTL) */
    align?: "start" | "center" | "end";
    /** Gap to the trigger in px */
    offset?: number;
    /** How long the pointer rests on the trigger before it shows, in ms – keyboard focus shows it at once */
    delay?: number;
    /** Never shows it, e.g. when a label is not cut off */
    disabled?: boolean;
    /** Controls it from outside (with onOpenChange); leave it out and it opens on its own */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** A class for the label */
    className?: string;
};
export declare function Tooltip({ content, shortcut, children, side, align, offset, delay, disabled, open: openProp, onOpenChange, className, }: TooltipProps): JSX.Element;

// ---- tree-view-clean
export type TreeNode = {
    /** Unique in the whole tree */
    id: string;
    /** The name – one line, long ones end in … with the full name on hover; also what typing jumps to */
    label: string;
    /** A glyph before the name, e.g. a folder or file icon (16px) */
    icon?: ReactNode;
    /** A glyph for while the branch is open, e.g. an open folder – falls back to icon */
    openIcon?: ReactNode;
    /** Quiet text at the end of the row, e.g. a count or a size */
    meta?: ReactNode;
    disabled?: boolean;
    /** Its children – any list (even an empty one) makes it a branch that opens and closes */
    children?: TreeNode[];
};
export type TreeViewProps = {
    items: TreeNode[];
    /** Controlled: the ids of the open branches */
    expanded?: string[];
    /** Uncontrolled: the branches open at the start */
    defaultExpanded?: string[];
    onExpandedChange?: (expanded: string[]) => void;
    /** Controlled: the id of the selected row, or null for none */
    selected?: string | null;
    /** Uncontrolled: the row selected at the start */
    defaultSelected?: string | null;
    /** A row was picked – by a click, Enter or Space */
    onSelect?: (id: string, node: TreeNode) => void;
    /** Thin vertical lines that show each level – on by default */
    guides?: boolean;
    /** Shown inside an open branch without children */
    emptyText?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    className?: string;
};
export declare function TreeView({ items, expanded: expandedProp, defaultExpanded, onExpandedChange, selected: selectedProp, defaultSelected, onSelect, guides, emptyText, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, className, }: TreeViewProps): JSX.Element;

// ---- TrendChart
/** Um número ao longo do tempo. */
export type TrendChartProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "role" | "aria-label"> & {
  /** Nome para leitor de tela. Não aparece na tela. */
  label: string;
  /** Um por ponto, do mais antigo ao mais novo: "jan", "fev". */
  labels: readonly string[];
  /** A série atual, na ordem de `labels`. `null` é um valor que falta: a linha se interrompe. */
  current: readonly (number | null | undefined)[];
  /** A série do período anterior, tracejada. */
  previous?: readonly (number | null | undefined)[] | undefined;
  /** Nome da série atual. Padrão: "Atual", no idioma em uso */
  currentLabel?: string;
  /** Nome da série anterior. Padrão: "Anterior", no idioma em uso */
  previousLabel?: string;
  /** Unidade dos valores: "pontos". Com "%", o sinal segue o idioma e aparece também no eixo. */
  unit?: string;
  /** Altura do desenho em px, sem a legenda e as datas. Padrão: 200, ou 48 com `compact` */
  height?: number;
  /** Miniatura: só a linha. */
  compact?: boolean;
  /** Índice do ponto que já começa destacado. */
  initialPoint?: number;
};
export declare function TrendChart(props: TrendChartProps): JSX.Element;

// ---- Blipen UI
/** Nome de um ícone do conjunto da Blipen UI. */
export type IconName = "search" | "scan" | "fill" | "key" | "lock" | "card" | "note" | "identity" | "person" | "passkey" | "terminal" | "ship" | "snake" | "mic" | "volume" | "volume-off" | "copy" | "eye" | "eye-off" | "refresh" | "star" | "shield" | "plus" | "chevron-down" | "back" | "settings" | "vault" | "open" | "alert" | "check" | "backspace" | "x" | "minus" | "square" | "fingerprint" | "face" | "share" | "edit" | "all" | "wand" | "archive" | "trash" | "tag" | "people" | "history" | "link" | "globe" | "download" | "device" | "bolt" | "more" | "clip" | "arrow-right" | "bell" | "pin" | "camera" | "sun" | "moon" | "phone" | "phone-off" | "heart" | "comment" | "reply" | "grip" | "clock" | "send";
/** `icon` de Button, IconButton, Badge e EmptyState aceita também um IconName, ou "blipen" para o símbolo da marca; TextField ganha `prefixIcon` e `suffixIcon`. */
/** Os nomes do conjunto, na ordem do arquivo. */
export declare const iconNames: readonly IconName[];
export type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "name" | "children"> & { name: IconName; size?: number };
export declare function Icon(props: IconProps): JSX.Element;
export type BlipenMarkProps = Omit<ComponentPropsWithoutRef<"svg">, "children"> & { /** Altura em px */ size?: number };
export declare function BlipenMark(props: BlipenMarkProps): JSX.Element;
export type ItemMarkProps = { initial?: string; icon?: IconName; /** Ícone do site */ src?: string; /** O ícone some no fundo escuro ("dark") ou no claro ("light"): nesse tema, ganha uma placa */ srcTone?: "dark" | "light"; /** A imagem que a pessoa escolheu para o item. Enche o círculo e vale mais que o resto */ picture?: string; size?: "sm" | "md" | "lg" };
export declare function ItemMark(props: ItemMarkProps): JSX.Element;
export type TabItemProps = { icon: IconName | ReactElement; label: ReactNode; current?: boolean; /** Contagem sobre o ícone */ badge?: number | string } & Omit<ComponentPropsWithoutRef<"button">, "children" | "type">;
/** Uma aba da barra de baixo do app mobile. */
export declare function TabItem(props: TabItemProps): JSX.Element;
export type NavItemProps = Omit<ComponentPropsWithoutRef<"a">, "children"> & { icon?: IconName; count?: number | string; current?: boolean } & ({ label: ReactNode; children?: never } | { label?: undefined; /** No lugar de `label` */ children: ReactNode });
export declare function NavItem(props: NavItemProps): JSX.Element;
export type FieldChoiceOption = { label: string; value: string; /** O tipo do campo, ou "note" para texto longo */ kind?: "text" | "secret" | "code" | "link" | "note"; /** O texto do botão */ action: string };
/** O mostrador. Com `value` é um medidor (uma nota); sem, é o botão da digital. */
export type DialProps = {
  /** Medidor: o valor. Sem ele, o mostrador é um botão. */
  value?: number;
  max?: number;
  /** Medidor: a linha sob o número, como "de 100". */
  caption?: ReactNode;
  /** Botão: parado (o arco anda devagar), lendo (gira depressa) ou aberto (o arco fecha e o ícone vira um certo). */
  state?: "idle" | "reading" | "done";
  /** Padrão: "fingerprint". Em aparelho sem biometria, "lock": tocar leva ao campo da senha. */
  icon?: IconName;
  /** Nome para leitor de tela. Obrigatório no botão. */
  label?: string;
  onClick?: () => void;
};
export declare function Dial(props: DialProps): JSX.Element;
/** O botão redondo de seguir, par do mostrador: um arco gira em volta enquanto confirma, fecha e se recolhe. */
export type NextButtonProps = { state?: "idle" | "reading" | "done"; icon?: IconName; label: string; onClick?: () => void };
export declare function NextButton(props: NextButtonProps): JSX.Element;
/** O mostrador de uma permissão: o ícone acorda quando ela é dada. Só desenho; o estado em palavras fica ao lado. */
export type PermissionDialProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  /** Padrão: "bell". "bell", "pin" e "camera" têm movimento próprio; os outros crescem */
  icon?: IconName;
  /** A permissão foi dada */
  on?: boolean;
  /** O pedido foi negado: o ícone se cala e fica riscado. Com `on`, vale o `on` */
  denied?: boolean;
  /** Um número pequeno ao lado do ícone, à vista quando está ligado */
  count?: number;
  /** Acabou: o traço fecha o círculo e o ícone vira um certo */
  done?: boolean;
};
export declare function PermissionDial(props: PermissionDialProps): JSX.Element;
/** Uma permissão, com o estado em palavras e a chave. */
export type PermissionRowProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "onChange"> & {
  icon?: IconName;
  /** O nome dela: "Notificações" */
  label: ReactNode;
  allowed?: boolean;
  /** O aparelho está perguntando à pessoa: a chave espera a resposta */
  busy?: boolean;
  disabled?: boolean;
  /** No lugar de "Permitido" */
  allowedText?: string;
  /** No lugar de "Não permitido" */
  notAllowedText?: string;
  onChange?: (allowed: boolean) => void;
};
export declare function PermissionRow(props: PermissionRowProps): JSX.Element;
/** Em que etapa a pessoa está, em pontos. */
export type StepDotsProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & { /** Começa em 1 */ step?: number; total: number };
export declare function StepDots(props: StepDotsProps): JSX.Element;
export type PermissionStep = {
  id: string;
  icon: IconName;
  /** O que a pessoa ganha: "Fique por dentro" */
  title: string;
  /** Por que o app pede, em uma ou duas linhas */
  text?: ReactNode;
  /** O nome da permissão: "Notificações" */
  label: string;
  /** O número ao lado do ícone, quando permitida */
  count?: number;
};
/** Pede as permissões uma a uma e termina com o resumo. */
export type PermissionFlowProps = {
  steps: readonly PermissionStep[];
  /** Os ids já permitidos. Com ele, quem usa a peça guarda o estado */
  granted?: readonly string[];
  defaultGranted?: readonly string[];
  /** A etapa em que começa, a partir de 1. Uma a mais que o total abre no resumo */
  defaultStep?: number;
  onChange?: (granted: string[]) => void;
  /** Faz o pedido ao aparelho. A chave só liga se a resposta for true; senão, o ícone fica riscado. Sem ele, liga na hora */
  onRequest?: (id: string) => boolean | Promise<boolean>;
  /** Mostra "Pular", que sai do fluxo */
  onSkip?: (granted: readonly string[]) => void;
  /** O botão do resumo. Sem ele, o resumo não tem botão */
  onDone?: (granted: readonly string[]) => void;
  /** No lugar de "Tudo pronto" */
  doneTitle?: string;
  doneText?: ReactNode;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
};
export declare function PermissionFlow(props: PermissionFlowProps): JSX.Element;
/** Troca entre claro e escuro. */
export type ThemeSwitchProps = { theme?: "light" | "dark"; label: string; /** O ícone de um tema especial ligado. A chave fica ligada e serve para desligá-lo */ egg?: string; onChange?: (theme: "light" | "dark") => void };
export declare function ThemeSwitch(props: ThemeSwitchProps): JSX.Element;
/** Quanto já foi de uma tarefa. */
export type ProgressBarProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "role"> & {
  /** De 0 a `max`. Sem valor, a barra espera: um trecho corre pelo sulco. */
  value?: number | null;
  /** Padrão: 100 */
  max?: number;
  label?: ReactNode;
  /** Troca a porcentagem: "Passo 2 de 5". É também o que o leitor de tela ouve. */
  valueText?: string;
  /** Mostra o valor à direita do rótulo. Padrão: true */
  showValue?: boolean;
  /** Uma linha embaixo da barra. */
  hint?: ReactNode;
  /** Nome para leitor de tela. Obrigatório sem `label`. */
  "aria-label"?: string;
  className?: string;
};
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
/** Os textos do jogo no idioma em uso: `asteroids`, em site.textos.js. */
export type LoosePiecesText = { jogo: string; jogar: string; continuar: string; novo: string; deNovo: string; pausar: string; pausado: string; fim: string; novoRecorde: string; menu: string; fechar: string; som: string; nome: string; /** Com `{n}` */ fase: string; fases: string; /** Os nomes das dez fases */ nomes: string[]; bloqueada: string; pontos: string; recorde: string; melhores: string; vidas: string; girar: string; acelerar: string; atirar: string; espaco: string; escolha: string; habilidades: string; /** Com `{n}` */ nivel: string; poderes: Record<"triplo" | "lento" | "fura" | "onda" | "escudo", string>; /** Nome e o que faz */ fixas: Record<"cadencia" | "propulsor" | "blindagem" | "alcance" | "vida" | "sorte", string[]> };
/** Troca o tema com o círculo que cresce de `origin` (sem ele, do que está com o foco). `null` quando quem troca é o sistema: os temas se fundem. */
export declare function trocaTema(change: () => void, origin?: Element | null): void;
// ---- Idiomas
/** Códigos dos idiomas que vêm no pacote; addMessages acrescenta outros. */
export type LocaleTag = "pt-BR" | "en" | "es" | "fr" | "de" | "it" | (string & {});
export type LocaleRootProps = Omit<ComponentPropsWithoutRef<"div">, "lang" | "dir"> & { /** "pt-BR", "en", "es", "fr", "de", "it" ou um código regional como "es-MX" */ locale?: LocaleTag; children?: ReactNode };
/** Fixa o idioma da tela: põe lang e dir no invólucro e remonta o conteúdo quando o idioma muda. */
export declare function LocaleRoot(props: LocaleRootProps): JSX.Element;
/** Troca o idioma da página; devolve o idioma em uso. */
export declare function setLocale(tag: LocaleTag): string;
export declare function getLocale(): string;
export declare function getLocales(): string[];
/** O idioma em uso, como estado. */
export declare function useLocale(): string;
/** O idioma disponível mais próximo de um código; null se não houver. */
export declare function matchLocale(tag: string): string | null;
export declare function isRtl(tag?: string): boolean;
/** O texto de uma chave. vars.count escolhe o plural; {nome} é trocado pelo valor. */
export declare function t(key: string, vars?: Record<string, string | number>): string;
/** Acrescenta ou corrige textos de um idioma; keys traduz nomes de tecla. */
export declare function addMessages(tag: string, messages: Record<string, string | { one?: string; other: string }>, keys?: Record<string, string>): void;
export declare function formatNumber(n: number, options?: Intl.NumberFormatOptions): string;
