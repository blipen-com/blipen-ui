// Gera os valores visuais das peças a partir da biblioteca:
//   src/base/tokens.ts  cores, sombras, textos, espaços, raios, tempos (tokens/tokens.json)
//   src/base/pecas.ts   medidas e movimentos de cada peça, no toque (css/blipen-ui.css e src/)
//   src/base/icones.ts  desenhos dos ícones e do símbolo (src/icons.jsx e src/pecas.jsx)
// Uso: yarn tokens          grava
//      yarn tokens --check  falha se algum arquivo estiver desatualizado
//
// Nenhuma medida é escrita aqui à mão. Quando a biblioteca muda de forma e o script não acha mais o que procura, ele
// para e diz o quê: é melhor do que seguir com um valor velho.
import { desenhosDeArquivo, medidasDosApps } from './apps.mjs';
import { entrega, falha, le, literal, termina } from './comum.mjs';
import { curva, lados, lerCss, movimento, ms, px, valorDe } from './css.mjs';

const AVISO = (fonte) => `// Arquivo gerado por scripts/tokens.mjs a partir de ${fonte}.\n// Não edite: mude a biblioteca e rode \`yarn tokens\` em native/.\n\n`;
const camelo = (nome) => nome.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const semPrefixo = (nome, prefixo) => camelo(nome.replace(new RegExp(`^${prefixo}-`), ''));
const arredonda = (n) => Math.round(n * 1000) / 1000;

// ---------- tokens.json ----------
const T = JSON.parse(le('tokens/tokens.json'));
const TEMAS = T.color.themes.map((t) => t.id);
const cru = new Map([...T.color.tokens, ...T.shadow.tokens].map((t) => [t.name, t.value]));
/** O valor no tema, seguindo os apelidos ("{color-accent}"). */
const noTema = (nome, tema) => {
  const v = cru.get(nome)?.[tema] ?? falha(`tokens.json não tem "${nome}" no tema "${tema}".`);
  return v.startsWith('{') ? noTema(v.slice(1, -1), tema) : v;
};
const porTema = (lista, prefixo) => Object.fromEntries(TEMAS.map((tema) => [tema, Object.fromEntries(lista.map((t) => [semPrefixo(t.name, prefixo), noTema(t.name, tema)]))]));
const medidas = (familia, prefixo) => Object.fromEntries(T[familia].tokens.map((t) => [semPrefixo(t.name, prefixo), px(t.value)]));

const texto = {};
for (const grupo of T.type.groups) {
  for (const e of grupo.styles) {
    // Os tamanhos de página de site não servem a um app.
    if (e.name.startsWith('text-site')) continue;
    const tamanho = px(e.fontSize);
    const linha = typeof e.lineHeight === 'number' ? e.lineHeight * tamanho : px(e.lineHeight);
    texto[semPrefixo(e.name, 'text')] = {
      familia: grupo.family,
      fontSize: tamanho,
      lineHeight: arredonda(linha),
      fontWeight: String(e.fontWeight),
      letterSpacing: arredonda(parseFloat(e.letterSpacing) * tamanho),
    };
  }
}
const tokens = {
  cor: porTema(T.color.tokens, 'color'),
  sombra: porTema(T.shadow.tokens, 'shadow'),
  texto,
  espaco: medidas('spacing', 'space'),
  raio: medidas('radius', 'radius'),
  medida: medidas('size', 'size'),
  duracao: Object.fromEntries(T.duration.tokens.map((t) => [semPrefixo(t.name, 'duration'), ms(t.value)])),
  curva: Object.fromEntries(T.ease.tokens.map((t) => [semPrefixo(t.name, 'ease'), curva(t.value)])),
};
entrega(
  'src/base/tokens.ts',
  `${AVISO('tokens/tokens.json')}export const tokens = ${literal(tokens)} as const;\n\n` +
    'export type Tema = keyof typeof tokens.cor;\n' +
    'export type NomeDaCor = keyof typeof tokens.cor.dark;\n' +
    'export type NomeDaSombra = keyof typeof tokens.sombra.dark;\n' +
    'export type EstiloDeTexto = keyof typeof tokens.texto;\n',
);

// ---------- o CSS e o código das peças ----------
const FOLHA = le('css/blipen-ui.css');
const CSS = lerCss(FOLHA);
const JSX = le('src/pecas.jsx');
const TRACO = le('src/traco.js');
const SELECT = le('src/select.jsx');
const FILTROS = le('src/filtros.jsx');
const MOVIMENTO = le('src/movimento.js');
const CALENDARIO = le('src/calendario.jsx');
const RODA = le('src/roda.jsx');
const GIRO = le('src/giro.js');
const REGUA = le('src/regua.jsx');
const v = (seletor, prop, em) => valorDe(CSS, seletor, prop, em);
const n = (seletor, prop, em) => px(v(seletor, prop, em));
const variavel = new Map([...T.duration.tokens, ...T.ease.tokens].map((t) => [t.name, t.value]));
const resolve = (x) => variavel.get(x) ?? falha(`Variável desconhecida: --${x}.`);
const mov = (seletor, nome, prop = 'transition') => movimento(v(seletor, prop), nome, resolve);
const animacao = (valor, nome) => movimento(valor, nome, resolve);
/** Os números de um trecho de código ou de CSS. */
const acha = (fonte, padrao, oQue) => (padrao.exec(fonte) ?? falha(`Não achei ${oQue} na biblioteca.`)).slice(1).map(Number);
const escala = (valor, oQue) => Number(/scale\(([\d.]+)\)/.exec(valor)?.[1] ?? falha(`Sem escala em ${oQue}.`));
/** Confere que uma peça ainda usa a sombra ou a cor que o componente nativo escreve pelo nome. */
const usa = (seletor, prop, valor, peca) => v(seletor, prop) === valor || falha(`${prop} de "${seletor}" mudou. Ajuste ${peca} em native/src/pecas.`);
/** O CSS que cada item traz dentro do próprio arquivo. */
const itens = new Map();
const cssDoItem = (item) => {
  if (!itens.has(item)) {
    const fonte = le(`src/itens/${item}-clean.tsx`);
    const i = fonte.indexOf('const css = /* css */ `');
    if (i < 0) falha(`src/itens/${item}-clean.tsx não tem mais o próprio CSS.`);
    const inicio = fonte.indexOf('`', i) + 1;
    itens.set(item, lerCss(fonte.slice(inicio, fonte.indexOf('`;', inicio))));
  }
  return itens.get(item);
};
const TFC = cssDoItem('text-field');
const BTN = cssDoItem('button');
const ICB = cssDoItem('icon-button');
const OTP = cssDoItem('otp-input');
const CHK = cssDoItem('checkbox');
const SEP = cssDoItem('separator');
const SWC = cssDoItem('switch');
const EST = cssDoItem('empty-state');
const BDG = cssDoItem('badge');
const AVT = cssDoItem('avatar');
const SEG = cssDoItem('segmented-control');
const TGC = cssDoItem('tag-input');
const TAC = cssDoItem('text-area');
const FLD = cssDoItem('form-field');

const linhaBase = Number(v('.ob', 'line-height'));
/** Tamanho, linha e peso de um trecho, no nome que `Texto` recebe. */
const letra = (fontSize, lineHeight, fontWeight) => ({ fontSize, lineHeight: arredonda(lineHeight), ...(fontWeight && { fontWeight }) });

const gavetaRaiz = '.ob :is(.ui-tfc, .ui-tac, .ui-selc, .ui-nmic, .ui-tagc, .ui-fldc, .ui-chkc)[data-invalid]';
const mensagem = CSS.find((r) => r.seletor.includes('.ui-tfc__message') && 'padding-block' in r.props);
const sinal = CSS.find((r) => r.seletor.includes('.ui-tfc__message') && 'mask' in r.props);
const abre = CSS.find((r) => r.seletor.includes('.ui-tfc') && /^ob-gaveta /.test(r.props.animation ?? ''));
if (!mensagem || !sinal || !abre) falha('A gaveta de erro mudou de forma. Ajuste scripts/tokens.mjs.');
const [mCima, mBaixo] = mensagem.props['padding-block'].split(' ').map(px);
const [mInicio, mFim] = mensagem.props['padding-inline'].split(' ').map(px);
const campo = n('.ob.ob-touch .ui-tfc.ui-tfc', '--h');
const campoPx = n('.ob.ob-touch .ui-tfc.ui-tfc', '--px');
const comTitulo = '.ob.ob :is(h1, h2, .text-heading, .ob-hero__title, .ob-appbar__title)';

