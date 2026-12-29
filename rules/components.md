# Components

**English** · [Português](components.pt-BR.md)

**In one sentence:** The 96 components. Focus, errors and progress work the same in all of them.

<!-- table:components -->
| For | Components |
| --- | --- |
| Buttons | [`Button`](../components/Button/), [`IconButton`](../components/IconButton/), [`ActionButton`](../components/ActionButton/), [`HoldButton`](../components/HoldButton/) |
| Fields | [`TextField`](../components/TextField/), [`TextArea`](../components/TextArea/), [`NumberInput`](../components/NumberInput/), [`AmountField`](../components/AmountField/), [`OtpInput`](../components/OtpInput/), [`TagInput`](../components/TagInput/), [`Keypad`](../components/Keypad/), [`AskBar`](../components/AskBar/), [`Conversation`](../components/Conversation/), [`CodeScanner`](../components/CodeScanner/), [`FormField`](../components/FormField/) |
| Choices | [`Checkbox`](../components/Checkbox/), [`Switch`](../components/Switch/), [`SegmentedControl`](../components/SegmentedControl/), [`ToggleGroup`](../components/ToggleGroup/), [`Select`](../components/Select/), [`PersonPicker`](../components/PersonPicker/), [`ScrollSelect`](../components/ScrollSelect/), [`ArcSlider`](../components/ArcSlider/), [`Calendar`](../components/Calendar/), [`PeriodPicker`](../components/PeriodPicker/), [`TimeRange`](../components/TimeRange/), [`ReorderList`](../components/ReorderList/), [`ColorPicker`](../components/ColorPicker/), [`ThemeSwitch`](../components/ThemeSwitch/) |
| Files | [`Dropzone`](../components/Dropzone/), [`FileItem`](../components/FileItem/), [`FileUpload`](../components/FileUpload/) |
| Status | [`Badge`](../components/Badge/), [`Spinner`](../components/Spinner/), [`Skeleton`](../components/Skeleton/), [`Loading`](../components/Loading/), [`EmptyState`](../components/EmptyState/), [`Notice`](../components/Notice/), [`NotificationStack`](../components/NotificationStack/), [`Receipt`](../components/Receipt/), [`SendFlight`](../components/SendFlight/), [`ProgressBar`](../components/ProgressBar/), [`ProgressTracker`](../components/ProgressTracker/), [`StepDots`](../components/StepDots/), [`Dial`](../components/Dial/), [`VoiceDial`](../components/VoiceDial/), [`VoiceBar`](../components/VoiceBar/), [`CallPanel`](../components/CallPanel/), [`TimedRequest`](../components/TimedRequest/) |
| Numbers and plans | [`StatCard`](../components/StatCard/), [`TrendChart`](../components/TrendChart/), [`GoalGauge`](../components/GoalGauge/), [`RankBars`](../components/RankBars/), [`StageFunnel`](../components/StageFunnel/), [`ShareChart`](../components/ShareChart/), [`FlowChart`](../components/FlowChart/), [`WalletCard`](../components/WalletCard/), [`PricingTable`](../components/PricingTable/), [`FeatureGrid`](../components/FeatureGrid/), [`DayStrip`](../components/DayStrip/) |
| Overlays | [`Dialog`](../components/Dialog/), [`AlertDialog`](../components/AlertDialog/), [`StepDialog`](../components/StepDialog/), [`DropdownMenu`](../components/DropdownMenu/), [`Popover`](../components/Popover/), [`Tooltip`](../components/Tooltip/) |
| Navigation | [`NavItem`](../components/NavItem/), [`TabItem`](../components/TabItem/), [`DockBar`](../components/DockBar/), [`TreeView`](../components/TreeView/), [`Breadcrumb`](../components/Breadcrumb/) |
| Structure | [`Card`](../components/Card/), [`CardHeader`](../components/CardHeader/), [`CardContent`](../components/CardContent/), [`CardFooter`](../components/CardFooter/), [`PostCard`](../components/PostCard/), [`RowActions`](../components/RowActions/), [`DayList`](../components/DayList/), [`LoadMore`](../components/LoadMore/), [`Separator`](../components/Separator/), [`ScrollArea`](../components/ScrollArea/), [`Avatar`](../components/Avatar/), [`AvatarGroup`](../components/AvatarGroup/), [`Kbd`](../components/Kbd/), [`CodeBlock`](../components/CodeBlock/), [`QrCode`](../components/QrCode/) |
| Permissions | [`PermissionDial`](../components/PermissionDial/), [`PermissionRow`](../components/PermissionRow/), [`PermissionFlow`](../components/PermissionFlow/) |
| Sites | [`WaterSurface`](../components/WaterSurface/), [`ReliefText`](../components/ReliefText/), [`LitText`](../components/LitText/) |
| Base | [`Icon`](../components/Icon/), [`ItemMark`](../components/ItemMark/), [`BlipenMark`](../components/BlipenMark/), [`LocaleRoot`](../components/LocaleRoot/) |
<!-- /table -->

