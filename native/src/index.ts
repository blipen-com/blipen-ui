// O ponto de entrada único. Para trazer uma peça só: `blipen-ui/pecas/Button`.
export { BlipenUI, type BlipenUIProps } from './base/BlipenUI';
export { Base, useBase, useCorAnimada, useTema, type Preferencia } from './base/tema';
export { type FuncoesDoApp } from './base/funcoes';
export { anima, useQuieto, type Movimento } from './base/movimento';
export { pecas } from './base/pecas';
export { tokens, type NomeDaCor, type NomeDaSombra, type Tema } from './base/tokens';
export { type NomeDoIcone } from './base/icones';
export { type Origem } from './base/trocaTema';

export { addMessages, formatNumber, getLocale, getLocales, isRtl, keyName, matchLocale, setLocale, t, useLocale, useTextos, type LocaleTag } from './idiomas/i18n';

// O que as peças usam por dentro, para o app montar as telas dele com o mesmo material.
export { AtrasDoVeu, useAoAlcance, type AtrasDoVeuProps } from './interno/AtrasDoVeu';
export { Folha, type FolhaProps } from './interno/Folha';
export { FundoDoCampo, Gaveta, gavetaDoCampo } from './interno/Gaveta';
export { Relevo, type Sombra } from './interno/Relevo';
export { RelevoParado } from './interno/RelevoParado';
export { CamadaDeCima, useCamadaDeCima } from './interno/Sobreposta';
export { Tela, type TelaProps } from './interno/Tela';
export { Texto, TextoEquilibrado, TextoParado, type Medidas } from './interno/Texto';
export { TituloDoTopo, Topo, useTopo, type EstadoDoTopo } from './interno/Topo';
export { Toque } from './interno/Toque';
export { useCampoAVista } from './interno/useCampoAVista';

export { ActionButton, type ActionButtonProps } from './pecas/ActionButton';
export { Avatar, type AvatarProps, type AvatarSize } from './pecas/Avatar';
export { Badge, type BadgeProps, type BadgeTone } from './pecas/Badge';
export { BlipenMark, type BlipenMarkProps } from './pecas/BlipenMark';
export { Button, type ButtonProps, type ButtonVariant } from './pecas/Button';
export { Calendar, type CalendarEvent, type CalendarProps } from './pecas/Calendar';
export { Checkbox, type CheckboxProps } from './pecas/Checkbox';
export { Conversation, type ConversationMessage, type ConversationProps } from './pecas/Conversation';
export { DayStrip, type DayStripItem, type DayStripProps } from './pecas/DayStrip';
export { Dial, type DialProps } from './pecas/Dial';
export { EmptyState, type EmptyStateProps } from './pecas/EmptyState';
export { FeatureGrid, type FeatureGridItem, type FeatureGridProps } from './pecas/FeatureGrid';
export { FormField, type FormFieldControlProps, type FormFieldProps } from './pecas/FormField';
export { Icon, iconNames, IconParado, type IconProps } from './pecas/Icon';
export { IconButton, type IconButtonProps } from './pecas/IconButton';
export { ItemMark, type ItemMarkProps } from './pecas/ItemMark';
export { LocaleRoot, type LocaleRootProps } from './pecas/LocaleRoot';
export { Acoes, NavItem, type NavItemProps } from './pecas/NavItem';
export { OtpInput, type OtpInputProps } from './pecas/OtpInput';
export { ProgressBar, type ProgressBarProps } from './pecas/ProgressBar';
export { ScrollSelect, type ScrollSelectProps } from './pecas/ScrollSelect';
export { SegmentedControl, type SegmentedControlProps, type SegmentedOption } from './pecas/SegmentedControl';
export { Select, type SelectOption, type SelectProps } from './pecas/Select';
export { Separator, type SeparatorProps } from './pecas/Separator';
export { Spinner, type SpinnerProps } from './pecas/Spinner';
export { StepDialog, type StepDialogProps } from './pecas/StepDialog';
export { Switch, type SwitchProps } from './pecas/Switch';
export { Abas, ALTURA_DA_BARRA, TabBar, TabItem, useAbas, type TabBarProps, type TabItemProps } from './pecas/TabItem';
export { TagInput, type TagInputProps } from './pecas/TagInput';
export { TextArea, type TextAreaProps } from './pecas/TextArea';
export { alturaDoCampo, TextField, type TextFieldProps } from './pecas/TextField';
export { ThemeSwitch, type ThemeSwitchProps } from './pecas/ThemeSwitch';
export { VoiceBar, type VoiceBarProps } from './pecas/VoiceBar';
export { VoiceDial, type VoiceDialProps, type VoiceDialState } from './pecas/VoiceDial';