const pecas = {
  // Altura de linha de quem não define a sua, em relação à letra.
  linha: linhaBase,
  // Espaço entre letras de quem não define o seu: herdado da base, já em px.
  entreLetras: arredonda(parseFloat(v('.ob', 'letter-spacing')) * n('.ob', 'font-size')),
  titulo: { fontWeight: v(comTitulo, 'font-weight'), letterSpacing: arredonda(parseFloat(v(comTitulo, 'letter-spacing')) * tokens.texto.heading.fontSize) },
  foco: { grosso: tokens.medida.focusWidth, afasta: n(':is(.ob-theme, .ob-dial, .ob-next):focus-visible', 'outline-offset') },
  Tema: {
    // A passagem do claro ao escuro, em que os dois se fundem.
    funde: { duracao: ms(v('::view-transition-old(root), ::view-transition-new(root)', 'animation-duration')), curva: curva(v('::view-transition-old(root), ::view-transition-new(root)', 'animation-timing-function')) },
    // O ícone que troca dentro de um botão cresce no lugar.
    icone: (() => {
      const [de, duracao] = acha(MOVIMENTO, /\[\{ opacity: 0, scale: ([\d.]+) \}, \{ opacity: 1, scale: 1 \}\], \{ duration: (\d+), easing: CHEGA/, 'a troca de ícone');
      return { de, duracao, curva: curva(/CHEGA = "([^"]+)"/.exec(MOVIMENTO)[1]) };
    })(),
  },
  // O traço laranja que corre no sulco.
  traco: (() => {
    const c = (nome) => {
      const p = acha(TRACO, new RegExp(`const ${nome} = \\[curva\\(([\\d.]+), ([\\d.]+), ([\\d.]+), ([\\d.]+)\\), ([\\d.]+)\\]`), nome);
      return { curva: p.slice(0, 4), dura: p[4] };
    };
    const a = acha(TRACO, /repouso: \{ comp: ([\d.]+), giro: ([\d.]+) \}, espera: \{ comp: ([\d.]+), giro: 1 \/ ([\d.]+) \}/, 'os arcos que andam');
    return {
      nasce: c('NASCE'), fecha: c('FECHA'), recolhe: c('RECOLHE'),
      repouso: { comp: a[0], giro: a[1] }, espera: { comp: a[2], volta: a[3] },
      fraco: acha(TRACO, /const FRACO = ([\d.]+)/, 'FRACO')[0], acende: acha(TRACO, /ACENDE = ([\d.]+)/, 'ACENDE')[0], apaga: acha(TRACO, /APAGA = ([\d.]+)/, 'APAGA')[0],
    };
  })(),
  // O que cobre a tela atrás de um diálogo.
  Veu: {
    borrao: acha(v('.ob-scrim', 'backdrop-filter'), /blur\((\d+)px\)/, 'o borrão do véu')[0],
    aparece: mov('.ob-scrim', 'ob-gaveta-cor', 'animation'),
    some: (() => {
      const [duracao] = acha(MOVIMENTO, /s\?\.ms \?\? \(veu \? (\d+) : \d+\)/, 'a saída do véu');
      return { duracao, curva: curva(/SAI = "([^"]+)"/.exec(MOVIMENTO)?.[1] ?? falha('Não achei a curva de saída.')) };
    })(),
  },
  Gaveta: {
    folga: n(gavetaRaiz, '--folga'),
    cima: mCima, baixo: mBaixo, inicio: mInicio, fim: mFim,
    fontSize: px(mensagem.props['font-size']), lineHeight: px(mensagem.props['line-height']),
    icone: { tamanho: px(sinal.props.width), cima: px(sinal.props['inset-block-start']), inicio: px(sinal.props['inset-inline-start']) },
    abre: animacao(abre.props.animation, 'ob-gaveta'),
    fecha: mov('.ob .ob-fechando.ob-fechando[data-invalid][data-invalid]', 'ob-gaveta-fecha', 'animation'),
    cor: mov('.ob .ob-fechando.ob-fechando[data-invalid]::before', 'ob-gaveta-cor', 'animation'),
    avisoEntra: animacao(mensagem.props.animation, 'ob-aviso'),
    avisoSai: mov('.ob .ob-fechando.ob-fechando[data-invalid] :is([class*="__message"], .ui-chkc__error)', 'ob-aviso-sai', 'animation'),
    avisoSobe: acha(FOLHA, /@keyframes ob-aviso \{ from \{ opacity: 0; transform: translateY\((-?[\d.]+)px\)/, 'a entrada do aviso')[0],
  },
};

// ---------- cada peça ----------
{
  const [anel, raio, grosso] = acha(JSX, /size=\{(\d+)\} raio=\{([\d.]+)\} grosso=\{([\d.]+)\} classe="ob-anel--dial"/, 'o anel do Dial');
  usa('.ob-dial__knob', 'box-shadow', 'var(--shadow-dial-knob)', 'Dial');
  usa('.ob-anel--dial::after', 'box-shadow', 'var(--shadow-dial)', 'Dial');
  const numero = n('.ob-dial--gauge strong', 'font-size');
  const legenda = n('.ob-dial--gauge small', 'font-size');
  pecas.Dial = {
    tamanho: n('.ob-dial', 'width'), miolo: n('.ob-dial__knob', 'width'),
    icone: acha(JSX, /ob-dial__icone"><Icon name=\{icon\} size=\{(\d+)\}/, 'o ícone do Dial')[0],
    apertado: escala(v('.ob-dial:not(.ob-dial--gauge):active .ob-dial__knob', 'transform'), 'o Dial apertado'),
    pronto: escala(v('.ob-dial[data-state="done"] .ob-dial__knob', 'transform'), 'o Dial pronto'),
    escondido: escala(v('.ob-dial:not([data-state="done"]) .ob-dial__certo, .ob-dial[data-state="done"] .ob-dial__icone', 'transform'), 'o ícone do Dial'),
    anel: { tamanho: anel, raio, grosso },
    sombra: mov('.ob-dial__knob', 'box-shadow'), cresce: mov('.ob-dial__knob', 'transform'),
    some: mov('.ob-dial__icone, .ob-dial__certo', 'opacity'), troca: mov('.ob-dial__icone, .ob-dial__certo', 'transform'),
    numero: { ...letra(numero, numero * Number(v('.ob-dial--gauge strong', 'line-height')), v('.ob-dial--gauge strong', 'font-weight')), letterSpacing: arredonda(parseFloat(v('.ob-dial--gauge strong', 'letter-spacing')) * numero) },
    legenda: letra(legenda, legenda * linhaBase, v('.ob-dial--gauge small', 'font-weight')),
    rola: { ...mov('.ob-dial--gauge strong', 'ob-rola', 'animation'), de: acha(FOLHA, /@keyframes ob-rola \{ from \{ opacity: 0; transform: translateY\((\d+)%\)/, 'a entrada do número')[0] / 100 },
  };
}
{
  const [icone, traco] = acha(JSX, /name=\{dark \? "moon" : "sun"\} size=\{(\d+)\} strokeWidth="([\d.]+)"/, 'o ícone do ThemeSwitch');
  pecas.ThemeSwitch = {
    largura: n('.ob-theme', 'width'), altura: n('.ob-theme', 'height'), bolinha: n('.ob-theme span', 'width'), folga: n('.ob-theme span', 'left'),
    desliza: px(/translateX\((.*)\)/.exec(v('.ob-theme[aria-checked="true"] span', 'transform'))[1]), icone, traco, movimento: mov('.ob-theme span', 'transform'),
  };
}
{
  usa('.ob .ui-tfc .ui-tfc__action.ui-tfc__action, .ob .ui-dlgc .ui-dlgc__close.ui-dlgc__close', 'box-shadow', 'var(--shadow-raised-sm)', 'TextField');
  const pe = letra(px(valorDe(TFC, '.ui-tfc__message', 'font-size')), px(valorDe(TFC, '.ui-tfc__message', 'line-height')));
  pecas.TextField = {
    altura: campo, inicio: campoPx,
    fim: campoPx - acha(valorDe(TFC, '.ui-tfc__box', 'padding-inline'), /var\(--px\) calc\(var\(--px\) - (\d+)px\)/, 'a folga do fim do campo')[0],
    vao: px(valorDe(TFC, '.ui-tfc__box', 'gap')), fonte: n('.ob.ob-touch .ui-tfc.ui-tfc', '--fs'), icone: px(valorDe(TFC, '.ui-tfc__affix > svg', 'width')),
    botao: n('.ob-touch .ui-tfc__action', 'width'), alcance: -n('.ob-touch .ui-tfc__action::before', 'inset'), entreBotoes: px(valorDe(TFC, '.ui-tfc__action + .ui-tfc__action', 'margin-left')),
    olho: (() => {
      const [tamanho, traco] = acha(le('src/itens/text-field-clean.tsx'), /function EyeIcon\(\) \{\s*return \(\s*<svg viewBox="0 0 24 24" width="(\d+)" height="\d+" fill="none" stroke="currentColor" strokeWidth="([\d.]+)"/, 'o olho do campo');
      return { tamanho, traco };
    })(),
    afixo: { comeco: acha(valorDe(TFC, '.ui-tfc__affix', 'max-width'), /^(\d+)%$/, 'a largura do prefixo')[0] / 100, fim: acha(valorDe(TFC, '.ui-tfc__affix[data-side="end"]', 'max-width'), /^(\d+)%$/, 'a largura do sufixo')[0] / 100, minimo: acha(valorDe(TFC, '.ui-tfc__box:has(> .ui-tfc__affix) .ui-tfc__input', 'min-width'), /^(\d+)em$/, 'o mínimo do valor')[0] },
    foco: mov('.ob :is(.ui-tfc__box, .ui-tagc__box, .ui-tac__box)', 'box-shadow'),
    // O nome do campo, acima dele, e a dica ou a conta de letras, abaixo.
    rotulo: { vao: px(valorDe(TFC, '.ui-tfc', 'gap')), ...letra(px(valorDe(TFC, '.ui-tfc', 'font-size')), px(valorDe(TFC, '.ui-tfc', 'line-height')), valorDe(TFC, '.ui-tfc__label', 'font-weight')) },
    opcional: letra(px(valorDe(TFC, '.ui-tfc__optional', 'font-size')), px(valorDe(TFC, '.ui-tfc__optional', 'line-height'))),
    pe: { vao: px(valorDe(TFC, '.ui-tfc__foot', 'gap')), ...pe },
    copiado: acha(le('src/itens/text-field-clean.tsx'), /setTimeout\(\(\) => setCopied\(false\), (\d+)\)/, 'o tempo do copiado')[0],
    desligado: Number(valorDe(TFC, '.ui-tfc[data-disabled]', 'opacity')),
  };
}
{
  const tamanhos = [20, 24, 32, 40];
  usa('.ob .ui-avtc .ui-avtc__face.ui-avtc__face, .ob .ui-avtc__group .ui-avtc__more.ui-avtc__more', 'box-shadow', 'var(--shadow-raised-sm)', 'Avatar');
  const doTamanho = (t, prop) => px(valorDe(AVT, t === 32 ? '.ui-avtc, .ui-avtc__group' : `.ui-avtc[data-size="${t}"], .ui-avtc__group[data-size="${t}"]`, prop));
  const marca = (seletor) => valorDe(AVT, seletor, '--ui-avtc-mark');
  pecas.Avatar = {
    tamanhos: Object.fromEntries(tamanhos.map((t) => [t, { fontSize: doTamanho(t, '--fs'), ponto: doTamanho(t, '--dot'), quadrado: doTamanho(t, '--sq'), vao: doTamanho(t, '--gap') }])),
    fontWeight: v('.ob .ui-avtc .ui-avtc__initials', 'font-weight'),
    quadrado: 1 / acha(valorDe(AVT, '.ui-avtc[data-shape="square"] .ui-avtc__face', 'border-radius'), /^calc\(var\(--s\) \/ (\d+)\)$/, 'o canto do Avatar quadrado')[0],
    semNome: acha(valorDe(AVT, '.ui-avtc__anon', 'width'), /\* ([\d.]+)\)$/, 'o desenho do Avatar sem nome')[0],
    anel: acha(valorDe(AVT, '.ui-avtc__status', 'box-shadow'), /^0 0 0 ([\d.]+)px/, 'o anel do ponto')[0],
    foraDoQuadrado: -px(valorDe(AVT, '.ui-avtc[data-shape="square"] .ui-avtc__status', 'bottom')),
    foto: animacao(valorDe(AVT, '.ui-avtc__img', 'transition'), 'opacity'),
    marca: { dark: marca(':where(.dark, [data-theme="dark"]) :is(.ui-avtc, .ui-avtc__group)'), light: marca('.ui-avtc, .ui-avtc__group') },
    borda: {
      grosso: acha(valorDe(AVT, '.ui-avtc[data-ready] .ui-avtc__face::after, .ui-avtc[data-kind="agent"] .ui-avtc__face::after', 'box-shadow'), /^inset 0 0 0 ([\d.]+)px/, 'a borda do Avatar')[0],
      dark: valorDe(AVT, ':where(.dark, [data-theme="dark"]) :is(.ui-avtc, .ui-avtc__group)', '--ui-avtc-edge'), light: valorDe(AVT, '.ui-avtc, .ui-avtc__group', '--ui-avtc-edge'),
    },
    pulso: {
      duracao: ms(/([\d.]+m?s)/.exec(valorDe(AVT, '.ui-avtc[data-working] .ui-avtc__mark i', 'animation'))[1]),
      ate: Number(valorDe(AVT, '50%', 'opacity', '@keyframes ui-avtc-pixel')), apagado: Number(valorDe(AVT, '.ui-avtc[data-working] .ui-avtc__mark i:not([data-on])', 'opacity')),
      ondas: (/const WAVE = \[([\d, ]+)\]/.exec(le('src/itens/avatar-clean.tsx'))?.[1] ?? falha('Não achei a onda do Avatar.')).split(',').map(Number),
    },
  };
}
{
  // A última regra vence no toque: a de `.ob` com mais classes repetidas.
  const apertaBotao = CSS.find((r) => r.seletor.startsWith('.ob :is(.ui-buttonc, .ui-icbc') && 'transition' in r.props && !r.em) ?? falha('O movimento do Button mudou de forma.');
  const tamanhos = Object.fromEntries(['sm', 'md', 'lg'].map((t) => {
    // Só alguns tamanhos têm a própria letra; os outros repetem a da base.
    const doItem = (prop) => px(BTN.find((r) => r.seletor === `.ui-buttonc[data-size="${t}"]` && !r.em && prop in r.props)?.props[prop] ?? valorDe(BTN, '.ui-buttonc', prop));
    return [t, { altura: n(`.ob.ob-touch .ui-buttonc.ui-buttonc[data-size="${t}"]`, '--h'), lados: n(`.ob .ui-buttonc.ui-buttonc[data-size="${t}"]`, '--px'), vao: doItem('--gap'), fontSize: doItem('--fs'), lineHeight: doItem('--lh'), icone: doItem('--icon') }];
  }));
  if (v('.ob .ui-buttonc.ui-buttonc', '--radius') !== 'calc(max(var(--h), 1lh + 2 * var(--py)) / 2)') falha('A curva do Button mudou. Ajuste Button em native/src/pecas.');
  usa('.ob .ui-buttonc.ui-buttonc[data-variant="primary"]', 'box-shadow', 'var(--shadow-card), var(--sem-dentro)', 'Button');
  usa('.ob .ui-buttonc.ui-buttonc:not([data-variant="primary"])', 'box-shadow', 'var(--shadow-raised-sm), var(--sem-dentro)', 'Button');
  usa('.ob .ui-buttonc.ui-buttonc:disabled', 'box-shadow', 'none', 'Button');
  pecas.Button = {
    // Em cima e embaixo do nome, que quebra em outra linha quando não cabe.
    respiro: n('.ob .ui-buttonc.ui-buttonc', '--py'),
    ...tamanhos,
    // Do lado do ícone, a folga é menor.
    recuoDoIcone: acha(valorDe(BTN, '.ui-buttonc[data-icon-left]', 'padding-left'), /calc\(var\(--px\) - (\d+)px\)/, 'a folga do ícone no Button')[0],
    peso: v('.ob .ui-buttonc.ui-buttonc', 'font-weight'), pesoDoPrincipal: v('.ob .ui-buttonc.ui-buttonc[data-variant="primary"]', 'font-weight'),
    apertado: escala(valorDe(BTN, '.ui-buttonc:active:not(:disabled):not([data-loading])', 'transform'), 'o Button apertado'), desligado: Number(valorDe(BTN, '.ui-buttonc:disabled', 'opacity')),
    aperta: animacao(apertaBotao.props.transition, 'box-shadow'), encolhe: animacao(apertaBotao.props.transition, 'transform'),
  };
}
{
  const giro = acha(JSX, /export function Spinner[\s\S]*?raio=\{size \* ([\d.]+)\} grosso=\{Math\.max\((\d+), size \* ([\d.]+)\)\}/, 'as medidas do Spinner');
  const pulsa = acha(FOLHA, /prefers-reduced-motion: reduce\) \{ \.ob-giro \.ob-traco, [^{]*\{ animation: ob-pulsa ([\d.]+)s ease-in-out infinite; \} \}\s*@keyframes ob-pulsa \{ 50% \{ opacity: ([\d.]+); \} \}/, 'o pulso do Spinner com movimento reduzido');
  usa('.ob-anel::after', 'box-shadow', 'var(--shadow-inset-sm)', 'Spinner');
  pecas.Spinner = {
    tamanho: acha(JSX, /export function Spinner\(\{ size = (\d+)/, 'o tamanho do Spinner')[0], raio: giro[0], grossoMinimo: giro[1], grosso: giro[2],
    // Ida e volta são metades iguais, cada uma com a curva `ease-in-out` do CSS.
    pulsa: { ate: pulsa[1], duracao: (pulsa[0] * 1000) / 2, curva: [0.42, 0, 0.58, 1] },
  };
}
pecas.IconButton = {
  tamanho: n('.ob.ob-touch .ui-icbc.ui-icbc', '--size'), icone: px(valorDe(ICB, '.ui-icbc', '--icon')), alcance: -n('.ob-touch .ui-icbc::after', 'inset'),
  // No toque, o pequeno tem o mesmo tamanho: mudam o ícone e o alcance do dedo.
  sm: { icone: px(valorDe(ICB, '.ui-icbc[data-size="sm"]', '--icon')), alcance: -n('.ob-touch .ui-icbc[data-size="sm"]::after', 'inset') },
  apertado: escala(valorDe(ICB, '.ui-icbc:active:not(:disabled)', 'transform'), 'o IconButton apertado'), desligado: Number(valorDe(ICB, '.ui-icbc:disabled', 'opacity')),
};
{
  const onda = acha(TRACO, /const ONDA = \{ menor: (\d+), maior: (\d+), passo: ([\d.]+) \}/, 'a onda da barra');
  pecas.Reta = { grosso: acha(JSX, /const reta = [^\n]*grosso: (\d+)/, 'a linha da barra')[0], onda: { menor: onda[0], maior: onda[1], passo: onda[2] } };
  const trilho = '.ob-barra[data-espera] .ob-barra__trilho::before';
  const [de, ate] = acha(FOLHA, /@keyframes ob-barra-corre \{ from \{ transform: translateX\((-?\d+)%\); \} to \{ transform: translateX\((\d+)%\); \} \}/, 'a corrida da barra de espera');
  const topo = n('.ob-barra__topo', 'font-size');
  const dica = n('.ob-barra__dica', 'font-size');
  pecas.ProgressBar = {
    altura: n('.ob-barra__trilho', 'height'), vao: n('.ob-barra', 'gap'),
    topo: { vao: n('.ob-barra__topo', 'gap'), ...letra(topo, n('.ob-barra__topo', 'line-height'), v('.ob-barra__topo', 'font-weight')) }, dica: letra(dica, dica * Number(v('.ob-barra__dica', 'line-height'))),
    espera: {
      margem: n('.ob-barra__trilho::before', 'inset-block'), largura: acha(v('.ob-barra__trilho::before', 'width'), /^(\d+)%$/, 'o trecho da espera')[0] / 100, de: de / 100, ate: ate / 100,
      fraco: acha(v('.ob-barra__trilho::before', 'background'), /color-mix\(in srgb, currentColor (\d+)%, transparent\)/, 'o começo do trecho')[0] / 100, corre: mov(trilho, 'ob-barra-corre', 'animation'),
      parada: Number(v(trilho, 'opacity', '@media (prefers-reduced-motion: reduce)')),
    },
  };
}
{
  const [lg, sm, md] = acha(JSX, /const px = size === "lg" \? (\d+) : size === "sm" \? (\d+) : (\d+);/, 'os ícones do ItemMark');
  usa('.ob .ob-tile--lg.ob-tile--lg', 'box-shadow', 'var(--shadow-card)', 'ItemMark');
  usa('.ob .ob-tile--mark:not(.ob-tile--lg)', 'box-shadow', 'none', 'ItemMark');
  usa('.ob-tile--lg .ob-tile__foto', 'width', '100%', 'ItemMark');
  const inicial = (fontSize) => ({ fontSize, lineHeight: arredonda(fontSize * Number(v('.ob-tile', 'line-height'))), fontWeight: v('.ob-tile', 'font-weight') });
  const placa = (seletor) => Number(acha(v(seletor, 'box-shadow'), /^0 0 0 (\d+)px var\(--placa\)$/, 'a placa do ItemMark')[0]);
  pecas.ItemMark = {
    sm: { tamanho: n('.ob .ob-tile--sm.ob-tile--sm', 'width'), icone: sm, placa: placa('.ob-tile img[data-tone]'), inicial: inicial(n('.ob .ob-tile--mark.ob-tile--sm', 'font-size')) },
    md: { tamanho: n('.ob-tile', 'width'), icone: md, placa: placa('.ob-tile img[data-tone]'), inicial: inicial(n('.ob .ob-tile--mark:not(.ob-tile--lg)', 'font-size')) },
    lg: { tamanho: n('.ob .ob-tile--lg.ob-tile--lg', 'width'), icone: lg, placa: placa('.ob-tile--lg img[data-tone]'), inicial: inicial(n('.ob .ob-tile--lg.ob-tile--lg', 'font-size')) },
    foto: { sm: n('.ob-tile--sm .ob-tile__foto', 'width'), md: n('.ob-tile .ob-tile__foto', 'width') },
    raioDaImagem: n('.ob-tile img', 'border-radius'),
    raioNaPlaca: n('.ob-tile img[data-tone]', 'border-radius'),
  };
}
{
  // A caixa é a base escurecida: color-mix da cor da página com preto.
  const caixa = '.ob .ui-chkc .ui-chkc__box.ui-chkc__box, .ob .ui-chkc .ui-chkc__row .ui-chkc__input:not(:disabled) + .ui-chkc__box.ui-chkc__box';
  const parte = acha(v(caixa, 'background'), /color-mix\(in srgb, var\(--color-page\) (\d+)%, #000\)/, 'o fundo do Checkbox')[0] / 100;
  const escurece = (hex) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * parte)).join(', ')})`;
  const [erroCima, erroBaixo] = v('.ob .ui-chkc[data-invalid] .ui-chkc__error.ui-chkc__error', 'padding-block').split(' ').map(px);
  const [sobraCima, sobraLados] = acha(v('.ob .ui-chkc[data-invalid]:has(> .ui-chkc__error)::before', 'margin'), /^-(\d+)px -(\d+)px 0$/, 'a gaveta do Checkbox');
  const ITEM = le('src/itens/checkbox-clean.tsx');
  const d = (classe) => new RegExp(`className="${classe}" d="([^"]+)"`).exec(ITEM)?.[1] ?? falha(`Checkbox: não achei o desenho de ${classe}.`);
  const pontos = d('ui-chkc__tick').replace('M', '').split(' ').map(Number);
  const [, , tracoLargo] = /^M([\d.]+) ([\d.]+)h([\d.]+)$/.exec(d('ui-chkc__dash')).slice(1).map(Number);
  const cartao = '.ob .ui-chkc[data-variant="card"] .ui-chkc__row.ui-chkc__row';
  const invalida = '.ob .ui-chkc[data-variant="card"][data-invalid]';
  const [cartaoCima, cartaoLados] = v(cartao, 'padding').split(' ').map(px);
  const [avisoCima, avisoBaixo] = v(`${invalida} .ui-chkc__error.ui-chkc__error`, 'padding-block').split(' ').map(px);
  const [avisoInicio, avisoFim] = acha(v(`${invalida} .ui-chkc__error.ui-chkc__error`, 'padding-inline'), /^calc\(var\(--ob-caixa\) \+ (\d+)px\) (\d+)px$/, 'o aviso do Checkbox em cartão');
  const daCaixa = n('.ob.ob-touch .ui-chkc', '--ob-caixa');
  const suave = () => valorDe(CHK, '.ui-chkc', '--ui-chkc-ease');
  pecas.Checkbox = {
    caixa: daCaixa, raio: n(caixa, 'border-radius'), vao: n('.ob .ui-chkc .ui-chkc__row', 'gap'), sobe: n('.ob.ob-touch .ui-chkc .ui-chkc__control', 'margin-top'),
    // Uma para cada cor de base em que ela pode estar: a da tela e a de um diálogo.
    fundo: Object.fromEntries(['page', 'overlay'].map((base) => [base, Object.fromEntries(TEMAS.map((tema) => [tema, escurece(noTema(`color-${base}`, tema))]))])),
    fontSize: n('.ob-touch .ui-chkc', 'font-size'), lineHeight: n('.ob-touch .ui-chkc', 'line-height'),
    sinal: {
      tamanho: n('.ob.ob-touch .ui-chkc .ui-chkc__mark.ui-chkc__mark', 'width'), traco: Number(v('.ob .ui-chkc .ui-chkc__mark.ui-chkc__mark', 'stroke-width')),
      caixa: /className="ui-chkc__mark" viewBox="([^"]+)"/.exec(ITEM)?.[1] ?? falha('Checkbox: o sinal mudou de forma.'),
      d: d('ui-chkc__tick'), comprimento: arredonda(pontos.slice(2).reduce((soma, x, i) => (i % 2 ? soma : soma + Math.hypot(x - pontos[i], pontos[i + 3] - pontos[i + 1])), 0)),
      parte: { d: d('ui-chkc__dash'), comprimento: tracoLargo },
    },
    apertado: escala(valorDe(CHK, '.ui-chkc__input:active:not(:disabled) + .ui-chkc__box', 'transform'), 'o Checkbox apertado'), desligado: Number(valorDe(CHK, '.ui-chkc[data-disabled] .ui-chkc__row', 'opacity')),
    risca: movimento(valorDe(CHK, '.ui-chkc__input:checked:not(:indeterminate) + .ui-chkc__box .ui-chkc__tick', 'transition'), 'stroke-dashoffset', suave),
    riscaParte: movimento(valorDe(CHK, '.ui-chkc__input:indeterminate + .ui-chkc__box .ui-chkc__dash', 'transition'), 'stroke-dashoffset', suave),
    erro: { raio: n('.ob .ui-chkc[data-invalid]:has(> .ui-chkc__error)::before', 'border-radius'), sobraCima, sobraLados, cima: erroCima, baixo: erroBaixo, icone: n('.ob .ui-chkc[data-invalid] .ui-chkc__error::before', 'inset-inline-start') },
    descricao: letra(px(valorDe(CHK, '.ui-chkc__desc', 'font-size')), px(valorDe(CHK, '.ui-chkc__desc', 'line-height'))),
    cartao: {
      peso: valorDe(CHK, '.ui-chkc[data-variant="card"] .ui-chkc__label', 'font-weight'), cima: cartaoCima, lados: cartaoLados, raio: n(cartao, 'border-radius'),
      erro: {
        raio: n(`${invalida}:has(> .ui-chkc__error)::before`, 'border-radius'), sobraCima: pecas.Gaveta.folga, sobraLados: pecas.Gaveta.folga,
        cima: avisoCima, baixo: avisoBaixo, inicio: daCaixa + avisoInicio, fim: avisoFim, icone: { cima: avisoCima, inicio: n(`${invalida} .ui-chkc__error::before`, 'inset-inline-start') },
      },
    },
  };
}
{
  const [sobraCima, sobraLados] = acha(v('.ob .ui-otpc::before', 'margin'), /^-(\d+)px -(\d+)px 0$/, 'a gaveta do OtpInput');
  const texto_ = '.ob .ui-otpc .ui-otpc__msg-text.ui-otpc__msg-text';
  const alerta = '.ob .ui-otpc .ui-otpc__alert.ui-otpc__alert';
  const suave = () => valorDe(OTP, '.ui-otpc', '--ui-otpc-ease').replace(/^var\(--aui-ease, (.*)\)$/, '$1');
  const [separaLargura, separaVao] = [px(valorDe(OTP, '.ui-otpc__sep', 'width', '@container (max-width: 340px)')), px(valorDe(OTP, '.ui-otpc__slots', '--ui-otpc-gap', '@container (max-width: 340px)'))];
  const ITEM = le('src/itens/otp-input-clean.tsx');
  const treme = /\[(\{ transform: "none" \}[\s\S]*?)\],\s*\{ duration: (\d+), easing: "([\w-]+)" \}/.exec(ITEM) ?? falha('OtpInput: não achei o tremor.');
  const [apaga, limpa] = acha(ITEM, /setTimeout\(\(\) => setClearing\(true\), (\d+)\)[\s\S]*?commit\("", 0, false\);\s*\}, (\d+)\)/, 'o tempo de limpar o código');
  const [cadaUm] = acha(ITEM, /\(i - first\) \* (\d+)/, 'o intervalo dos números colados');
  const chip = (prop) => valorDe(OTP, '.ui-otpc__pill-inner', prop);
  const cair = valorDe(OTP, '.ui-otpc__slots[data-clearing] .ui-otpc__char', 'animation');
  const reenvio = '.ui-otpc__resend';
  const [toqueCima, toqueLados] = v('.ob-touch .ui-otpc__resend-btn', 'padding').split(' ').map(px);
  const feito = valorDe(OTP, '.ui-otpc[data-status="success"] .ui-otpc__box', 'transition');
  pecas.OtpInput = {
    caixa: px(valorDe(OTP, '.ui-otpc', '--ui-otpc-box')), vao: px(valorDe(OTP, '.ui-otpc', '--ui-otpc-gap')),
    // Em largura de até `ate`, o vão e o separador encolhem.
    estreito: { ate: 340, vao: separaVao, separador: separaLargura },
    alto: acha(valorDe(OTP, '.ui-otpc__box', 'height'), /\* ([\d.]+)\)/, 'a altura do OtpInput')[0], campo: acha(valorDe(OTP, '.ui-otpc__field', 'padding'), /^(\d+)px 0$/, 'a folga do OtpInput')[0],
    raio: n('.ob .ui-otpc .ui-otpc__box.ui-otpc__box', 'border-radius'), letra: acha(valorDe(OTP, '.ui-otpc__box', 'font-size'), /min\((\d+)px, calc\(var\(--size\) \* ([\d.]+)\)\)/, 'a letra do OtpInput'), linha: px(valorDe(OTP, '.ui-otpc__box', 'line-height')), peso: valorDe(OTP, '.ui-otpc__box', 'font-weight'),
    separador: { largura: px(valorDe(OTP, '.ui-otpc__sep', 'width')), altura: px(valorDe(OTP, '.ui-otpc__sep', 'height')) },
    cursor: { largura: n('.ob .ui-otpc .ui-otpc__caret', 'width'), altura: px(valorDe(OTP, '.ui-otpc__caret', 'height')), pisca: ms(/([\d.]+m?s)/.exec(valorDe(OTP, '.ui-otpc__caret[data-show]', 'animation'))[1]) },
    maximo: acha(ITEM, /const MAX_LENGTH = (\d+)/, 'o maior código')[0], desligado: Number(valorDe(OTP, '.ui-otpc[data-disabled]', 'opacity')),
    anel: movimento(valorDe(OTP, '.ui-otpc__ring', 'transition'), 'transform', suave),
    entra: { ...movimento(valorDe(OTP, '.ui-otpc__char', 'animation'), 'ui-otpc-pop', suave), cadaUm, ...(([sobe, de]) => ({ sobe, de }))(acha(le('src/itens/otp-input-clean.tsx'), /@keyframes ui-otpc-pop \{ from \{ opacity: 0; transform: translateY\((\d+)px\) scale\(([\d.]+)\)/, 'a entrada do número')) },
    cai: { ...movimento(cair, 'ui-otpc-out', suave), apaga, limpa },
    treme: { passos: [...treme[1].matchAll(/transform: "(none|translateX\((-?\d+)px\))"/g)].map((m) => Number(m[2] ?? 0)), duracao: Number(treme[2]), curva: curva(treme[3]) },
    brilho: { duracao: ms(/([\d.]+m?s)/.exec(valorDe(OTP, '.ui-otpc[data-status="verifying"] .ui-otpc__box::after', 'animation'))[1]), cadaUm: acha(valorDe(OTP, '.ui-otpc[data-status="verifying"] .ui-otpc__box::after', 'animation-delay'), /\* (\d+)ms\)/, 'a onda da conferência')[0], cor: { dark: valorDe(OTP, ':where(.dark, [data-theme="dark"]) .ui-otpc', '--ui-otpc-shine'), light: valorDe(OTP, '.ui-otpc', '--ui-otpc-shine') } },
    certo: {
      junta: movimento(feito, 'transform', suave), some: movimento(feito, 'opacity', suave), encolhe: acha(valorDe(OTP, '.ui-otpc[data-status="success"] .ui-otpc__box', 'transform'), /scale\(([\d.]+)\)/, 'as casas que se juntam')[0],
      largura: movimento(valorDe(OTP, '.ui-otpc[data-status="success"] .ui-otpc__pill', 'transition'), 'width', suave), vao: px(chip('gap')), fim: px(chip('padding').split(' ')[1]), inicio: px(chip('padding').split(' ')[3]),
      ...letra(px(chip('font-size')), px(chip('line-height')), chip('font-weight')), icone: px(valorDe(OTP, '.ui-otpc__check', 'width')), traco: Number(valorDe(OTP, '.ui-otpc__check', 'stroke-width')),
      risca: movimento(valorDe(OTP, '.ui-otpc[data-status="success"] .ui-otpc__check path', 'transition'), 'stroke-dashoffset', suave), espera: 220,
      fundo: Object.fromEntries([['dark', ':where(.dark, [data-theme="dark"]) .ui-otpc'], ['light', '.ui-otpc']].map(([tema, s]) => [tema, mistura(valorDe(OTP, s, '--ui-otpc-success-tint'), tema)])),
    },
    erro: {
      raio: n('.ob .ui-otpc::before', 'border-radius'), sobraCima, sobraLados, cor: mov('.ob .ui-otpc::before', 'opacity'), abre: movimento(valorDe(OTP, '.ui-otpc__msg', 'transition'), 'grid-template-rows', suave),
      cima: px(valorDe(OTP, '.ui-otpc__msg-text', 'padding-top')), baixo: n(texto_, 'padding-bottom'), fontSize: n(texto_, 'font-size'), lineHeight: n(texto_, 'line-height'), icone: n(alerta, 'width'), vao: n(alerta, 'margin-inline-end'),
    },
    reenvio: {
      altura: px(valorDe(OTP, reenvio, 'min-height')), cima: px(valorDe(OTP, reenvio, 'margin-top')), vao: px(valorDe(OTP, reenvio, 'gap').split(' ')[1]), espera: letra(px(valorDe(OTP, reenvio, 'font-size')), px(valorDe(OTP, reenvio, 'line-height'))),
      botao: { cima: toqueCima, lados: toqueLados, ...letra(px(valorDe(OTP, '.ui-otpc__resend-btn', 'font-size')), px(valorDe(OTP, '.ui-otpc__resend-btn', 'line-height')), valorDe(OTP, '.ui-otpc__resend-btn', 'font-weight')) },
    },
  };
}
{
  const deitada = '.ob .ui-sepc.ui-sepc[data-orientation="horizontal"]:not([data-label]), .ob .ui-sepc .ui-sepc__line.ui-sepc__line';
  pecas.Separator = {
    altura: n(deitada, 'height'), emPe: { largura: n('.ob .ui-sepc.ui-sepc[data-orientation="vertical"]', 'width'), altura: n('.ob .ui-sepc.ui-sepc[data-orientation="vertical"]', 'height') },
    vao: px(valorDe(SEP, '.ui-sepc[data-label]', 'gap')), ...letra(px(valorDe(SEP, '.ui-sepc[data-label]', 'font-size')), px(valorDe(SEP, '.ui-sepc[data-label]', 'line-height'))),
    minimo: px(valorDe(SEP, '.ui-sepc__line', 'min-width')), nome: acha(valorDe(SEP, '.ui-sepc__label', 'max-width'), /^(\d+)%$/, 'a largura do nome do Separator')[0] / 100,
  };
}
{
  // No toque a etapa é um diálogo solto embaixo. As variáveis --dlg-* mudam por tema.
  const etapa = '.ob.ob-etapa.ob-touch .ob-step';
  const [cima, lados_] = v('.ob.ob-touch .ob-step', 'padding').split(' ').map(px);
  const [, ladosNoEstreito] = v('.ob.ob-touch .ob-step', 'padding', '@media (max-width: 359.98px)').split(' ').map(px);
  const daEtapa = (tema) => CSS.find((r) => r.seletor.split(/,\s*/).includes(`.ob-etapa.ob-touch${tema}`) && '--dlg-base' in r.props)?.props ?? falha('Não achei as variáveis do diálogo.');
  const dlg = { dark: daEtapa(''), light: daEtapa('[data-theme="light"]') };
  if (dlg.dark['--dlg-base'] !== 'var(--color-overlay)' || dlg.light['--dlg-base'] !== 'var(--color-page)') falha('O fundo do diálogo mudou de cor. Ajuste Base em native/src/base/tema.tsx.');
  const [folga, beira, baixo] = acha(v('.ob-etapa.ob-touch .ob-etapa__rola', 'padding'), /^calc\(var\(--safe-top.*\+ (\d+)px\) (\d+)px max\((\d+)px, var\(--safe-bottom/, 'a margem do diálogo');
  const [duracao] = acha(MOVIMENTO, /translate: "0 calc\(100% \+ \d+px\)" \}\], \{ duration: (\d+), easing: SAI/, 'a saída do diálogo');
  pecas.StepDialog = {
    cima, lados: lados_, estreito: { ate: 360, lados: ladosNoEstreito }, vao: n('.ob-etapa .ob-step', 'gap'), margem: { cima: folga, lados: beira, baixo }, raio: n(etapa, 'border-radius'),
    largura: acha(v('.ob .ob-step', 'width'), /^(\d+)px/, 'a largura da ficha')[0],
    sombra: Object.fromEntries(Object.entries(dlg).map(([tema, props]) => [tema, v(etapa, 'box-shadow').replace(/var\((--dlg-[a-z]+)\)/g, (_, nome) => props[nome] ?? falha(`Falta ${nome} no tema ${tema}.`))])),
    sobe: mov(etapa, 'ob-etapa-sobe', 'animation'), desce: { duracao, curva: pecas.Veu.some.curva },
    // Quanto ele começa abaixo do próprio lugar, além da altura dele.
    alem: acha(FOLHA, /@keyframes ob-etapa-sobe \{ from \{ translate: 0 calc\(100% \+ (\d+)px\)/, 'de onde o diálogo sobe')[0],
  };
}
{
  const suave = () => valorDe(SWC, '.ui-swc', '--ui-swc-ease');
  const folga = px(valorDe(SWC, '.ui-swc__thumb', 'top'));
  usa('.ob .ui-swc .ui-swc__track.ui-swc__track .ui-swc__thumb.ui-swc__thumb', 'box-shadow', 'var(--shadow-knob)', 'Switch');
  pecas.Switch = {
    md: { largura: n('.ob .ui-swc.ui-swc', '--w'), altura: n('.ob .ui-swc.ui-swc', '--h') }, sm: { largura: n('.ob-touch .ui-swc[data-size="sm"]', '--w'), altura: n('.ob-touch .ui-swc[data-size="sm"]', '--h') }, folga,
    vao: px(valorDe(SWC, '.ui-swc__row', 'gap')), vaoNoFim: px(valorDe(SWC, '.ui-swc[data-placement="end"] .ui-swc__row', 'gap')),
    nome: letra(n('.ob-touch .ui-swc', 'font-size'), n('.ob-touch .ui-swc', 'line-height')), descricao: letra(px(valorDe(SWC, '.ui-swc__desc', 'font-size')), px(valorDe(SWC, '.ui-swc__desc', 'line-height'))),
    desligado: Number(valorDe(SWC, '.ui-swc[data-disabled] .ui-swc__row', 'opacity')),
    // Apertada, a bolinha estica para o lado aonde vai.
    estica: acha(valorDe(SWC, '.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb', 'width'), /calc\(var\(--h\) \+ (\d+)px\)/, 'a bolinha apertada do Switch')[0] + 2 * folga,
    cor: animacao(valorDe(SWC, '.ui-swc__track', 'transition'), 'background-color'), desliza: movimento(valorDe(SWC, '.ui-swc__thumb', 'transition'), 'transform', suave), aperta: movimento(valorDe(SWC, '.ui-swc__thumb', 'transition'), 'width', suave),
  };
}
{
  const [abreEm, fechaEm, corre] = acha(SELECT, /ABRE = (\d+), FECHA = (\d+), CORRE = (\d+);/, 'os tempos do Select');
  const curvaDele = curva(/const CURVA = "([^"]+)"/.exec(SELECT)?.[1] ?? falha('Não achei a curva do Select.'));
  const [marcaAltura, beira, teto] = acha(SELECT, /MARCA = (\d+), BORDA = (\d+), TETO = (\d+);/, 'as medidas do Select');
  const [listaCima, listaLados, listaBaixo] = v('.ob .ui-selc__corpo', 'padding').split(' ').map(px);
  const [trilhoCima, trilhoBaixo] = v('.ob .ui-selc__trilho', 'inset-block').split(' ').map(px);
  const [opCima, opLados] = v('.ob .ui-selc__option', 'padding').split(' ').map(px);
  const longe = (seletor) => v(seletor, '--longe');
  const cartao = (tema) => noTema('shadow-card', tema);
  const [, x, y, borrao] = /var\(--shadow-card\), (\d+)px (\d+)px (\d+)px var\(--longe\)/.exec(v('.ob .ui-selc__list', 'box-shadow')) ?? falha('A sombra da lista do Select mudou.');
  const rosto = '.ob .ui-selc :is(.ui-selc__trigger, .ui-selc__rosto)';
  pecas.Select = {
    sm: { altura: n('.ob .ui-selc.ui-selc[data-size="sm"]', '--h'), lados: n('.ob .ui-selc.ui-selc[data-size="sm"]', '--px') },
    // A regra do toque para o médio vem depois da comum, com o mesmo peso: vence.
    md: { altura: n('.ob-touch .ui-selc[data-size="md"]', '--h'), lados: n('.ob .ui-selc.ui-selc', '--px') },
    lg: { altura: n('.ob.ob-touch .ui-selc.ui-selc[data-size="lg"]', '--h'), lados: n('.ob .ui-selc.ui-selc', '--px') },
    fimMenos: acha(v(rosto, 'padding'), /calc\(var\(--px\) - (\d+)px\)/, 'a folga do fim do Select')[0], vao: n(rosto, 'gap'), fontSize: n('.ob.ob-touch .ui-selc.ui-selc', '--fs'), lineHeight: n('.ob .ui-selc__option', 'line-height'),
    icone: n('.ob .ui-selc__icon', 'width'), seta: n('.ob .ui-selc__chevron', 'width'), largura: acha(SELECT, /Math\.max\(r\.width, (\d+)\)/, 'a largura mínima do Select')[0], beira, teto, desligado: Number(v('.ob .ui-selc.ui-selc[data-disabled]', 'opacity')),
    rotulo: { vao: n('.ob .ui-selc.ui-selc', 'gap'), ...letra(n('.ob .ui-selc.ui-selc', 'font-size'), n('.ob .ui-selc.ui-selc', 'line-height'), v('.ob .ui-selc__label', 'font-weight')) }, dica: letra(n('.ob .ui-selc__message', 'font-size'), n('.ob .ui-selc__message', 'line-height')),
    grande: { respiro: n('.ob-app[data-letra="grande"] .ui-selc :is(.ui-selc__trigger, .ui-selc__rosto)', 'padding-block'), linha: Number(v('.ob-app[data-letra="grande"] .ui-selc__value', 'line-height')) },
    lista: { cima: listaCima, lados: listaLados, baixo: listaBaixo, inicio: n('.ob .ui-selc__corpo', 'padding-inline-start') },
    trilho: { cima: trilhoCima, baixo: trilhoBaixo, inicio: n('.ob .ui-selc__trilho', 'inset-inline-start'), largura: n('.ob .ui-selc__trilho', 'width') },
    marca: { altura: marcaAltura, inicio: n('.ob .ui-selc__marca', 'inset-inline-start'), largura: n('.ob .ui-selc__marca', 'width') },
    opcao: { altura: n('.ob.ob-touch .ui-selc__option', 'min-height'), cima: opCima, lados: opLados, vao: n('.ob .ui-selc__option', 'gap'), raio: n('.ob .ui-selc__glow', 'border-radius'), pesoDaEscolhida: v('.ob .ui-selc__option[aria-selected="true"]', 'font-weight'), descricao: letra(n('.ob .ui-selc__option-hint', 'font-size'), n('.ob .ui-selc__option-hint', 'line-height'), v('.ob .ui-selc__option-hint', 'font-weight')) },
    sombra: { dark: `${cartao('dark')}, ${x}px ${y}px ${borrao}px ${longe('.ob .ui-selc__list')}`, light: `${cartao('light')}, ${x}px ${y}px ${borrao}px ${longe('[data-theme="light"] .ob .ui-selc__list, [data-theme="light"].ob .ui-selc__list')}` },
    abre: { duracao: abreEm, curva: curvaDele }, fecha: { duracao: fechaEm, curva: curvaDele }, corre: { duracao: corre, curva: mov('.ob .ui-selc__marca', 'transform').curva }, gira: mov('.ob .ui-selc__rosto .ui-selc__chevron', 'rotate'),
  };
}
{
  const nosso = '.ob .ui-estc.ui-estc:not([data-bare])';
  usa(nosso, 'box-shadow', 'var(--shadow-inset)', 'EmptyState');
  usa('.ob .ui-estc .ui-estc__icon', 'box-shadow', 'var(--shadow-raised-sm)', 'EmptyState');
  const [cima, lados_, baixo] = valorDe(EST, '.ui-estc:not([data-bare])', 'padding', '@media (max-width: 560px)').split(' ').map(px);
  pecas.EmptyState = {
    raio: n(nosso, 'border-radius'), cima, lados: lados_, baixo, placa: n('.ob .ui-estc .ui-estc__icon', 'width'), icone: px(valorDe(EST, '.ui-estc__icon > svg, .ui-estc__icon > img', 'width')),
    fontSize: px(valorDe(EST, '.ui-estc', 'font-size')), lineHeight: px(valorDe(EST, '.ui-estc', 'line-height')), peso: v('.ob .ui-estc .ui-estc__title', 'font-weight'),
    titulo: px(valorDe(EST, '.ui-estc__icon + .ui-estc__title', 'margin-top')), texto: px(valorDe(EST, '.ui-estc__text', 'margin').split(' ')[0]), largura: px(valorDe(EST, '.ui-estc__text', 'max-width')), acao: px(valorDe(EST, '.ui-estc__action', 'margin-top')), entreAcoes: px(valorDe(EST, '.ui-estc__action', 'gap')),
    arquivo: (() => {
      const fonte = le('src/itens/empty-state-clean.tsx');
      const desenhos = [...fonte.slice(fonte.indexOf('const FILE')).matchAll(/d: "([^"]+)"/g)].map((m) => ({ d: m[1] }));
      if (desenhos.length < 3) falha('O desenho padrão do EmptyState mudou de forma.');
      return { traco: acha(fonte, /const STROKE = ([\d.]+)/, 'o traço do EmptyState')[0], desenhos };
    })(),
  };
}
{
  if (valorDe(BDG, '.ui-bdgc', 'height') !== 'var(--h)') falha('O Badge mudou de forma.');
  const md = '.ui-bdgc[data-size="md"]';
  const tamanho = (s) => ({ altura: px(valorDe(BDG, s, '--h')), comeco: px(valorDe(BDG, s, '--lead')), icone: px(valorDe(BDG, s, '--mark')), vao: px(valorDe(BDG, s, 'gap')), fontSize: px(valorDe(BDG, s, 'font-size')) });
  const dosTemas = (prop) => ({ dark: valorDe(BDG, ':where(.dark, [data-theme="dark"]) .ui-bdgc', prop), light: valorDe(BDG, '.ui-bdgc', prop) });
  const vivo = '.ui-bdgc__dot[data-live]::after';
  pecas.Badge = {
    sm: tamanho('.ui-bdgc'), md: tamanho(md), lados: n('.ob .ui-bdgc.ui-bdgc', 'padding-inline'), raio: n('.ob .ui-bdgc.ui-bdgc', 'border-radius'), lineHeight: px(valorDe(BDG, '.ui-bdgc', 'line-height')), fontWeight: valorDe(BDG, '.ui-bdgc', 'font-weight'),
    ponto: { tamanho: px(valorDe(BDG, '.ui-bdgc__dot', 'width')), margem: px(valorDe(BDG, '.ui-bdgc__dot', 'margin').split(' ')[1]), cor: dosTemas('--ui-bdgc-neutral-dot') },
    neutro: dosTemas('--ui-bdgc-neutral-fg'), roxo: { texto: dosTemas('--ui-bdgc-purple-fg'), fundo: Object.fromEntries(Object.entries(dosTemas('--ui-bdgc-purple-bg')).map(([tema, valor]) => [tema, mistura(valor, tema)])) },
    vivo: { ...animacao(valorDe(BDG, vivo, 'animation'), 'ui-bdgc-live'), de: Number(valorDe(BDG, '0%', 'opacity', '@keyframes ui-bdgc-live')), ate: escala(valorDe(BDG, '70%, 100%', 'transform', '@keyframes ui-bdgc-live'), 'o halo do Badge'), fim: 0.7 },
    grande: { respiro: n('.ob-app[data-letra="grande"] .ui-bdgc', 'padding-block'), linha: Number(v('.ob-app[data-letra="grande"] .ui-bdgc', 'line-height')) },
  };
}
{
  const [folga, bolinha, pad, dura] = acha(FILTROS, /const FOLGA = (\d+), BOLINHA = (\d+), PAD = (\d+), DURA = (\d+);/, 'as medidas da fileira');
  if (!FILTROS.includes('const assenta = (t) => 1 - (1 - t) ** 4;')) falha('A curva da fileira mudou. Ajuste SegmentedControl em native/src/pecas.');
  const [cede, sobra] = acha(FILTROS, /g\.p - dx \/ passo\(\) \/ \(fora \? (\d+) : 1\), -([\d.]+), max\(\) \+ [\d.]+\)/, 'a ponta da fileira');
  usa('.ob .ob-fil__opt', 'box-shadow', 'var(--shadow-raised-sm), var(--sem-dentro)', 'SegmentedControl');
  usa('.ob .ob-fil__opt[data-active]', 'box-shadow', 'var(--sem-fora), var(--shadow-inset-sm)', 'SegmentedControl');
  usa('.ob .ob-fil__opt[data-active][data-bolinha]', 'box-shadow', 'var(--sem-fora), var(--shadow-inset-primary)', 'SegmentedControl');
  usa('.ob .ui-segc.ui-segc[data-variant="tray"]', 'box-shadow', 'var(--shadow-inset)', 'SegmentedControl');
  usa('.ob .ui-segc.ui-segc[data-variant] .ui-segc__pill', 'box-shadow', 'var(--shadow-knob)', 'SegmentedControl');
  usa('.ob .ui-segc.ui-segc:not([data-variant="tray"]) .ui-segc__pill', 'box-shadow', 'var(--shadow-inset-sm)', 'SegmentedControl');
  const toque = '.ob.ob-touch .ui-segc.ui-segc[data-size]';
  const suave = () => valorDe(SEG, '.ui-segc', '--ui-segc-ease');
  const conta = '.ui-segc__count';
  const selo = '.ui-segc__badge';
  const sublinha = '.ui-segc[data-variant="underline"]';
  pecas.SegmentedControl = {
    altura: n(toque, '--ui-segc-h'), lados: n(toque, '--ui-segc-px'), folga, bolinha, pad,
    // `1 - (1 - t) ** 4`, a curva que o desenho usa, na forma que `anima` recebe.
    anda: { duracao: dura, curva: [0.165, 0.84, 0.44, 1] },
    puxa: acha(FILTROS, /const puxa = p < 0 \? -p \* (\d+)/, 'a resistência da fileira')[0], arrasta: acha(FILTROS, /Math\.abs\(e\.clientX - d\.x\) < (\d+)/, 'quando a fileira arrasta')[0], cede, sobra, embala: acha(FILTROS, /d\.v \* ([\d.]+)\)\)/, 'o embalo da fileira')[0],
    texto: letra(n('.ob .ob-fil', '--ob-fil-fs'), n('.ob .ob-fil__opt', 'line-height'), v('.ob .ob-fil__opt', 'font-weight')),
    largura: n('.ob .ui-segc.ui-segc .ui-segc__label', 'max-width'), larguraNaLetraGrande: n('.ob .ob-app[data-letra="grande"] .ob-fil__nome, .ob.ob-app[data-letra="grande"] .ob-fil__nome', 'max-width'),
    afunda: mov('.ob .ob-fil__opt', 'box-shadow'), cor: mov('.ob .ob-fil__opt', 'color'), desligado: Number(v('.ob .ob-fil[data-disabled]', 'opacity')), opcaoDesligada: Number(valorDe(SEG, '.ui-segc__opt:disabled', 'opacity')),
    icone: px(valorDe(SEG, '.ui-segc', '--ui-segc-icon')), vaoDoConteudo: px(valorDe(SEG, '.ui-segc__content', 'gap')), conta: letra(px(valorDe(SEG, conta, 'font-size')), px(valorDe(SEG, conta, 'line-height')), valorDe(SEG, conta, 'font-weight')),
    selo: { altura: px(valorDe(SEG, selo, 'height')), lados: px(valorDe(SEG, selo, 'padding').split(' ')[1]), raio: tokens.raio.sm, ...letra(px(valorDe(SEG, selo, 'font-size')), px(valorDe(SEG, selo, 'line-height')), valorDe(SEG, selo, 'font-weight')) },
    // A bandeja e o sublinhado: uma marca só, que desliza até a opção.
    bandeja: { dentro: px(valorDe(SEG, '.ui-segc', '--ui-segc-pad')), desliza: movimento(valorDe(SEG, '.ui-segc__pill', 'transition'), 'left', suave), apertada: Number(valorDe(SEG, '.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill', 'scale')) },
    // No toque, a regra do espaço dos lados vale também aqui: o vão entre os nomes é o do item, mais os dois lados.
    sublinhado: { vao: px(valorDe(SEG, sublinha, '--ui-segc-gap')), linha: px(valorDe(SEG, `${sublinha} .ui-segc__pill`, 'height')), fio: 0.5 },
  };
}
{
  // Tudo é uma parte do tamanho da peça (`--roda`), menos as sombras e a letra miúda.
  const parte = (seletor, prop) => Math.abs(acha(v(seletor, prop), /^calc\(var\(--roda\) \* (-?[\d.]+)\)$/, `a medida "${prop}" de ${seletor}`)[0]);
  const longe = (seletor) => acha(v(seletor, 'transform'), /translateY\(calc\(var\(--roda\) \* -([\d.]+)\)\)$/, `a distância de ${seletor}`)[0];
  const folga = (qual) => Number(v(`.ob-roda__${qual}`, '--folga'));
  for (const [qual, sombra] of [['sulco', '--shadow-dial'], ['aro', '--shadow-raised-sm'], ['poco', '--shadow-inset']]) usa(`.ob-roda__${qual}`, 'box-shadow', `var(${sombra})`, 'ScrollSelect');
  usa('.ob-roda__risco::before', 'background', 'var(--color-overlay)', 'ScrollSelect');
  usa('.ob-roda__risco > b', 'background', 'var(--color-primary)', 'ScrollSelect');
  // A sombra da borda serrilhada é um filtro, e nele o borrão vale o dobro do da caixa.
  const daBorda = (seletor) => {
    const partes = [...v(seletor, 'filter').matchAll(/drop-shadow\((-?\d+)px (-?\d+)px (\d+)px var\(--(color-relief-\w+)\)\)/g)];
    if (partes.length !== 2) falha(`A sombra de "${seletor}" mudou de forma.`);
    return partes.map(([, x, y, borrao, cor]) => ({ x: Number(x), y: Number(y), borrao: 2 * Number(borrao), cor }));
  };
  const [dentes, vale, ponta] = acha(RODA, /const n = (\d+), ponto = [\s\S]*?"M" \+ ponto\((\d+), 0\)[\s\S]*?"Q" \+ ponto\((\d+), k \+ 0\.5\)/, 'a borda serrilhada');
  // A curva passa no meio do caminho entre os vales e o ponto de controle. A sombra é a de um disco na média dos dentes.
  const media = (vale + (vale + ponta) / 2) / 200;
  const noDisco = (lista, roda) => Object.fromEntries(TEMAS.map((tema) => [tema, lista.map((s) => `${s.x}px ${s.y}px ${s.borrao}px ${arredonda((media - vale / 100) * roda * (0.5 - folga('borda')))}px ${noTema(s.cor, tema)}`).join(', ')]));
  const [riscos] = acha(RODA, /const RISCOS = (\d+);/, 'os riscos da roda');
  const [esfria] = acha(RODA, /const ESFRIA = (\d+);/, 'o rastro da roda');
  const [arco, comeco] = acha(GIRO, /const ARCO = (\d+), COMECO = (-\d+);/, 'o arco do giro');
  const [segue, viaja] = acha(GIRO, /const SEGUE = (\d+), VIAJA = (\d+);/, 'os tempos do giro');
  const luz = (seletor, padrao, oQue) => (([desloca, borrao]) => ({ desloca, borrao }))(acha(v(seletor, 'box-shadow'), padrao, oQue));
  const [pequena, media_, grande] = [['muitas'], ['seis'], ['quatro']].map(([q]) => `.ob-roda__poco strong[data-letras="${q}"]`);
  const fonte = (seletor) => 1 / acha(v(seletor, 'font-size'), /^calc\(var\(--roda\) \/ (\d+)\)$/, 'o número da roda')[0];
  const espaco = (seletor) => parseFloat(v(seletor, 'letter-spacing'));
  const daLetra = (seletor) => { const f = n(seletor, 'font-size'); return letra(f, f * Number(v(seletor, 'line-height')), seletor.includes('small') ? v(seletor, 'font-weight') : undefined); };
  const tamanhos = { md: n('.ob-roda', '--roda'), sm: n('.ob-roda[data-size="sm"]', '--roda') };
  pecas.ScrollSelect = {
    tamanhos, riscos, arco, comeco, segue, viaja, esfria,
    risco: { largura: parte('.ob-roda__risco', '--w'), altura: parte('.ob-roda__risco', '--h'), longe: longe('.ob-roda__risco') },
    luz: {
      sulco: luz('.ob-roda__risco', /^inset calc\(var\(--lx\) \* ([\d.]+)px\) calc\(var\(--ly\) \* [\d.]+px\) ([\d.]+)px var\(--color-relief-shade\)/, 'o sulco do risco'),
      clara: luz('.ob-roda__risco::before', /^calc\(var\(--lx\) \* -([\d.]+)px\) calc\(var\(--ly\) \* -[\d.]+px\) ([\d.]+)px var\(--color-relief-light\)/, 'a luz do risco'),
      escura: luz('.ob-roda__risco::before', /calc\(var\(--lx\) \* ([\d.]+)px\) calc\(var\(--ly\) \* [\d.]+px\) ([\d.]+)px var\(--color-relief-shade\)$/, 'a sombra do risco'),
    },
    enche: mov('.ob-roda__risco::before', 'opacity'),
    sulco: folga('sulco'), borda: folga('borda'), aro: folga('aro'), poco: folga('poco'),
    serrilha: { dentes, vale, ponta },
    solta: Object.fromEntries(Object.entries(tamanhos).map(([q, roda]) => [q, noDisco(daBorda('.ob-roda__borda'), roda)])),
    pega: Object.fromEntries(Object.entries(tamanhos).map(([q, roda]) => [q, noDisco(daBorda('.ob-roda__disco[data-pega] .ob-roda__borda'), roda)])),
    afunda: mov('.ob-roda__borda', 'filter'),
    marca: { largura: parte('.ob-roda__marca', 'width'), altura: parte('.ob-roda__marca', 'height'), longe: longe('.ob-roda__marca') },
    vao: n('.ob-roda__poco', 'gap'),
    numero: {
      fontWeight: v('.ob-roda__poco strong', 'font-weight'), linha: Number(v('.ob-roda__poco strong', 'line-height')),
      // Até quantas letras cada tamanho serve. O tamanho e o espaço entre elas são partes da peça e da letra.
      tamanhos: (([muitas, seis, quatro]) => [
        { ate: quatro, fonte: fonte('.ob-roda__poco strong'), espaco: espaco('.ob-roda__poco strong') }, { ate: seis, fonte: fonte(grande), espaco: espaco('.ob-roda__poco strong') },
        { ate: muitas, fonte: fonte(media_), espaco: espaco('.ob-roda__poco strong') }, { ate: null, fonte: fonte(pequena), espaco: espaco(pequena) },
      ])(acha(RODA, /letras > (\d+) \? "muitas" : letras > (\d+) \? "seis" : letras > (\d+) \? "quatro"/, 'os tamanhos do número')),
    },
    legenda: { ...daLetra('.ob-roda__poco small'), largura: parte('.ob-roda__poco small', 'max-width') },
    limite: { ...daLetra('.ob-roda__ponta'), cima: parte('.ob-roda__ponta', 'top'), lado: arredonda(0.5 - parseFloat(v('.ob-roda__ponta', 'left')) / 100) },
    // De onde o toque vale: nos riscos ele leva a marca até ali; perto do meio, o ângulo salta e não conta.
    toque: { riscos: acha(RODA, /salta: ([\d.]+)/, 'o toque nos riscos')[0], meio: acha(GIRO, /if \(p\.d < ([\d.]+)\)/, 'o meio da roda')[0], sobra: arredonda(1 / acha(GIRO, /-1 \/ (\d+), 4 \/ 3\)/, 'a sobra do giro')[0]) },
    desligado: Number(v('.ob-roda__campo:disabled + .ob-roda__disco', 'opacity')),
  };
}
{
  // A régua de rolagem. Os riscos dela não giram: a luz vem escrita em px.
  const luz = (seletor, padrao, oQue) => (([desloca, borrao]) => ({ desloca, borrao }))(acha(v(seletor, 'box-shadow'), padrao, oQue));
  const [r, dica] = ['.ob-rolagem__risco', '.ob-rolagem__dica'];
  usa(`${r}::before`, 'background', 'var(--color-overlay)', 'ScrollRuler');
  usa(`${r} > b`, 'background', 'var(--color-primary)', 'ScrollRuler');
  usa(dica, 'background', 'var(--color-overlay)', 'ScrollRuler');
  usa(dica, 'box-shadow', 'var(--shadow-popover)', 'ScrollRuler');
  const [passo] = acha(REGUA, /const PASSO = (\d+);/, 'o passo da régua');
  const [folga] = acha(REGUA, /const FOLGA = (\d+);/, 'a folga da régua');
  const [telas] = acha(REGUA, /const TELAS = (\d+);/, 'o tamanho da lista com régua');
  const letraDaDica = n(dica, 'font-size');
  pecas.ScrollRuler = {
    largura: n('.ob-rolagem', 'width'), toque: tokens.medida.touchTarget, passo, folga, telas,
    risco: { largura: n(r, 'width'), altura: n(r, 'height'), fim: n(r, 'inset-inline-end'), passa: n(`${r} > b`, 'inset-inline-start') },
    luz: {
      sulco: luz(r, /^inset ([\d.]+)px [\d.]+px ([\d.]+)px var\(--color-relief-shade\)/, 'o sulco do risco da régua'),
      clara: luz(`${r}::before`, /^-([\d.]+)px -[\d.]+px ([\d.]+)px var\(--color-relief-light\)/, 'a luz do risco da régua'),
      escura: luz(`${r}::before`, /, ([\d.]+)px [\d.]+px ([\d.]+)px var\(--color-relief-shade\)$/, 'a sombra do risco da régua'),
    },
    apaga: mov(`${r}::before, ${r} > b`, 'opacity'),
    dica: {
      altura: n(dica, 'height'), lados: px(v(dica, 'padding').split(' ')[1]), fim: n(dica, 'inset-inline-end'), escala: escala(v(dica, 'transform'), 'a dica da régua'),
      texto: { ...letra(letraDaDica, letraDaDica * 1.22, v(dica, 'font-weight')), letterSpacing: arredonda(parseFloat(v(dica, 'letter-spacing')) * letraDaDica) },
      // A letra do aparelho a aumenta até onde ela ainda cabe no disco.
      cresceAte: arredonda((n(dica, 'height') * 0.72) / (letraDaDica * 1.22)),
      cresce: mov(dica, 'transform'), some: mov(dica, 'opacity'),
    },
  };
}
{
  // A barra flutuante de abas. Recolhida, fica só com os ícones.
  const daMargem = /^0 (\d+)px calc\((\d+)px \+ var\(--safe-bottom, 0px\)\)$/.exec(v('.ob-tabbar', 'margin')) ?? falha('A margem da barra de abas mudou de forma.');
  const recolhida = '.ob-app[data-recuou="sim"] .ob-tabbar';
  const [, maior, menor, meio] = /^min\((\d+)px, max\((\d+)px, 50% - (\d+)px\)\)$/.exec(v(recolhida, 'margin-inline')) ?? falha('A barra recolhida mudou de forma.');
  const [recCima, recLados] = v(recolhida, 'padding').split(' ').map(px);
  const [espera, anda] = acha(le('src/aba.js'), /const SEGURA = (\d+), ANDA = (\d+);/, 'o gesto de segurar a aba');
  const [cima, lados_, baixo] = lados(v('.ob-aba-grande', 'padding'));
  const nome = n('.ob-aba-grande', 'font-size');
  const marca = /const MARCA = \{ duration: (\d+), easing: "([^"]+)" \}/.exec(JSX) ?? falha('O movimento da marca das abas mudou de forma.');
  usa('.ob-tabbar', 'box-shadow', 'var(--shadow-popover)', 'TabItem');
  usa('.ob-tabbar', 'background', 'var(--color-overlay)', 'TabItem');
  usa('.ob-marca', 'box-shadow', 'var(--shadow-inset-sm)', 'TabItem');
  usa('.ob-aba-grande', 'box-shadow', 'var(--shadow-popover)', 'TabItem');
  const [abaCima, abaLados] = lados(v('.ob-tab', 'padding'));
  pecas.TabItem = {
    lados: Number(daMargem[1]), baixo: Number(daMargem[2]), dentro: n('.ob-tabbar', 'padding'), vao: n('.ob-tabbar', 'gap'), raio: n('.ob-tabbar', 'border-radius'),
    aba: { altura: n('.ob-tab', 'min-height'), cima: abaCima, lados: abaLados, vao: n('.ob-tab', 'gap'), raio: n('.ob-tab', 'border-radius'), icone: acha(JSX, /className="ob-tab__icon">[^<]*<Icon name=\{icon\} size=\{(\d+)\}/, 'o ícone da aba')[0], caixa: { largura: n('.ob-tab__icon', 'width'), altura: n('.ob-tab__icon', 'height') }, ...letra(n('.ob-tab', 'font-size'), n('.ob-tab', 'font-size') * Number(v('.ob-tab', 'line-height')), v('.ob-tab', 'font-weight')) },
    selo: { cima: n('.ob-tab__badge', 'top'), direita: n('.ob-tab__badge', 'inset-inline-end') },
    recuada: { maior: Number(maior), menor: Number(menor), meio: Number(meio), cima: recCima, lados: recLados, altura: n('.ob-app[data-recuou="sim"] .ob-tab', 'min-height') },
    recua: mov('.ob-app:has(.ob-topo) .ob-tabbar', 'margin'), cor: mov('.ob-app:has(.ob-topo) .ob-tab', 'color'), desliza: { duracao: Number(marca[1]), curva: curva(marca[2]) },
    segura: {
      espera, anda, vao: n('.ob-aba-grande', 'gap'), minimo: n('.ob-aba-grande', 'min-width'), margem: acha(v('.ob-aba-grande', 'max-width'), /^calc\(100% - (\d+)px\)$/, 'a largura do quadro da aba')[0], cima, lados: lados_, baixo, raio: n('.ob-aba-grande', 'border-radius'), icone: n('.ob-aba-grande svg', 'width'),
      nome: { ...letra(nome, nome * Number(v('.ob-aba-grande', 'line-height')), v('.ob-aba-grande', 'font-weight')), letterSpacing: arredonda(parseFloat(v('.ob-aba-grande', 'letter-spacing')) * nome) }, entra: mov('.ob-aba-grande', 'ob-aba-grande', 'animation'),
    },
  };
}
/** `color-mix(in srgb, <cor> 11%, transparent)` já resolvido em rgba. A cor pode ser uma variável com reserva. */
function mistura(valor, tema) {
  const [, nome, reserva, parte] = /^color-mix\(in srgb, var\(--aui-(\w+), (#[0-9a-f]{6})\) (\d+)%, transparent\)$/i.exec(valor) ?? falha(`Mistura de cor fora do formato: ${valor}`);
  const hex = CSS.some((r) => `--aui-${nome}` in r.props) ? noTema(`color-${nome}`, tema) : reserva;
  return `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')}, ${Number(parte) / 100})`;
}
{
  // O NavItem no celular: uma peça solta dentro do cartão da tela.
  const nav = '.ob .ob-app__body .ob-card--flush .ob-nav';
  const grande = '.ob-app[data-letra="grande"] .ob-app__body .ob-card--flush .ob-nav';
  usa(nav, 'box-shadow', 'var(--shadow-raised-sm)', 'NavItem');
  usa(`${nav}:active`, 'box-shadow', 'var(--shadow-inset-sm)', 'NavItem');
  usa('.ob-marca', 'box-shadow', 'var(--shadow-inset-sm)', 'NavItem');
  usa('.ob-nav[aria-current="page"] > svg, .ob-nav[aria-current="page"] .ob-nav__count', 'color', 'var(--color-accent)', 'NavItem');
  const linha = Number(v('.ob-nav', 'line-height'));
  const [nome, conta] = [n('.ob-nav', 'font-size'), n('.ob-nav__count', 'font-size')];
  pecas.NavItem = {
    altura: n(nav, 'height'), lados: px(v(nav, 'padding').split(' ')[1]), vao: n('.ob-nav', 'gap'), entre: n('.ob .ob-app__body .ob-card--flush:has(.ob-nav)', 'gap'),
    nome: letra(nome, nome * linha, v('.ob-nav', 'font-weight')), pesoDoAtual: v('.ob-nav[aria-current="page"]', 'font-weight'),
    conta: { ...letra(conta, conta * linha), largura: acha(v('.ob-nav__count', 'max-width'), /^(\d+)%$/, 'a largura da conta do NavItem')[0] / 100 },
    aperta: mov('.ob-nav', 'box-shadow'),
    grande: { altura: n(grande, 'min-height'), cima: n(grande, 'padding-block'), nome: acha(v('.ob-app[data-letra="grande"] .ob-nav__label', 'flex'), /^1 1 (\d+)%$/, 'o nome do NavItem com letra grande')[0] / 100 },
  };
}
{
  const caixa = '.ob .ui-tagc .ui-tagc__box.ui-tagc__box';
  const inicial = '.ob .ui-tagc .ui-tagc__avatar.ui-tagc__avatar';
  usa('.ob .ui-tagc .ui-tagc__chip', 'box-shadow', 'var(--shadow-raised-sm)', 'TagInput');
  usa(inicial, 'box-shadow', 'var(--sombra-inicial)', 'TagInput');
  const [cima, lados_] = v(caixa, 'padding').split(' ').map(px);
  const [inicio, fim] = v('.ob .ui-tagc .ui-tagc__chip', 'padding-inline').split(' ').map(px);
  const escuro = ':where(.dark, [data-theme="dark"]) .ui-tagc';
  const dosTemas = (prop) => ({ dark: valorDe(TGC, escuro, prop), light: valorDe(TGC, '.ui-tagc', prop) });
  const pisca = animacao(valorDe(TGC, '.ui-tagc__chip[data-flash]', 'animation'), 'ui-tagc-flash');
  const fonte = le('src/itens/tag-input-clean.tsx');
  const [grade, sinal_] = acha(fonte, /<svg viewBox="0 0 (\d+) \d+" width="(\d+)" height="\d+" aria-hidden="true">\s*<path d="M3 3l6 6M9 3l-6 6"/, 'o sinal de remover da ficha');
  pecas.TagInput = {
    altura: n(caixa, 'min-height'), vao: n(caixa, 'gap'), cima, lados: lados_, raio: n(caixa, 'border-radius'), fonte: n('.ob-touch .ui-tagc', '--fs'),
    ficha: {
      altura: n('.ob-touch .ui-tagc__chip', 'height'), inicio, fim, vao: px(valorDe(TGC, '.ui-tagc__chip', 'gap')), ...letra(n('.ob-touch .ui-tagc__chip', 'font-size'), px(valorDe(TGC, '.ui-tagc', 'line-height'))),
      entra: { ...movimento(valorDe(TGC, '.ui-tagc__chip', 'animation'), 'ui-tagc-in', () => valorDe(TGC, '.ui-tagc', '--ui-tagc-ease')), de: escala(valorDe(TGC, 'from', 'transform', '@keyframes ui-tagc-in'), 'a entrada da ficha') },
      marcada: dosTemas('--ui-tagc-chip-armed'), repetida: dosTemas('--ui-tagc-flash'), pisca,
    },
    // O ícone "x" do conjunto é o mesmo desenho, em uma grade de 24.
    remove: { tamanho: n('.ob-touch .ui-tagc__remove', 'width'), alcance: -px(valorDe(TGC, '.ui-tagc__remove::before', 'inset')), icone: sinal_, traco: Number(valorDe(TGC, '.ui-tagc__remove svg', 'stroke-width')) * 24 / grade },
    entrada: { altura: n('.ob-touch .ui-tagc__input', 'height'), minimo: n('.ob .ui-tagc .ui-tagc__input', 'min-width'), lados: px(valorDe(TGC, '.ui-tagc__input', 'padding').split(' ')[1]) },
    inicial: { tamanho: n(inicial, 'width'), fontSize: px(valorDe(TGC, '.ui-tagc__avatar', 'font-size')), fontWeight: v(inicial, 'font-weight'), sombra: { dark: v('.ob', '--sombra-inicial'), light: v('[data-theme="light"] .ob, [data-theme="light"].ob', '--sombra-inicial') } },
  };
}
{
  const [cima, lados_] = v('.ob .ui-tac .ui-tac__input', 'padding').split(' ').map(px);
  const fonte = le('src/itens/text-area-clean.tsx');
  const [icone, traco] = acha(fonte, /function ExpandIcon\(\) \{\s*return \(\s*<svg viewBox="0 0 24 24" width="(\d+)" height="\d+" fill="none" stroke="currentColor" strokeWidth="([\d.]+)"/, 'o ícone de mais espaço');
  const padrao = (prop) => acha(fonte, new RegExp(`\\b${prop} = (\\d+)`), `o padrão de ${prop}`)[0];
  pecas.TextArea = {
    raio: n('.ob .ui-tac .ui-tac__box.ui-tac__box', 'border-radius'), cima, lados: lados_, fonte: n('.ob-touch .ui-tac', '--fs'), linha: n('.ob-touch .ui-tac', '--lh'),
    linhas: { minimo: padrao('minRows'), maximo: padrao('maxRows'), aberto: padrao('expandedRows') },
    espaco: { tamanho: n('.ob-touch .ui-tac__expand', 'width'), alcance: -n('.ob-touch .ui-tac__expand::before', 'inset'), canto: px(valorDe(TAC, '.ui-tac__expand', 'top')), recuo: n('.ob-touch .ui-tac[data-expandable] .ui-tac__input', 'padding-inline-end'), icone, traco },
    desliza: movimento(valorDe(TAC, '.ui-tac__input[data-gliding]', 'transition'), 'height', () => valorDe(TAC, '.ui-tac', '--ui-tac-ease')),
  };
}
{
  const [raio] = acha(v('.ob :is(.ui-tfc, .ui-tac, .ui-selc, .ui-nmic, .ui-tagc, .ui-fldc, .ui-chkc)[data-invalid]::before', 'border-radius'), /^calc\(var\(--h, (\d+)px\) \/ 2 \+ var\(--folga\)\)$/, 'o canto da gaveta');
  // A área de texto e a de etiquetas não têm altura fixa: a gaveta delas tem o mesmo canto do FormField.
  pecas.FormField = { raio: raio / 2, obrigatorio: px(valorDe(FLD, '.ui-fldc__required', 'margin-inline-start')) };
  if (Number(valorDe(FLD, '.ui-fldc[data-disabled]', 'opacity')) !== pecas.TextField.desligado) falha('O FormField desligado mudou. Ajuste FormField em native/src/pecas.');
  // O nome, o aviso e o pé são os mesmos do TextField: uma peça só desenha os quatro.
  const { rotulo, opcional, pe } = pecas.TextField;
  for (const [css, nome] of [[TGC, 'ui-tagc'], [TAC, 'ui-tac'], [FLD, 'ui-fldc']]) {
    const mede = (seletor, prop) => px(valorDe(css, `.${nome}${seletor}`, prop));
    const iguais = mede('', 'gap') === rotulo.vao && mede('', 'font-size') === rotulo.fontSize && mede('', 'line-height') === rotulo.lineHeight && valorDe(css, `.${nome}__label`, 'font-weight') === rotulo.fontWeight
      && mede('__optional', 'font-size') === opcional.fontSize && mede('__foot', 'gap') === pe.vao && mede('__message', 'font-size') === pe.fontSize && mede('__message', 'line-height') === pe.lineHeight;
    if (!iguais) falha(`O nome ou o pé de .${nome} ficou diferente do TextField. Ajuste EmVolta em native/src/interno.`);
  }
}
{
  // A folha do celular. As variáveis --folha-* mudam por tema e só existem dentro dela.
  const doTema = { dark: CSS.find((r) => r.seletor === '.ob .ob-sheet, .ob-sheet')?.props, light: CSS.find((r) => r.seletor === '[data-theme="light"] .ob-sheet')?.props };
  if (!doTema.dark || !doTema.light) falha('Não achei as variáveis da folha.');
  const porTema_ = (texto_) => Object.fromEntries(Object.entries(doTema).map(([tema, props]) => [tema, texto_.replace(/var\((--folha-[a-z]+)\)/g, (_, nome) => props[nome] ?? falha(`Falta ${nome} no tema ${tema}.`))]));
  const traco = '.ob-sheet__grip::before';
  // A cor é a de um diálogo: no escuro, um degrau mais clara que a tela; no claro, a da tela. É o `Base` sem `cor`.
  usa('.ob-sheet', 'background', 'var(--color-page)', 'Folha');
  if (doTema.light['--color-page'] !== 'inherit') falha('A folha deixou de ter a cor da tela no claro. Ajuste a cor do Base em native/src/interno/Folha.tsx.');
  usa(traco, 'background', 'var(--color-border-strong)', 'Folha');
  usa('.ob-sheet__grip[data-toque]::before', 'background', 'var(--color-muted)', 'Folha');
  if (!v('.ob-sheet__grip', 'margin').includes('calc(12px + var(--folha-vao) - var(--touch-target))')) falha('O espaço entre o traço e o título da folha mudou de forma.');
  const js = le('src/folha.js');
  const [umTerco, partes, velocidade] = acha(js, /PARTE = (\d+) \/ (\d+), VELOCIDADE = ([\d.]+);/, 'quanto fecha a folha');
  const [folga, curto] = acha(js, /FOLGA = (\d+), CURTO = (\d+);/, 'a folga do arrasto');
  const [cede, desce] = acha(js, /RESISTE = (\d+), ACENO = (\d+);/, 'quanto a folha cede');
  const [, volta, curvaDaVolta] = /VOLTA = \{ duration: (\d+), easing: "([^"]+)" \}/.exec(js) ?? falha('Não achei a volta da folha.');
  const [maximo, minimo] = acha(js, /Math\.min\((\d+), Math\.max\((\d+), v > 0/, 'o tempo de fechar a folha');
  const [x1, y1, dobro, x2, y2] = acha(js, /cubic-bezier\(([\d.]+), \$\{\(([\d.]+) \* Math\.min\((\d+), .*?\}, ([\d.]+), ([\d.]+)\)`/, 'a curva de fechar a folha');
  const [auge, aceno] = acha(js, /ACENO\}px`, offset: ([\d.]+) \}.*?duration: (\d+), easing: "ease-out"/, 'o aceno da folha');
  const [solta] = acha(js, /de\.andou \? 0 : (\d+)/, 'o tempo do traço depois do toque');
  const [espera] = acha(js, /volta\(folha, veu, y\); \}, (\d+)\)/, 'a espera por quem fecha a folha');
  const [clareia, sai] = acha(MOVIMENTO, /translate: "0 105%" \}\], s\?\.ms \?\? \(veu \? (\d+) : (\d+)\)/, 'a saída da folha');
  if (clareia !== pecas.Veu.some.duracao) falha('O véu da folha passou a sair em outro tempo.');
  pecas.Folha = {
    raio: px(v('.ob-sheet', 'border-radius').split(' ')[0]), cima: n(traco, 'top'), lados: tokens.espaco.cardPadding,
    // A partir desta letra, o texto de apoio rola com a lista.
    letraGrande: n('.ob-sheet', '--folha-letra'),
    sombra: porTema_(v('.ob-sheet', 'box-shadow')),
    pegador: { largura: n(traco, 'width'), altura: n(traco, 'height'), vao: n('.ob-sheet', '--folha-vao'), alarga: Number(v('.ob-sheet__grip[data-toque]::before', 'scale').split(' ')[0]), responde: mov(traco, 'scale') },
    arrasta: {
      parte: umTerco / partes, velocidade, folga, curto, cede, volta: { duracao: Number(volta), curva: curva(curvaDaVolta) },
      fecha: { maximo, minimo, curva: [x1, y1, x2, y2], dobro, espera }, aceno: { desce, auge, duracao: aceno, curva: curva('ease-out'), solta },
    },
    sobe: mov('.ob-sheet', 'ob-folha-sobe', 'animation'), desce: { duracao: sai, curva: pecas.Veu.some.curva },
  };
}
{
  // O topo de uma tela do celular: solto no começo, e preso, com fundo e sombra, depois que ela rola.
  const preso = '.ob-app[data-rolou="sim"] .ob-topo';
  const presoGrande = '.ob-app[data-rolou="sim"] .ob-topo .ob-appbar--large .ob-appbar__title, .ob-app[data-rolou="sim"] .ob-appbar--large.ob-topo .ob-appbar__title';
  const soltoGrande = '.ob-app[data-letra="grande"]:not([data-rolou="sim"]) .ob-topo';
  usa(preso, 'background', 'var(--color-overlay)', 'Topo');
  usa(preso, 'box-shadow', 'var(--shadow-popover)', 'Topo');
  /** "calc(var(--safe-top) - 2px …)": o que se soma à margem do aparelho. */
  const daArea = (seletor, prop) => {
    const [, sinal__, quanto] = /^calc\(var\(--safe-top\) ([+-]) (\d+)px/.exec(v(seletor, prop)) ?? falha(`${prop} de "${seletor}" mudou de forma.`);
    return Number(quanto) * (sinal__ === '-' ? -1 : 1);
  };
  const [grande, comum] = [n('.ob-appbar--large .ob-appbar__title', 'font-size'), n('.ob-appbar__title', 'font-size')];
  const titulo = (tamanho, linha) => ({ ...letra(tamanho, tamanho * Number(linha), v(comTitulo, 'font-weight')), letterSpacing: arredonda(parseFloat(v(comTitulo, 'letter-spacing')) * tamanho) });
  const [desce, some] = acha(FOLHA, /@keyframes ob-topo-prende \{ from \{ transform: translateY\(-(\d+)px\); opacity: ([\d.]+)/, 'o movimento do topo');
  pecas.Topo = {
    lados: n('.ob-appbar', 'padding-inline'), vao: tokens.espaco.elementGap, altura: daArea('.ob-appbar.ob-topo', 'min-height'), titulo: titulo(comum, v('.ob-appbar__title', 'line-height')),
    grande: { cima: daArea('.ob-appbar--large.ob-topo', 'padding-top'), baixo: n('.ob-appbar--large', 'padding-bottom'), titulo: titulo(grande, v('.ob-appbar--large .ob-appbar__title', 'line-height')) },
    preso: {
      cima: daArea(preso, 'padding-top'), raio: Number(/ (\d+)px$/.exec(v(preso, 'border-radius'))[1]), altura: daArea('.ob-app[data-rolou="sim"] .ob-appbar.ob-topo', 'min-height'), baixo: n('.ob-app[data-rolou="sim"] .ob-appbar.ob-topo', 'padding-bottom'),
      grande: { baixo: n('.ob-app[data-rolou="sim"] .ob-appbar--large.ob-topo', 'padding-bottom'), recuo: n(presoGrande, 'padding-inline-start'), fontSize: n(presoGrande, 'font-size') },
      entra: { ...mov(preso, 'ob-topo-prende', 'animation'), desce, some },
    },
    corpo: { lados: n('.ob-app__body', 'padding-inline'), baixo: tokens.espaco.cardPadding, comBarra: n('.ob-app:has(.ob-topo):has(.ob-tabbar) .ob-app__body', 'padding-bottom'), cima: daArea('.ob-topo ~ .ob-app__body', 'padding-top'), grande: daArea('.ob-appbar--large.ob-topo ~ .ob-app__body', 'padding-top') },
    letra: { linha: Number(v(`${soltoGrande} .ob-appbar__title`, 'line-height')), baixo: n(`${soltoGrande}.ob-appbar`, 'padding-bottom'), corpo: acha(v('.ob-app[data-letra="grande"] .ob-topo ~ .ob-app__body', 'padding-top'), /\) \+ (\d+)px \+ var\(--respiro/, 'o corpo com letra grande')[0] },
  };
}
{
  // O Calendar. A janela dos dias passa um pouco da grade, para a sombra do disco caber, e é a mesma folga do sulco.
  usa('.ob-cal', 'box-shadow', 'var(--shadow-raised-lg)', 'Calendar');
  usa('.ob-cal__sulco', 'box-shadow', 'var(--shadow-inset)', 'Calendar');
  usa('.ob-cal__agenda', 'box-shadow', 'var(--shadow-inset)', 'Calendar');
  usa('.ob-cal__disco::before', 'box-shadow', 'var(--shadow-raised-sm)', 'Calendar');
  const hoje = '.ob-cal__botao[aria-current]:not([data-escolhido])';
  usa(`${hoje}::before`, 'box-shadow', 'var(--shadow-inset-sm)', 'Calendar');
  usa('.ob-cal__pontos i', 'background', 'var(--color-primary)', 'Calendar');
  usa('.ob-cal__agenda li::before', 'background', 'var(--color-primary)', 'Calendar');
  usa('.ob-cal__botao:is([data-escolhido], :active)', 'color', 'var(--color-accent)', 'Calendar');
  usa('.ob-cal__botao[data-outro]', 'color', 'var(--color-muted)', 'Calendar');
  const raio = (seletor) => tokens.raio[/^var\(--radius-(.+)\)$/.exec(v(seletor, 'border-radius'))?.[1]] ?? falha(`O canto de "${seletor}" mudou de forma.`);
  const [cima, lados_, baixo] = v('.ob-cal__sulco', 'padding').split(' ').map(px);
  const [sobraCima, sobraLados] = v('.ob-cal__janela', 'padding').split(' ').map(px);
  if (sobraLados !== lados_ || sobraCima !== baixo) falha('A folga em volta dos dias mudou. Ajuste Calendar em native/src/pecas.');
  const [agendaCima, agendaLados] = v('.ob-cal__agenda', 'padding').split(' ').map(px);
  const [daLinha, daAgenda] = acha(v('.ob-cal__agenda', 'height'), /^calc\(var\(--itens\) \* (\d+)px \+ (\d+)px\)$/, 'a altura da agenda do Calendar');
  if (daAgenda !== 2 * agendaCima) falha('A altura da agenda do Calendar mudou de forma.');
  const doTexto = (seletor, linha = n(seletor, 'line-height')) => letra(n(seletor, 'font-size'), linha, CSS.find((r) => r.seletor === seletor)?.props['font-weight']);
  const comEspaco = (seletor) => ({ ...doTexto(seletor), letterSpacing: arredonda(parseFloat(v(seletor, 'letter-spacing')) * n(seletor, 'font-size')) });
  const dia = n('.ob-cal__botao', 'font-size');
  const entra = '.ob-cal :is(.ob-cal__numero, .ob-cal__nome, ul)[data-entra]';
  const deLado = n('.ob-cal__dias[data-entra="frente"]', '--de');
  if (n('.ob-cal__dias[data-entra="tras"]', '--de') !== -deLado) falha('A troca de mês do Calendar mudou.');
  pecas.Calendar = {
    largura: n('.ob-cal', 'max-width'), dentro: n('.ob-cal', 'padding'), vao: n('.ob-cal', 'gap'), raio: raio('.ob-cal'),
    topo: { vao: n('.ob-cal__topo', 'gap'), entre: n('.ob-cal__acoes', 'gap') },
    data: { vao: n('.ob-cal__data', 'gap'), recuo: n('.ob-cal__numero', 'margin-inline-start'), numero: comEspaco('.ob-cal__numero'), entre: n('.ob-cal__nome', 'gap'), nome: comEspaco('.ob-cal__nome strong'), mes: doTexto('.ob-cal__nome small') },
    sulco: { cima, lados: lados_, baixo, raio: raio('.ob-cal__sulco') },
    letras: { ...doTexto('.ob-cal__letras'), baixo: n('.ob-cal__letras', 'padding-bottom') },
    linha: n('.ob-cal', '--cal-linha'), disco: { tamanho: n('.ob-cal__disco::before', 'height'), raio: raio('.ob-cal__disco::before') },
    dia: {
      ...letra(dia, dia * linhaBase, v('.ob-cal__botao', 'font-weight')), baixo: px(v('.ob-cal__botao', 'padding').split(' ')[2]),
      pesoDoEscolhido: v('.ob-cal__botao:is([data-escolhido], :active)', 'font-weight'), pesoDeHoje: v(hoje, 'font-weight'), pesoDoOutroMes: v('.ob-cal__botao[data-outro]', 'font-weight'),
      foco: n('.ob .ob-cal__botao:focus-visible', 'outline-offset'),
    },
    pontos: { tamanho: n('.ob-cal__pontos i', 'width'), vao: n('.ob-cal__pontos', 'gap'), baixo: n('.ob-cal__pontos', 'bottom'), ate: acha(CALENDARIO, /Math\.min\((\d+), quantos\)/, 'quantos pontos um dia mostra')[0] },
    pe: { vao: n('.ob-cal__pe', 'gap') },
    agenda: {
      linhas: acha(CALENDARIO, /LINHAS = (\d+)/, 'quantas linhas a agenda mostra')[0], raio: n('.ob-cal__agenda', 'border-radius'), cima: agendaCima, lados: agendaLados,
      recuo: n('.ob-cal__agenda li', 'padding-inline-start'), vao: n('.ob-cal__agenda li', 'gap'), texto: letra(n('.ob-cal__agenda li', 'font-size'), daLinha), titulo: v('.ob-cal__agenda li b', 'font-weight'), hora: letra(n('.ob-cal__agenda li time', 'font-size'), daLinha),
      barra: { cima: n('.ob-cal__agenda li::before', 'top'), largura: n('.ob-cal__agenda li::before', 'width'), altura: n('.ob-cal__agenda li::before', 'height'), raio: n('.ob-cal__agenda li::before', 'border-radius') },
    },
    anda: mov('.ob-cal__dias', 'transform'), aparece: mov('.ob-cal__dias .ob-cal__semana', 'opacity'), some: mov('.ob-cal__dias .ob-cal__semana[data-fora]', 'opacity'),
    entra: { ...mov(entra, 'ob-cal-troca', 'animation'), de: acha(FOLHA, /@keyframes ob-cal-troca \{ from \{ opacity: 0; filter: blur\(\d+px\); translate: 0 (\d+)px;/, 'a entrada da data')[0] },
    mes: { ...mov('.ob-cal__dias[data-entra]', 'ob-cal-mes', 'animation'), de: deLado },
  };
}
{
  // As peças de assistente: a voz, a conversa, a faixa de horários, o botão que vira resposta e o que está incluído.
  const VOZ = le('src/voz.jsx');
  const DIA = le('src/dia.jsx');
  const raio = (seletor, prop = 'border-radius') => tokens.raio[semPrefixo(/^var\(--(radius-.+)\)$/.exec(v(seletor, prop))?.[1] ?? falha(`O canto de "${seletor}" mudou de forma.`), 'radius')];
  const doTexto = (seletor, daBase = seletor) => letra(n(seletor, 'font-size'), n(seletor, 'line-height'), CSS.find((r) => r.seletor === daBase && 'font-weight' in r.props)?.props['font-weight']);
  /** As contas de desenho são as mesmas, escritas em src/interno. Se um número delas mudar na biblioteca, o script para. */
  const conta = (fonte, comeco, fim, numeros, arquivo) => {
    const i = fonte.indexOf(comeco);
    const f = fonte.indexOf(fim, i);
    if (i < 0 || f < 0) falha(`Não achei a conta "${comeco}" na biblioteca.`);
    const achados = (fonte.slice(i, f).replace(/\/\/.*$/gm, '').match(/(?<![\w.])\d+(?:\.\d+)?/g) ?? []).join(' ');
    if (achados !== numeros) falha(`A conta "${comeco}" mudou: ${achados}\nAjuste native/src/interno/${arquivo} e os números dela em scripts/tokens.mjs.`);
  };
  const keyframe = (nome, padrao) => acha(FOLHA, new RegExp(`@keyframes ${nome} \\{ ${padrao}`), `o movimento ${nome}`);
  const sombraDaTecla = Object.fromEntries([['dark', '.ob'], ['light', '[data-theme="light"] .ob, [data-theme="light"].ob']].map(([tema, seletor]) => [tema, v(seletor, '--sombra-tecla')]));

  // A gaveta do erro para o que não é um campo comum: não há sulco em volta, e a mensagem abre embaixo.
  const texto = '.ob .ob-falha__gaveta > p, .ob-falha__gaveta > p';
  const [cima, baixo] = v('.ob-falha__gaveta p > span', 'padding-block').split(' ').map(px);
  const [sinalDaFalha] = acha(le('src/miudos.jsx'), /<Desenho nome="alert" size=\{(\d+)\} \/>/, 'o sinal da gaveta');
  usa('.ob-falha[data-erro]', 'background', 'var(--color-danger-soft)', 'Gaveta');
  usa('.ob-falha[data-erro]', 'box-shadow', 'var(--shadow-inset-sm)', 'Gaveta');
  usa(texto, 'color', 'var(--color-danger)', 'Gaveta');
  const lado = n(texto, 'padding-inline');
  pecas.Falha = {
    raio: n('.ob-falha', 'border-radius'), sobraCima: 0, sobraLados: 0, cima, baixo, inicio: lado + sinalDaFalha + n(texto, 'gap'), fim: lado,
    letra: doTexto(texto), icone: { tamanho: sinalDaFalha, cima: n('.ob-falha__gaveta svg', 'margin-top'), inicio: lado },
  };

  // VoiceDial e VoiceBar
  const chega = '.ob-voz__palavra';
  if (!/@keyframes ob-voz-chega \{ from \{ opacity: 0; filter: blur\(\d+px\); \} \}/.test(FOLHA)) falha('A entrada das palavras mudou de forma.');
  const afunda = (trecho) => acha(VOZ, trecho, 'o aperto do botão da voz')[0];
  const [quando, dura, ...comCurva] = acha(VOZ, /offset: ([\d.]+), transform: [\s\S]*?duration: (\d+), easing: "cubic-bezier\(([\d.]+), ([\d.]+), ([\d.]+), ([\d.]+)\)"/, 'o aperto do botão da voz');
  const [riscos, meio, dentro, fora, salto, passo, barras, amostras, guarda] = acha(VOZ, /const RISCOS = (\d+), MEIO = (\d+), DENTRO = (\d+), FORA = (\d+), SALTO = (\d+), PASSO = (\d+), BARRAS = (\d+), AMOSTRAS = (\d+), GUARDA = ([\d.]+);/, 'as medidas da voz');
  conta(VOZ, 'export function gota', '\n}', '0 0.05 0.15 0.05 28 27 5 1 1 6 1.7 0.8 4 1.2 0 0 2 1 1 2 1 0 0 1 1', 'contasDaVoz.ts');
  conta(VOZ, 'export function volume', '\n}', '1 0 0.28 0.14 2.6', 'contasDaVoz.ts');
  conta(VOZ, 'const aperto =', '\n', '0.34 2 1 0', 'contasDaVoz.ts');
  conta(VOZ, 'function desenhaMostrador', '\n}', '0 0.5 0.5 0.9 7 0.37 4 0.8 1 1 1 1 0.35 0.65 0 1 0.32 3', 'contasDaVoz.ts');
  conta(VOZ, 'function desenhaFita', '\n}', '1.001 1 0.5 0.5 2.6 0 1 0.5 1 0.055 1.6 1 0.6 0.42 0.12 2 0.1 0.9 1 3', 'contasDaVoz.ts');
  conta(VOZ, 'const m = {', '\n    motor.current', '1.2 0 0 0 0 0 0 0 0 0 0.05 1000 0 1 20 9 1 0 0.5 0 1 0 1 7 0.004 0 0 0', 'contasDaVoz.ts');
  conta(VOZ, 'for (const k of VIVOS) m[k] = novo', '\n', '1 0', 'contasDaVoz.ts');
  conta(VOZ, 'm.voz = 0.5;', '\n', '0.5 0.25 0.35 0.21', 'contasDaVoz.ts');
  const botao = '.ob-voz__botao';
  usa(botao, 'box-shadow', 'var(--shadow-dial-knob)', 'VoiceDial');
  usa(`${botao}:active:not(:disabled)`, 'box-shadow', 'var(--shadow-raised-sm)', 'VoiceDial');
  usa(`${botao}::before`, 'box-shadow', 'var(--shadow-inset)', 'VoiceDial');
  usa(`${botao} line`, 'stroke', 'var(--color-border-strong)', 'VoiceDial');
  usa(`${botao} path`, 'fill', 'var(--color-primary)', 'VoiceDial');
  usa(`${botao}[data-estado="idle"] path`, 'fill', 'var(--color-muted)', 'VoiceDial');
  const fala = '.ob .ob-voz__fala > p, .ob-voz__fala > p';
  pecas.VoiceDial = {
    tamanho: acha(v(botao, 'width'), /^min\((\d+)px, 100%\)$/, 'o tamanho do VoiceDial')[0], vao: n('.ob-voz', 'gap'), poco: parseFloat(v(`${botao}::before`, 'inset')) / 100,
    riscos, meio, dentro, fora, salto, traco: Number(v(`${botao} line`, 'stroke-width')),
    apertado: escala(v(`${botao}:active:not(:disabled)`, 'transform'), 'VoiceDial'), desligado: Number(v(`${botao}:disabled`, 'opacity')), aperta: mov(botao, 'transform'),
    toque: { quando, duracao: dura, curva: comCurva, escala: afunda(/afunda\(e\.currentTarget, ([\d.]+), "--shadow-raised-sm"\)/) },
    fala: { ...doTexto(fala), vao: n('.ob-voz__fala', 'gap'), altura: n('.ob-voz__fala', 'min-height'), algarismos: acha(v(fala, 'max-width'), /^(\d+)ch$/, 'a largura da fala')[0] },
    palavra: { passo, ...mov(chega, 'ob-voz-chega', 'animation') }, cor: mov(fala, 'color'),
  };
  const fita = '.ob-voz__fita';
  const barra = '.ob-voz__barras > i';
  usa(fita, 'box-shadow', 'var(--shadow-inset)', 'VoiceBar');
  usa(`${fita} > button`, 'box-shadow', 'var(--shadow-raised-sm)', 'VoiceBar');
  usa(`${fita} > button:active:not(:disabled)`, 'box-shadow', 'var(--shadow-inset-sm)', 'VoiceBar');
  usa(barra, 'background', 'var(--color-border-strong)', 'VoiceBar');
  usa(`${fita}:not([data-estado="idle"]) ${barra}`, 'background', 'var(--color-primary)', 'VoiceBar');
  usa(`${fita}:not([data-estado="idle"]) > button`, 'color', 'var(--color-accent)', 'VoiceBar');
  const [inicioDaFita, fimDaFita] = v(fita, 'padding-inline').split(' ').map(px);
  pecas.VoiceBar = {
    cima: n(fita, 'padding-block'), inicio: inicioDaFita, fim: fimDaFita, vao: n(fita, 'gap'), botao: n(`${fita} > button`, 'width'), icone: acha(VOZ, /"mic" : "square"\} size=\{(\d+)\}/, 'o ícone do VoiceBar')[0],
    aperta: mov(`${fita} > button`, 'box-shadow'), toque: { escala: afunda(/afunda\(e\.currentTarget, ([\d.]+), "--shadow-inset-sm"\)/) },
    barras, amostras: Math.ceil(guarda * amostras), altura: n('.ob-voz__barras', 'height'), barra: { largura: n(barra, 'width'), altura: n(barra, 'height'), raio: n(barra, 'border-radius') },
    cor: mov(barra, 'background-color'), desligado: Number(v(`${fita}[data-parada]`, 'opacity')),
  };

  // Conversation. O campo é o mesmo do AskBar.
  const balao = '.ob-conversa__balao';
  const pontos = '.ob-conversa__espera > i';
  const campoDoPedido = '.ob-pede__campo';
  const entrada = '.ob .ob-pede__campo > input, .ob-pede__campo > input';
  usa(balao, 'box-shadow', 'var(--sombra-tecla)', 'Conversation');
  usa(`${balao}[data-de="me"]`, 'box-shadow', 'var(--shadow-inset-sm)', 'Conversation');
  usa(campoDoPedido, 'box-shadow', 'var(--shadow-inset)', 'Conversation');
  usa('.ob-pede__envia', 'box-shadow', 'var(--shadow-raised-sm)', 'Conversation');
  usa('.ob-pede__envia', 'color', 'var(--color-primary)', 'Conversation');
  usa('.ob-falha[data-erro] > .ob-conversa__campo.ob-conversa__campo', 'box-shadow', 'var(--shadow-lid)', 'Conversation');
  const [balaoCima, balaoLados] = v(balao, 'padding').split(' ').map(px);
  const [campoCima, campoFim, , campoInicio] = lados(v(campoDoPedido, 'padding'));
  const [surge] = keyframe('ob-pede-surge', String.raw`from \{ opacity: 0; translate: 0 (\d+)px; \} \}`);
  const [pico, fraco, , meioDoPulso, , sobe] = keyframe('ob-conversa-pulsa', String.raw`0%, (\d+)%, 100% \{ opacity: ([\d.]+); translate: (0) 0; \} (\d+)% \{ opacity: (1); translate: 0 -(\d+)px; \} \}`);
  const [voltaDoPulso] = acha(v(pontos, 'animation'), /^ob-conversa-pulsa ([\d.]+)s ease-in-out infinite$/, 'o pulso da espera');
  pecas.Conversation = {
    vao: n('.ob-conversa', 'gap'), lista: acha(v('.ob-conversa__rola', 'flex'), /^1 1 (\d+)px$/, 'a altura da conversa')[0], folga: n('.ob-conversa__rola', 'padding'),
    balao: { ...doTexto(balao), largura: parseFloat(v(balao, 'max-width')) / 100, longe: n(balao, 'margin-top'), cima: balaoCima, lados: balaoLados, raio: n(balao, 'border-radius'), ponta: raio(balao, 'border-end-start-radius'), sombra: sombraDaTecla },
    entra: { ...mov(`${balao}[data-entra]`, 'ob-pede-surge', 'animation'), de: surge },
    espera: { altura: n('.ob-conversa__espera', 'height'), vao: n('.ob-conversa__espera', 'gap'), ponto: n(pontos, 'width'), duracao: voltaDoPulso * 1000, meio: meioDoPulso / 100, fim: pico / 100, fraco, sobe, atraso: ms(v(`${pontos}:nth-child(2)`, 'animation-delay')) },
    campo: { altura: n(campoDoPedido, 'min-height'), vao: n(campoDoPedido, 'gap'), inicio: campoInicio, fim: campoFim, cima: campoCima, fontSize: acha(v(entrada, 'font'), /^400 (\d+)px\//, 'a letra do campo')[0], letterSpacing: arredonda(parseFloat(v(entrada, 'letter-spacing')) * acha(v(entrada, 'font'), /^400 (\d+)px\//, 'a letra do campo')[0]) },
    envia: { tamanho: n('.ob-pede__envia', 'width'), icone: acha(le('src/miudos.jsx'), /Desenho = \(\{ nome, size = (\d+) \}\)/, 'o ícone de enviar')[0], aperta: mov('.ob-pede__envia', 'box-shadow') },
    ideias: n('.ob-pede__botoes, .ob-pede__ideias', 'gap'), perto: acha(le('src/conversa.jsx'), /el\.scrollTop < (\d+);/, 'o fim da conversa')[0],
  };

  // DayStrip
  const coluna = '.ob-dia__colunas > *';
  const hora = '.ob-dia__hora';
  const vazia = '.ob-dia__colunas[data-vazia] i';
  const [minimo, parteDaColuna, maximo] = acha(v(hora, 'font-size'), /^clamp\((\d+)px, calc\(100cqi \/ var\(--colunas\) \* ([\d.]+)\), (\d+)px\)$/, 'a letra da hora');
  const [colunaCima, colunaLados] = v(coluna, 'padding').split(' ').map(px);
  const pe = '.ob .ob-dia > p, .ob-dia > p';
  const passou = '.ob-dia__colunas > [data-passou] .ob-dia__hora';
  usa(coluna, 'border-inline-start', 'var(--border-width) solid var(--color-border)', 'DayStrip');
  usa('.ob-dia__colunas > [data-proximo] svg', 'color', 'var(--color-accent)', 'DayStrip');
  usa(passou, 'color', 'var(--color-muted)', 'DayStrip');
  usa(vazia, 'background', 'var(--color-subtle)', 'DayStrip');
  const bloco = (i) => { const s = `${vazia}:nth-child(${i})`; return { largura: n(s, 'width'), altura: n(s, 'height'), raio: i === 3 ? n(s, 'border-radius') : n(vazia, 'border-radius'), margem: v(s, 'margin').split(' ').map(px)[0] }; };
  pecas.DayStrip = {
    cabem: acha(DIA, /const CABEM = (\d+);/, 'quantos horários cabem')[0], olha: Number(acha(DIA.replace(/(\d)_(\d)/g, '$1$2'), /setInterval\(olha, (\d+)\)/, 'o relógio do DayStrip')[0]),
    coluna: { vao: n(coluna, 'gap'), cima: colunaCima, lados: colunaLados }, icone: { tamanho: n('.ob-dia__colunas svg', 'width'), baixo: n('.ob-dia__colunas svg', 'margin-bottom') },
    hora: { minimo, parte: parteDaColuna, maximo, linha: Number(v(hora, 'line-height')), espaco: parseFloat(v(hora, 'letter-spacing')), fontWeight: v(hora, 'font-weight'), pesoDoQuePassou: v(passou, 'font-weight'), vao: n(hora, 'column-gap'), turno: { fontSize: n(`${hora} > small`, 'font-size'), fontWeight: v(`${hora} > small`, 'font-weight') } },
    muda: { ...mov(`${hora}[data-muda]`, 'ob-dia-rola', 'animation'), de: keyframe('ob-dia-rola', String.raw`from \{ opacity: 0; translate: 0 (\d+)%; \} \}`)[0] / 100 },
    nome: doTexto('.ob-dia__nome'), pe: { ...doTexto(pe), cima: lados(v(pe, 'margin'))[0], altura: n(pe, 'min-height'), forte: v('.ob-dia > p b', 'font-weight') },
    vazia: [{ largura: n(vazia, 'width'), altura: n(vazia, 'height'), raio: n(vazia, 'border-radius'), margem: 0, baixo: n(vazia, 'margin-bottom') }, bloco(2), bloco(3)],
  };

  // ActionButton
  const peca = '.ob-acao__peca';
  const desfaz = '.ob.ob .ob-acao__desfaz .ui-buttonc.ui-buttonc, .ob-acao__desfaz .ui-buttonc.ui-buttonc';
  const [pecaCima, pecaLados] = v(peca, 'padding').split(' ').map(px);
  const daPeca = /^(\d+) (\d+)px\/(\d+)px var\(--font-sans\)$/.exec(v(peca, 'font')) ?? falha('A letra do ActionButton mudou de forma.');
  usa(peca, 'box-shadow', 'var(--shadow-card)', 'ActionButton');
  usa(peca, 'color', 'var(--color-accent)', 'ActionButton');
  usa(`${peca} svg`, 'color', 'var(--color-primary)', 'ActionButton');
  usa(`${peca}:active:is(button):not(:disabled, [aria-busy]), ${peca}[data-feito]`, 'box-shadow', 'var(--shadow-inset-sm)', 'ActionButton');
  usa(`.ob-falha[data-erro] ${peca}:not(:active)`, 'box-shadow', 'var(--shadow-lid)', 'ActionButton');
  const [folgaDoDesfaz, vaoDoDesfaz] = [Number(/^-(\d+)px /.exec(v('.ob-acao__desfaz > div', 'margin'))?.[1] ?? falha('A folga do Desfazer mudou.')), v('.ob-acao__linha[data-feito] > .ob-acao__desfaz > div', 'padding-inline').split(' ').map(px)[0]];
  pecas.ActionButton = {
    altura: n(peca, 'min-height'), raio: n(peca, 'border-radius'), cima: pecaCima, lados: pecaLados, vao: n(`${peca} > span`, 'gap'), icone: pecas.Conversation.envia.icone,
    letra: letra(Number(daPeca[2]), Number(daPeca[3]), daPeca[1]), pesoDaResposta: v(`${peca}[data-feito]`, 'font-weight'), desligado: Number(v(`${peca}:disabled`, 'opacity')), aperta: mov(peca, 'box-shadow'), entra: mov(`${peca} > span[data-entra]`, 'ob-voz-chega', 'animation'),
    desfaz: { altura: n(desfaz, '--h'), fontSize: n(desfaz, 'font-size'), folga: folgaDoDesfaz, vao: vaoDoDesfaz, abre: mov('.ob-acao__desfaz', 'grid-template-columns'), aparece: mov('.ob-acao__desfaz', 'opacity') },
  };

  // FeatureGrid
  const azulejo = '.ob-incluido li';
  const maiorAzulejo = '.ob-incluido li[data-grande]';
  const INCLUIDO = le('src/incluido.jsx');
  conta(INCLUIDO, 'export function vao', '\n}', '3 1 1 4 6 1 6 3', 'contasDoIncluido.ts');
  usa(azulejo, 'box-shadow', 'var(--shadow-inset-sm)', 'FeatureGrid');
  usa('.ob-incluido svg', 'color', 'var(--color-muted)', 'FeatureGrid');
  usa(`${maiorAzulejo} svg`, 'color', 'var(--color-ink)', 'FeatureGrid');
  const estreito = [...FOLHA.matchAll(/@container \(max-width: (\d+)px\) \{\s*\.ob-incluido li,/g)][0]?.[1] ?? falha('A largura estreita do FeatureGrid sumiu.');
  const noEstreito = (prop) => v(maiorAzulejo, prop, `@container (max-width: ${estreito}px)`);
  const [doGrande, doMiudo] = acha(INCLUIDO, /size=\{grande \? (\d+) : (\d+)\}/, 'os ícones do FeatureGrid');
  const par = (valor) => (([c, l]) => ({ cima: c, lados: l }))(valor.split(' ').map(px));
  pecas.FeatureGrid = {
    vao: n('.ob-incluido > ul', 'gap'), estreito: Number(estreito),
    miudo: { ...doTexto(azulejo), altura: n(azulejo, 'min-height'), ...par(v(azulejo, 'padding')), raio: n(azulejo, 'border-radius'), vao: n(azulejo, 'gap'), icone: doMiudo },
    grande: { altura: n(maiorAzulejo, 'min-height'), ...par(v(maiorAzulejo, 'padding')), raio: raio(maiorAzulejo), fontWeight: v(maiorAzulejo, 'font-weight'), icone: doGrande },
    deitado: { altura: px(noEstreito('min-height')), ...par(noEstreito('padding')) },
  };

  // Notice
  const aviso = '.ob-notice';
  const nota = '.ob-notice__corpo > small';
  usa(aviso, 'box-shadow', 'var(--shadow-inset-sm)', 'Notice');
  usa(`${aviso}[data-tone="neutral"]`, '--tom', 'var(--color-ink)', 'Notice');
  usa(`${aviso}[data-tone="neutral"] > svg`, 'color', 'var(--color-muted)', 'Notice');
  for (const [seletor, tom] of [[aviso, 'warning'], [`${aviso}--danger, ${aviso}[data-tone="danger"]`, 'danger'], [`${aviso}[data-tone="success"]`, 'success']]) {
    usa(seletor, '--tom', `var(--color-${tom})`, 'Notice');
    usa(seletor, '--fundo', `var(--color-${tom}-soft)`, 'Notice');
  }
  pecas.Notice = {
    ...doTexto(aviso), ...par(v(aviso, 'padding')), raio: raio(aviso), vao: n(aviso, 'gap'), icone: acha(le('src/miudos.jsx'), /nome, size = (\d+)/, 'o ícone do Notice')[0],
    entre: n('.ob-notice__corpo', 'gap'), entreBotoes: n('.ob-notice__acao', 'gap'), nota: doTexto(nota),
  };

  // LoadMore
  usa('.ob-mais__conta', 'color', 'var(--color-muted)', 'LoadMore');
  usa('.ob-mais__falha', 'color', 'var(--color-danger)', 'LoadMore');
  if (n('.ob.ob-touch .ob-mais > .ui-buttonc.ui-buttonc.ui-buttonc', '--h') !== pecas.Button.lg.altura) falha('O botão do LoadMore no toque não é mais o grande. Ajuste native/src/pecas.');
  pecas.LoadMore = { ...doTexto('.ob-mais'), vao: n('.ob-mais', 'gap'), vaoDoIcone: n('.ob-mais__falha', 'gap'), icone: acha(le('src/mais.jsx'), /nome="alert" size=\{(\d+)\}/, 'o ícone do LoadMore')[0] };

  // QrCode. A cor da placa é do objeto, e não do tema. O desenho do código é o mesmo arquivo da versão React.
  usa('.ob-qr', 'box-shadow', 'var(--shadow-inset)', 'QrCode');
  usa('.ob-qr > svg', 'box-shadow', 'var(--shadow-knob)', 'QrCode');
  const CODIGO = le('src/codigo.jsx');
  pecas.QrCode = {
    folga: n('.ob-qr', 'padding'), raio: raio('.ob-qr'), placa: { cor: v('.ob-qr', '--placa'), raio: raio('.ob-qr > svg') }, tinta: v('.ob-qr', '--tinta'),
    lado: acha(CODIGO, /size = (\d+)/, 'o tamanho do QrCode')[0], margem: acha(CODIGO, /const MARGEM = (\d+)/, 'a margem do QrCode')[0],
  };
  const assinatura = 'export function desenhaQr(texto) {';
  const QR = le('src/qr.js');
  if (QR.split(assinatura).length !== 2) falha('desenhaQr mudou de forma em src/qr.js.');
  entrega('src/base/qr.ts', `${AVISO('src/qr.js')}// @ts-nocheck\n${QR.replace(assinatura, 'export function desenhaQr(texto: string): { lado: number; d: string } {')}`);
}
// ---------- as peças de app ----------
const FORMAS = /<(rect|circle|path)\s([^>]*?)\/>/g;
const formas = (svg) =>
  [...svg.matchAll(FORMAS)].map(([, tipo, attrs]) => {
    const a = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, x]) => [k, x]));
    // O traço do ícone vale também para a forma cheia, menos onde ela o desliga.
    const cheio = a.fill === 'currentColor' ? { cheio: true, ...(a.stroke === 'none' ? {} : { risco: true }) } : {};
    if (tipo === 'path') return { d: a.d, ...(a.opacity ? { opacidade: Number(a.opacity) } : {}), ...cheio };
    const num = (k) => Number(a[k] ?? 0);
    if (tipo === 'circle') {
      const [x, y, r] = [num('cx'), num('cy'), num('r')];
      return { d: `M${arredonda(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, ...cheio };
    }
    const [x, y, w, h, r] = [num('x'), num('y'), num('width'), num('height'), num('rx')];
    const [lx, ly] = [arredonda(w - 2 * r), arredonda(h - 2 * r)];
    const q = (dx, dy) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
    return { d: `M${x + r} ${y}h${lx}${q(r, r)}v${ly}${q(-r, r)}h${-lx}${q(-r, -r)}v${-ly}${q(r, -r)}z`, ...cheio };
  });
const arquivos = desenhosDeArquivo(formas);
Object.assign(pecas, medidasDosApps({ v, n, usa, mov, acha, tokens, linhaBase, formas }));
pecas.Arquivo = { tamanho: 26, terminacoes: arquivos.terminacoes };
entrega('src/base/pecas.ts', `${AVISO('css/blipen-ui.css e src/')}export const pecas = ${literal(pecas)} as const;\n`);

// ---------- ícones ----------
const fonteDosIcones = le('src/icons.jsx');
const icones = {};
for (const [, nome, svg] of fonteDosIcones.matchAll(/^\s+"?([\w-]+)"?: \(\) => <>(.*)<\/>,$/gm)) icones[nome] = formas(svg);
const quantos = (fonteDosIcones.match(/^\s+"?[\w-]+"?: \(\) =>/gm) ?? []).length;
if (Object.keys(icones).length < 40 || Object.keys(icones).length !== quantos) falha(`src/icons.jsx mudou de formato: li ${Object.keys(icones).length} de ${quantos} ícones.`);
const desvio = Object.fromEntries(
  [...(/export const DESVIO = \{([\s\S]*?)\};/.exec(fonteDosIcones) ?? falha('src/icons.jsx sem DESVIO.'))[1].matchAll(/"?([\w-]+)"?: \[(-?[\d.]+), (-?[\d.]+)\]/g)].map(([, k, x, y]) => [k, [Number(x), Number(y)]]),
);
// Os sinais do campo de texto são do próprio item, e o aviso da gaveta é uma máscara do CSS.
const CAMPO = le('src/itens/text-field-clean.tsx');
const doCampo = (funcao) => {
  const corpo = new RegExp(`function ${funcao}\\(\\) \\{([\\s\\S]*?)\\n\\}`).exec(CAMPO)?.[1] ?? falha(`TextField sem ${funcao}.`);
  const cheio = /fill="currentColor"/.test(corpo);
  return formas(corpo).map((f) => (cheio ? { ...f, cheio: true } : f));
};
Object.assign(icones, arquivos.desenhos);
icones['campo-mostrar'] = doCampo('EyeIcon');
icones['campo-ocultar'] = doCampo('EyeOffIcon');
icones['campo-limpar'] = doCampo('ClearIcon');
icones['campo-copiar'] = doCampo('CopyIcon');
icones['campo-copiado'] = doCampo('CheckIcon');
// "Mais espaço" e "Menos espaço", da área de texto.
const AREA = le('src/itens/text-area-clean.tsx');
for (const [nome, funcao] of [['area-abre', 'ExpandIcon'], ['area-fecha', 'CollapseIcon']]) icones[nome] = formas(new RegExp(`function ${funcao}\\(\\) \\{([\\s\\S]*?)\\n\\}`).exec(AREA)?.[1] ?? falha(`TextArea sem ${funcao}.`));
icones['sem-nome'] = formas(/className="ui-avtc__anon"[^>]*>([\s\S]*?)<\/svg>/.exec(le('src/itens/avatar-clean.tsx'))?.[1] ?? falha('Avatar sem o desenho de pessoa.'));
icones.aviso = formas(decodeURIComponent(sinal.props.mask).replace(/='([^']*)'/g, '="$1"').replace(/"\/>/g, '" />'));
for (const [nome, desenho] of Object.entries(icones)) if (!desenho.length || desenho.some((f) => !f.d)) falha(`O ícone "${nome}" ficou sem desenho.`);

const simbolo = /export function BlipenMark[\s\S]*?viewBox="([\d. ]+)"[\s\S]*?<\/svg>/.exec(JSX) ?? falha('BlipenMark mudou de formato.');
const tracoDoIcone = /strokeWidth="([\d.]+)" strokeLinecap/.exec(JSX)?.[1] ?? falha('Não achei o traço do Icon.');
entrega(
  'src/base/icones.ts',
  `${AVISO('src/icons.jsx e src/pecas.jsx')}export type Forma = { d: string; opacidade?: number; cheio?: boolean; risco?: boolean };\n\n` +
    `/** Grade de 24, traço de ${tracoDoIcone}. */\nexport const TRACO_DO_ICONE = ${tracoDoIcone};\n\n` +
    `const desenhos = ${literal(icones)} satisfies Record<string, Forma[]>;\n\n` +
    'export type NomeDoIcone = keyof typeof desenhos;\nexport const icones: Record<NomeDoIcone, Forma[]> = desenhos;\n\n' +
    `/** Quanto o meio do desenho foge do meio da grade. O \`Icon\` desconta. */\nexport const desvio: Partial<Record<NomeDoIcone, readonly [number, number]>> = ${literal(desvio)};\n\n` +
    `/** O símbolo do Blipen: um B de três peças, na caixa "${simbolo[1]}". */\nexport const simbolo: { caixa: readonly number[]; formas: Forma[] } = ${literal({ caixa: simbolo[1].split(' ').map(Number), formas: formas(simbolo[0]) })};\n`,
);

termina('tokens');