Each folder has the documentation, in Portuguese for now, and the preview of the component.

## What applies to all of them

- **A button does not sit on a button.** If the whole piece can be pressed (a list row) and there is also an action (fill in), the two stay side by side, each loose on the base, 12px apart. Inside the piece there is only text, badges and codes.
- **Focus:** a text field in use gets no outline and no darker shadow: it sinks a little, in the same tone (`shadow-inset-focus`), with an orange cursor and icon. For people using the keyboard, buttons and rows have a `focus-width` ring in `color-focus`, neutral, 2px outside (inside on list rows); with the mouse or touch it does not appear, not even when a window opens and moves focus to the first button. Menus and option lists have no ring: the row in use rises in relief, with the mouse and with the keyboard.
- Everything you do with the mouse you can do with the keyboard: `↑` `↓` move through the list, `↵` opens or fills in, `Esc` closes.
- **An error opens a drawer.** The field with the error becomes the lid (`shadow-lid`) of a drawer sunk in `color-danger-soft`, with the icon and the message in `color-danger` inside. The drawer slides down under the field, which stays in place, and closes when the value is right. It is the same in every field, in the checkbox and in the code input. No loose red text under the field. The message says what to do.
- **One progress line.** Straight or round: a thin orange line running inside a wider groove. At rest the line is flat and a single color, even with the circle full. Only while it moves does it get a gradient, from full orange to half strength, which runs along it and vanishes when it settles. It is the only gradient in the system: buttons and surfaces are always flat. When the value changes, the tip starts slowly, shoots forward and settles in 0.7 seconds. On sign-in, the arc moves slowly around the dial, spins fast while it confirms and closes the circle when it opens.
- **What you turn has ticks around it** (`ScrollSelect`). The tick ahead of the mark is a groove, the one it has passed rises, and only the one at the mark is orange. While it turns, an orange trail follows and fades. The serrated edge and the mark turn; the light and the shadows stay still. It is choosing a value, not progress. The exception is voice (`VoiceDial`): there the ticks are the sound, and nothing turns.
- **An amount you adjust fills an arc** (`ArcSlider`). The usual orange line runs in the groove around the button, up to the knob you drag. The ticks outside light up behind it, stronger near the value, and the one at the value is longer. The number rolls up when it increases and down when it decreases. When off, the arc withdraws and nothing stays orange.
- **Several bars together, one orange** (`RankBars`, `StageFunnel`). Orange marks what matters: the first in a ranking, the last stage of a funnel. The others are `color-muted`. The bar that calls for attention is not painted: a sentence below says what happened.
- **A request shows first what it will change** (`AskBar`). The list comes with the value before and after, and nothing happens until the person applies it. Afterwards, there is a way back.
- **In a conversation, the relief says who spoke** (`Conversation`). What the person said sits in the groove, on the right; the answer, raised, on the left. No bubble is colored.
- **The button becomes the answer** (`ActionButton`). An action you do once ends where it began: the button sinks, says how things are now and opens Undo beside it. Do not use a notice for that.
- **A notice is a groove in the tone of the state** (`Notice`). The icon and the sentence take the color of the state, and the neutral one has no color. Buttons rise from the groove, in the same tone. A confirmation is `color-success`, never `color-warning`.
- **The rest of a list comes when the person asks** (`LoadMore`). The count says how much is on screen, and the button fetches the next part. The rows stay where they are, and a failure shows right there, next to the button that tries again.
- **What cannot be undone is held to the end** (`HoldButton`). The knob runs in the groove, with the usual line behind it, and letting go early takes everything back. A short tap explains the gesture, and screen reader users tap twice. At most one per screen, and deleting stays in `AlertDialog`.
- **The amount says how much is left** (`AmountField`). The number is the largest text on the screen, the line shows the part of the balance it uses, and the sentence below says what remains.
- **The receipt is a slip of paper** (`Receipt`). It comes out of the slot once, with the status written in its own color. It is the only component with a perforated edge, and the only one with the color of what floats without floating.
- **The thread takes the amount** (`SendFlight`). It is the orange line outside the groove, and it exists only while it moves: it links the amount to whoever receives it and winds back. Only after the sending has worked.
- **On a site, the base itself moves** (`WaterSurface`). The waves are only light and shade, with no color, and the text stays away from their center. One per view, at the opening or at the end of the page, and never on a work screen.
- **The name in relief closes the page** (`ReliefText`). It has the color of the base, and only the light shows it: it is decoration, and the name is also written in plain text.
- **The sentence lights up as the page scrolls** (`LitText`). One per page. An unlit word is also above 4.5:1.
- **What is only shown sits in the groove, or loose on the base** (`FeatureGrid`, `DayStrip`). Relief is only for what you touch.
- **Where you drop, only the groove.** The area that receives files is a groove, like a field, with no dashed line and no border. With a file nearby it sinks a little more (`shadow-inset-focus`) and the icon of the round button turns orange; with the file over it, the text changes too.
- **The bar grows** (`DockBar`). What the + button offers opens inside the tab bar, on the same surface, not in a menu next to it. The groove slides to the tapped option before the bar closes.
- **What was deleted becomes the answer, with Undo** (`RowActions`, `PostCard`). The row sinks where it was, says what happened, and an orange line shows the time left. Only then does the deletion happen.
- **A gesture is never the only way** (`RowActions`, `ReorderList`). Whatever swiping, holding or dragging does can also be done with the keyboard and with a screen reader.
- **What is selected in a chart gets the full color** (`ShareChart`, `FlowChart`). The other parts keep a tint of their own color. The name and value are always written.
- **A range has two ends** (`TimeRange`). Each one moves on its own, the middle moves both, and the ticks light up only inside it.
- **The dial** (`Dial`) is the signature of the system: at most one per screen, on the main gesture of the product.
- **Voice has a drop** (`VoiceDial`). At rest it is gray. While the assistant listens or speaks, the drop is orange, and it and the ticks around it follow the volume; while it thinks, an orange tail runs along the ticks. The name of the state is always written below, with the words. It counts as the dial of the screen: only one, and not next to a `ScrollSelect`. When voice is not the center of the screen, use the strip (`VoiceBar`), where the sound runs through bars.
- **The icon of a permission wakes up** (`PermissionDial`) when it is granted: it goes from `color-muted` to `color-accent` with a movement of its own (the bell rings, the pin drops, the camera fires) and an orange light behind it, which vanishes when it stops. When denied, it is the reverse: it goes quiet, in gray, and a line crosses it out and stays; never in red, because saying no is not an error. At rest the disc is flat, like any button. It counts as the dial of the screen: only one.

## Page patterns

Two patterns use classes only, with components inside:

- **Choice grid** (`.ob-choices` with `.ob-choice`): each option is a button with the mark of its type and its name. With `.ob-choices--lista`, one below the other, and only the list scrolls when there are many. An option that cannot be chosen now is flat, with `aria-disabled="true"`, the name and mark in `--color-muted` and the reason on the second line; it still receives focus.
- **Settings** (`.ob-settings`): sections on the left (`.ob-settings__nav`, with `NavItem`) and cards on the right. Each row is `.ob-setrow`: the text in `.ob-setrow__text` (the name and, below it, the explanation in `small`) and the control in `.ob-setrow__end`. The text is at least 10 times the font size wide (140 at the normal size), or as wide as its longest word if that is more; when it does not fit, the buttons drop whole, to the end of the row, at the normal size too. A visible secret goes below, in `.ob-setrow__segredo`, across the row, with copy beside it; the copied notice goes in `.ob-setrow__nota`. A switch takes the whole row, with `placement="end"`.

---

[Blipen UI](../README.md) · Previous: [Writing and languages](writing.md)
