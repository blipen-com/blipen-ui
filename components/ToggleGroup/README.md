Opções que ligam e desligam lado a lado.

É o item real do affectUI (`toggle-group-clean`), no Relevo: `ToggleGroup`: `items`, `type` ("multiple" ou "single"), `variant` ("buttons" ou "tray"), `size`, `value`, `onChange`.

Você fornece os itens e um `aria-label`.

- Ligado afunda e fica laranja; desligado sobe.
- `tray` com `type="single"`: a peça levantada desliza até a opção tocada, e recolhe se nada ficar ligado.
- Escolha única e obrigatória: use `SegmentedControl`.
