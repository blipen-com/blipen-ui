# Avisos de terceiros

A Blipen UI inclui o material abaixo, cada um sob a própria licença. A Commons Clause da `LICENSE` não se aplica a ele. Estes avisos acompanham o código e o pacote.

## affectUI

- Projeto: https://github.com/flohoeller/affectui
- Licença: MIT
- Mudanças: os arquivos de `src/itens/` são os originais, sem edição. Na montagem, os textos fixos são trocados pelos do idioma em uso (`build/i18n-patch.mjs`) e o visual é ajustado por `css/blipen-ui.css`.

Arquivos:

- `src/itens/avatar-clean.tsx` → `dist/itens/avatar.mjs`
- `src/itens/badge-clean.tsx` → `dist/itens/badge.mjs`
- `src/itens/breadcrumb-clean.tsx` → `dist/itens/breadcrumb.mjs`
- `src/itens/button-clean.tsx` → `dist/itens/button.mjs`
- `src/itens/card-clean.tsx` → `dist/itens/card.mjs`
- `src/itens/checkbox-clean.tsx` → `dist/itens/checkbox.mjs`
- `src/itens/code-block-clean.tsx` → `dist/itens/code-block.mjs`
- `src/itens/dialog-clean.tsx` → `dist/itens/dialog.mjs`
- `src/itens/dropdown-menu-clean.tsx` → `dist/itens/dropdown-menu.mjs`
- `src/itens/empty-state-clean.tsx` → `dist/itens/empty-state.mjs`
- `src/itens/form-field-clean.tsx` → `dist/itens/form-field.mjs`
- `src/itens/icon-button-clean.tsx` → `dist/itens/icon-button.mjs`
- `src/itens/kbd-clean.tsx` → `dist/itens/kbd.mjs`
- `src/itens/notification-stack-clean.tsx` → `dist/itens/notification-stack.mjs`
- `src/itens/number-input-clean.tsx` → `dist/itens/number-input.mjs`
- `src/itens/otp-input-clean.tsx` → `dist/itens/otp-input.mjs`
- `src/itens/popover-clean.tsx` → `dist/itens/popover.mjs`
- `src/itens/progress-tracker-clean.tsx` → `dist/itens/progress-tracker.mjs`
- `src/itens/scroll-area-clean.tsx` → `dist/itens/scroll-area.mjs`
- `src/itens/segmented-control-clean.tsx` → `dist/itens/segmented-control.mjs`
- `src/itens/separator-clean.tsx` → `dist/itens/separator.mjs`
- `src/itens/skeleton-clean.tsx` → `dist/itens/skeleton.mjs`
- `src/itens/switch-clean.tsx` → `dist/itens/switch.mjs`
- `src/itens/tag-input-clean.tsx` → `dist/itens/tag-input.mjs`
- `src/itens/text-area-clean.tsx` → `dist/itens/text-area.mjs`
- `src/itens/text-field-clean.tsx` → `dist/itens/text-field.mjs`
- `src/itens/toggle-group-clean.tsx` → `dist/itens/toggle-group.mjs`
- `src/itens/tooltip-clean.tsx` → `dist/itens/tooltip.mjs`
- `src/itens/tree-view-clean.tsx` → `dist/itens/tree-view.mjs`

Também se apoiam nele: `src/select.jsx` segue as propriedades do item `select`, e `types/index.d.ts` traz os tipos dos itens. A montagem para página solta (`dist/blipen-ui.js`, só no repositório) inclui os mesmos itens.

```text
MIT License

Copyright (c) 2026 Florian Höller (adfects)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Hugeicons Free

- Projeto: https://hugeicons.com
- Licença: MIT
- Onde: alguns ícones desenhados dentro dos itens da affectUI (como em `avatar`, `breadcrumb`, `dialog`, `dropdown-menu`, `empty-state`, `number-input` e `text-area`), indicados em comentário nos arquivos de `src/itens/`. Os ícones de `src/icons.jsx` são da Blipen UI.

```text
MIT License

Copyright (c) 2025 Hugeicons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Inter

- Projeto: https://github.com/rsms/inter, no formato distribuído por `@fontsource-variable/inter`
- Licença: SIL Open Font License 1.1
- Arquivo: `fonts/inter-latin-wght-normal.woff2` → `dist/fonts/inter-latin-wght-normal.woff2`
- Também em `native/fonts/`: um arquivo por peso, gerado da mesma fonte por `native/scripts/fontes.mjs`

```text
Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) Inter-Italic[opsz,wght].ttf: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

## React

- Projeto: https://github.com/facebook/react
- Licença: MIT
- Onde: `build/react/`, usado só pelas prévias do repositório. Não vai no pacote do npm.

```text
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
