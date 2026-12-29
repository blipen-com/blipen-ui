// As medidas das peças de app (DockBar, RowActions, DayList…), lidas de css/blipen-ui.css e de src/ como as outras.
// `tokens.mjs` passa os leitores dele e guarda o que volta em `pecas`.
import { falha, le } from './comum.mjs';
import { curva, lerCss, ms, px } from './css.mjs';

const FOLHA = le('css/blipen-ui.css');
const CSS = lerCss(FOLHA);
const casas = (x) => Math.round(x * 1000) / 1000;

export function medidasDosApps({ v, n, usa, mov, acha, tokens, linhaBase, formas }) {
  const { duracao, curva: curvas, raio: raios, cor } = tokens;
  /** Um valor solto do CSS: medida, parte, tempo ou canto. Porcentagem vira parte de 1. */
  const um = (x) => {
    const canto = /^var\(--radius-(.+)\)$/.exec(x)?.[1];
    if (canto) return raios[canto] ?? falha(`Canto desconhecido: ${x}.`);
    if (/^-?[\d.]+%$/.test(x)) return casas(parseFloat(x) / 100);
    if (/^[\d.]+m?s$/.test(x)) return ms(x);
    return px(x);
  };
  /** Várias propriedades de um seletor de uma vez: `{ nome: 'propriedade' }`. */
  const tira = (seletor, nomes) => Object.fromEntries(Object.entries(nomes).map(([nome, prop]) => [nome, um(v(seletor, prop))]));
  /** O recheio na ordem do CSS. Com dois valores, os lados são iguais. */
  const recheio = (seletor, prop = 'padding') => {
    const [cima, fim = cima, baixo = cima, inicio = fim] = v(seletor, prop).split(' ').map(um);
    return { cima, fim, baixo, inicio };
  };
  const temProp = (seletor, prop) => CSS.findLast((r) => r.seletor === seletor && !r.em && prop in r.props)?.props[prop];
  /** A letra de um trecho, no formato que `Texto` recebe. O que o seletor não diz vem de `base` ou do padrão. */
  const texto = (seletor, base = {}) => {
    const [, doPeso, tamanho, linha] = /^(\d+) (\d+)px\/([\d.]+(?:px)?) var\(--font-sans\)$/.exec(temProp(seletor, 'font') ?? '') ?? [];
    const fontSize = Number(tamanho ?? 0) || (temProp(seletor, 'font-size') ? n(seletor, 'font-size') : base.fontSize) || falha(`Sem letra em "${seletor}".`);
    const altura = temProp(seletor, 'line-height') ?? linha ?? base.linha ?? linhaBase;
    const peso = temProp(seletor, 'font-weight') ?? doPeso ?? base.fontWeight;
    const espaco = temProp(seletor, 'letter-spacing');
    return { fontSize, lineHeight: casas(String(altura).endsWith('px') ? px(altura) : Number(altura) * fontSize), ...(peso && { fontWeight: String(peso) }), ...(espaco && { letterSpacing: casas(parseFloat(espaco) * fontSize) }) };
  };
  const fundo = (seletor, sombra, peca) => usa(seletor, 'box-shadow', `var(--shadow-${sombra})`, peca);
  const pinta = (seletor, nome, peca, prop = 'color') => usa(seletor, prop, `var(--color-${nome})`, peca);
  const calmo = { duracao: duracao.calm, curva: curvas.out };
  /** Os números de um arquivo de src/, sem o `_` dos milhares. */
  const doCodigo = (arquivo) => { const fonte = le(`src/${arquivo}.jsx`); return (padrao, oQue) => acha(fonte, padrao, oQue); };
  const rgba = (x) => x.replace(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/g, 'rgba($1, $2, $3, $4)');
  const porTema = (faz) => ({ dark: faz(cor.dark), light: faz(cor.light) });

  const GESTO = doCodigo('gesto');
  const apagado = recheio('.ob-apagado');
  const [rolaDura] = GESTO(/tempo = \{ duration: (\d+), easing/, 'o tempo do número que rola');
  fundo('.ob-linhao', 'raised-sm', 'Linhao');
  fundo('.ob-linhao:active', 'inset-sm', 'Linhao');
  fundo('.ob-apagado', 'inset-sm', 'useApaga');
  fundo('.ob-redondo', 'raised-sm', 'Redondo');
  pinta('.ob-redondo[data-tom="ruim"]', 'danger', 'Redondo');
  pinta('.ob-redondo[data-tom="bom"]', 'success', 'Redondo');
  pinta('.ob-redondo[aria-pressed="true"]', 'accent', 'Redondo');
  const Apps = {
    calmo, padrao: { duracao: duracao.standard, curva: curva('ease') }, rapido: { duracao: duracao.quick, curva: curva('ease') }, aperta: mov('.ob-redondo', 'box-shadow'),
    /** As partes e as barras quando o valor muda. */
    anda: { duracao: 700, curva: curva(v('.ob-parte', '--anda')) },
    surge: { ...calmo, de: acha(FOLHA, /@keyframes ob-pede-surge \{ from \{ opacity: 0; translate: 0 (\d+)px; \} \}/, 'o movimento de surgir')[0] },
    rola: { duracao: rolaDura, curva: curvas.out, parte: GESTO(/translate: `0 \$\{-(\d+) \* y\}%`/, 'o caminho do número')[0] / 100, junto: GESTO(/agora - rolou\.current < (\d+)/, 'o intervalo do número')[0] },
    sulco: { duracao: acha(v('.ob-sulco', 'transition'), /^left (\d+)ms/, 'o sulco')[0], curva: curvas.out },
    redondo: { tamanho: n('.ob-redondo', 'width'), icone: 20 },
    linhao: {
      altura: n('.ob-linhao', 'min-height'), vao: n('.ob-linhao', 'gap'), raio: um(v('.ob-linhao', 'border-radius')), ...recheio('.ob-linhao'),
      semMarca: n('.ob-linhao:not(:has(> .ob-linhao__marca, > .ob-arquivo__marca))', 'padding-inline-start'), marca: n('.ob-linhao__marca', 'width'), icone: 20, vaoDoTexto: n('.ob-linhao__texto', 'gap'),
      nome: texto('.ob-linhao__texto > b', { ...texto('.ob-linhao'), linha: 1.4 }), detalhe: texto('.ob-linhao__texto > small', { linha: 1.4 }),
    },
    apagado: {
      altura: n('.ob-apagado', 'min-height'), vao: n('.ob-apagado', 'gap'), ...apagado, raio: um(v('.ob-apagado', 'border-radius')), texto: texto('.ob-apagado'),
      prazo: GESTO(/PRAZO = (\d+)/, 'o prazo do Desfazer')[0], recolhe: { duracao: GESTO(/RECOLHE = (\d+)/, 'o recolher')[0], curva: curvas.out },
      fio: { lados: acha(v('.ob-apagado > i', 'inset'), /^auto (\d+)px (\d+)px$/, 'a linha do prazo')[0], baixo: acha(v('.ob-apagado > i', 'inset'), /^auto (\d+)px (\d+)px$/, 'a linha do prazo')[1], altura: n('.ob-apagado > i', 'height') },
    },
  };
  acha(v('.ob-balanco', '--anda'), /^(cubic)-bezier\(0\.5, 0, 0\.2, 1\)$/, 'a curva do FlowChart');

  // DockBar
  const daOpcao = '.ob-doca__itens > button';
  const DOCA = doCodigo('doca');
  fundo('.ob-doca__barra', 'popover', 'DockBar');
  fundo('.ob-doca__mais', 'popover', 'DockBar');
  pinta('.ob-doca__mais', 'primary', 'DockBar');
  const DockBar = {
    vao: n('.ob-doca', 'gap'), raio: n('.ob-doca__barra', 'border-radius'), mais: { tamanho: n('.ob-doca__mais', 'width'), icone: DOCA(/nome="plus" size=\{(\d+)\}/, 'o ícone do +')[0], gira: acha(v('.ob-doca__mais[aria-expanded="true"] > svg', 'rotate'), /^(\d+)deg$/, 'o giro do +')[0] },
    itens: { vao: n('.ob-doca__itens', 'gap'), ...recheio('.ob-doca__itens') }, chega: DOCA(/CHEGA = (\d+)/, 'a espera do DockBar')[0],
    item: {
      altura: n(daOpcao, 'min-height'), vao: n(daOpcao, 'gap'), ...recheio(daOpcao), raio: n(daOpcao, 'border-radius'), sobe: acha(v(daOpcao, 'translate'), /^0 (\d+)px$/, 'a subida das opções')[0], atraso: acha(v('.ob-doca[data-abre] .ob-doca__itens > button', 'transition-delay'), /\* (\d+)ms/, 'o atraso das opções')[0],
      marca: n('.ob-doca__icone', 'width'), icone: 20, nome: { ...texto(daOpcao), fontWeight: v('.ob-doca__itens b', 'font-weight') }, detalhe: texto('.ob-doca__itens small', { linha: 1.35 }),
    },
  };

  // RowActions
  const LINHAS = doCodigo('linhas');
  const menu = '.ob-segura.ob-segura';
  const doMenu = '.ob-segura > button';
  const [vaoDaAcao, botao, segura] = LINHAS(/VAO = (\d+), BOTAO = (\d+), SEGURA = (\d+)/, 'as medidas do RowActions');
  const [solta, puxa] = LINHAS(/onAbre\(x < \(aberta \? -vao \* ([\d.]+) : -vao \* ([\d.]+)\)\)/, 'quanto se arrasta a linha');
  const RowActions = {
    vao: n('.ob-linhas', 'gap'), acao: { vao: vaoDaAcao, tamanho: botao }, segura, solta, puxa, cede: LINHAS(/v > 0 \? v \/ (\d+)/, 'quanto a linha cede')[0], some: Number(v('.ob-linhas[data-foco] > li:not([data-eu])', 'opacity')),
    menu: { largura: acha(v(menu, 'width'), /^min\((\d+)px, 100%\)$/, 'a largura do menu')[0], longe: acha(v(menu, 'inset'), /^calc\(100% \+ (\d+)px\)/, 'a distância do menu')[0], vao: n(menu, 'gap'), dentro: n(menu, 'padding'), raio: n(menu, 'border-radius'), item: { altura: n(doMenu, 'min-height'), vao: n(doMenu, 'gap'), ...recheio(doMenu), raio: n(doMenu, 'border-radius'), icone: 18, letra: texto(doMenu) } },
  };

  // DayList
  const [hora, ponto] = acha(v('.ob-tempo li', 'grid-template-columns'), /^(\d+)px (\d+)px /, 'as colunas do DayList');
  const ponta = '.ob-tempo li > i';
  fundo('.ob-tempo ul::before', 'inset-sm', 'DayList');
  fundo(ponta, 'knob', 'DayList');
  const DayList = {
    vao: n('.ob-tempo', 'gap'), titulo: texto('.ob-tempo section > :first-child'), longe: lista(v('.ob-tempo ul', 'margin'))[0], hora, ponto, miolo: n(`${ponta}::after`, 'inset'),
    sulco: { sobra: n('.ob-tempo ul::before', 'inset-block'), largura: n('.ob-tempo ul::before', 'width') },
    item: { altura: n('.ob-tempo li', 'min-height'), vao: n('.ob-tempo li', 'gap'), cima: n('.ob-tempo li > span', 'padding-block'), entre: n('.ob-tempo li > span', 'gap') },
    relogio: texto('.ob-tempo time'), turno: texto('.ob-tempo time > small', { linha: 1.25 }), nome: texto('.ob-tempo li > span > b', texto('.ob-tempo')), detalhe: texto('.ob-tempo li > span > small'), valor: texto('.ob-tempo li > strong'), vazio: texto('.ob-tempo'),
  };

  // CallPanel
  const acaoDaChamada = '.ob-chamada__acao > .ob-redondo';
  const onda = (seletor) => acha(v(seletor, 'box-shadow'), /^0 0 0 (\d+)px var\(--color-primary\)$/, 'a onda da chamada')[0];
  const naConversa = '.ob-chamada[data-fase="talking"] .ob-chamada__ondas > i';
  const [ondaForte, ondaDe, ondaAte] = acha(FOLHA, /@keyframes ob-chamada-onda \{ from \{ opacity: ([\d.]+); scale: (1); \} to \{ opacity: 0; scale: ([\d.]+); \} \}/, 'as ondas da chamada');
  fundo('.ob-chamada__foto', 'dial-knob', 'CallPanel');
  fundo(acaoDaChamada, 'card', 'CallPanel');
  const CallPanel = {
    altura: n('.ob-chamada', 'min-height'), quem: { vao: n('.ob-chamada__quem', 'gap'), detalhe: texto('.ob-chamada__quem > small'), nome: texto('.ob-chamada__quem > :is(h1, h2, h3, h4)'), fase: texto('.ob-chamada__quem > p') },
    meio: n('.ob-chamada__meio', 'min-height'), foto: n('.ob-chamada__foto', 'width'), icone: doCodigo('chamada')(/nome=\{icon\} size=\{(\d+)\}/, 'o ícone da chamada')[0],
    onda: { de: ondaDe, ate: ondaAte, forte: ondaForte, chama: { grosso: onda('.ob-chamada__ondas > i'), duracao: acha(v('.ob-chamada__ondas > i', 'animation'), /ob-chamada-onda ([\d.]+)s/, 'as ondas')[0] * 1000 }, fala: { grosso: onda(naConversa), duracao: um(v(naConversa, 'animation-duration')) }, parada: { opacidade: 0.3, escala: 1.12 } },
    pe: { altura: n('.ob-chamada__pe', 'min-height'), vao: n('.ob-chamada__pe', 'gap') }, acao: { vao: n('.ob-chamada__acao', 'gap'), largura: n('.ob-chamada__acao', 'max-width'), nome: texto('.ob-chamada__acao'), tamanho: n(acaoDaChamada, 'width'), icone: 24, grande: { tamanho: n(`${acaoDaChamada}[data-grande]`, 'width'), icone: 28 } },
    risco: { altura: n(`${acaoDaChamada}::after`, 'height'), largura: n(`${acaoDaChamada}::after`, 'width') }, some: Number(v('.ob-chamada[data-tocou] .ob-chamada__acao:not(:has([data-toca]))', 'opacity')),
  };

  // TimedRequest
  const anel = '.ob-prazo__anel';
  fundo(anel, 'dial-knob', 'TimedRequest');
  fundo('.ob-prazo__icone', 'inset-sm', 'TimedRequest');
  const TimedRequest = {
    vao: n('.ob-prazo', 'gap'), entre: n('.ob-prazo__alto', 'gap'), titulo: { ...texto('.ob-prazo__alto > :is(h1, h2, h3, h4)'), cima: lista(v('.ob-prazo__alto > :is(h1, h2, h3, h4)', 'margin'))[0] }, texto: texto('.ob-prazo__alto > p'), icone: { tamanho: n('.ob-prazo__icone', 'width'), desenho: 28 },
    anel: { tamanho: n(anel, 'width'), raio: doCodigo('prazo')(/cy="50" r="(\d+)"/, 'o raio do anel')[0] / 100, trilho: Number(v(`${anel} circle`, 'stroke-width')) / 100, traco: Number(v(`${anel} circle + circle`, 'stroke-width')) / 100, letra: texto(`${anel} > b`), anda: mov(`${anel} circle + circle`, 'stroke-dasharray') },
    acoes: { vao: n('.ob-prazo__acoes', 'gap'), dentro: n('.ob-prazo .ob-falha[data-erro] > .ob-prazo__acoes', 'padding'), raio: um(v('.ob-prazo .ob-falha[data-erro] > .ob-prazo__acoes', 'border-radius')) },
  };

  // TimeRange
  const HORARIO = doCodigo('horario');
  const risco = '.ob-faixa__riscos > i';
  const [halo] = HORARIO(/HALO = (\d+)/, 'o brilho do TimeRange');
  const [fraco, forte] = HORARIO(/: ([\d.]+) \+ ([\d.]+) \* Math\.max/, 'a força dos riscos');
  const numeroDoRelogio = '.ob-relogio__hora';
  const [menor, parteDoRelogio, maior] = acha(v(numeroDoRelogio, 'font-size'), /^clamp\((\d+)px, ([\d.]+)cqi, (\d+)px\)$/, 'a letra do relógio');
  fundo('.ob-faixa__sulco', 'inset', 'TimeRange');
  fundo('.ob-bola > b', 'knob', 'TimeRange');
  fundo('.ob-relogio__prato', 'dial-knob', 'TimeRange');
  fundo('.ob-relogio__sulco', 'inset', 'TimeRange');
  fundo('.ob-relogio__meio', 'raised-sm', 'TimeRange');
  const [tiqueDe, tiqueAte] = HORARIO(/noCirculo\(m, ponta \? 125 : (\d+)\), \[x2, y2\] = noCirculo\(m, ponta \? 139 : ([\d.]+)\)/, 'os riscos do relógio');
  const [pontaDe, pontaAte] = HORARIO(/noCirculo\(m, ponta \? (\d+) : 128\), \[x2, y2\] = noCirculo\(m, ponta \? (\d+) :/, 'os riscos das pontas');
  const TimeRange = {
    desligado: Number(v('.ob-horario[aria-disabled]', 'opacity')), risco: HORARIO(/RISCO = (\d+)/, 'os riscos')[0], halo, fraco, forte,
    bola: { tamanho: n('.ob-bola', 'width'), icone: 16, pega: acha(v('.ob-bola[data-pega] > b', 'transform'), /^scale\(([\d.]+)\)$/, 'a bolinha')[0] }, segue: { duracao: duracao.standard, curva: curvas.out }, miudo: parseFloat(v('.ob-horario .ob-rola small', 'font-size')),
    regua: {
      baixo: n('.ob-faixa__horas', 'margin-bottom'), vao: n('.ob-faixa__horas', 'gap'), entre: n('.ob-faixa__horas > span', 'gap'), nome: texto('.ob-faixa__horas > span > small'), hora: texto('.ob-faixa__horas .ob-rola'), dura: { ...texto('.ob-faixa__horas > em'), baixo: n('.ob-faixa__horas > em', 'padding-bottom') },
      altura: n('.ob-faixa__toque', 'height'), lados: recheio('.ob-faixa__toque').fim, sulco: { cima: acha(v('.ob-faixa__sulco', 'inset'), /^(\d+)px 0 auto$/, 'o sulco da régua')[0], altura: n('.ob-faixa__sulco', 'height') }, meio: n('.ob-faixa__dia > .ob-bola', 'top'), traco: tira('.ob-faixa__traco', { cima: 'top', altura: 'height' }),
      risco: tira(risco, { cima: 'top', largura: 'width', altura: 'height' }), ponta: tira(`${risco}[data-ponta]`, { largura: 'width', altura: 'height' }), marca: { ...texto('.ob-faixa__nomes > span'), cima: n('.ob-faixa__nomes > span', 'top'), aceso: v('.ob-faixa__nomes > [data-aceso]', 'font-weight') },
    },
    relogio: {
      tamanho: acha(v('.ob-relogio', 'width'), /^min\(100%, (\d+)px\)$/, 'o tamanho do relógio')[0], prato: um(v('.ob-relogio__prato', 'inset')), sulco: um(v('.ob-relogio__sulco', 'inset')), meio: um(v('.ob-relogio__meio', 'inset')), raio: HORARIO(/RAIO = ([\d.]+)/, 'o raio do relógio')[0],
      grosso: Number(v('.ob-relogio > svg circle', 'stroke-width')), risco: { de: tiqueDe, ate: tiqueAte, grosso: Number(v('.ob-relogio > svg line', 'stroke-width')) }, ponta: { de: pontaDe, ate: pontaAte, grosso: Number(v('.ob-relogio > svg line[data-ponta]', 'stroke-width')) }, nomes: HORARIO(/noCirculo\(m, (\d+)\); return <text/, 'as horas do relógio')[0],
      marca: { fontSize: acha(v('.ob-relogio > svg text', 'font'), /^500 (\d+)px /, 'a letra do relógio')[0], fontWeight: '500', aceso: v('.ob-relogio > svg text[data-aceso]', 'font-weight') }, vao: n('.ob-relogio__meio', 'gap'), hora: { menor, parte: parteDoRelogio / 100, maior, espaco: parseFloat(v(numeroDoRelogio, 'letter-spacing')), fontWeight: v(numeroDoRelogio, 'font-weight'), vao: n(numeroDoRelogio, 'gap') }, dura: texto('.ob-relogio__meio > small'),
      toque: { de: 0.55, ate: 1.05, perde: 0.12, bola: HORARIO(/curta\(em - de\), \(\) => (\d+)/, 'o alcance da bolinha')[0] },
    },
  };

  // ReorderList
  const linha = '.ob-ordena li';
  fundo(linha, 'raised-sm', 'ReorderList');
  fundo(`${linha}[data-pega]`, 'popover', 'ReorderList');
  fundo('.ob-ordena__lugar', 'inset-sm', 'ReorderList');
  const ReorderList = {
    vao: n('.ob-ordena > ol', 'gap'), sobra: doCodigo('ordem')(/-y - (\d+), fy/, 'a sobra do arrasto')[0], linha: { altura: n(linha, 'min-height'), vao: n(linha, 'gap'), ...recheio(linha), raio: um(v(linha, 'border-radius')) },
    lugar: { tamanho: n('.ob-ordena__lugar', 'width'), letra: texto('.ob-ordena__lugar') }, nome: texto('.ob-ordena__texto > b', texto('.ob-ordena')), detalhe: texto('.ob-ordena__texto > small'), alca: { tamanho: n('.ob-ordena__alca', 'width'), icone: 20, desligada: Number(v('.ob-ordena__alca:disabled', 'opacity')) },
  };

  // PostCard
  const reage = '.ob-post__reage > button';
  const quando = '.ob .ob-post > .ob-post__quando, .ob-post > .ob-post__quando';
  const comentario = '.ob .ob-comenta__um p, .ob-comenta__um p';
  const foto = '.ob-fotos > button';
  const fotoGrande = '.ob-fotos > button:first-child';
  const proporcao = (seletor) => { const [a, b = 1] = v(seletor, 'aspect-ratio').split(' / ').map(Number); return casas(a / b); };
  const [alvoCima, alvoLados] = v('.ob-comenta__um[data-alvo]', 'padding').split(' ').map(px);
  const [gostaDe, gostaMeio, gostaPico] = acha(FOLHA, /@keyframes ob-post-gosta \{ 0% \{ scale: ([\d.]+); \} (\d+)% \{ scale: ([\d.]+); \} \}/, 'o pulo do coração');
  fundo('.ob-post', 'card', 'PostCard');
  fundo(reage, 'raised-sm', 'PostCard');
  fundo(quando, 'inset-sm', 'PostCard');
  fundo('.ob-escreve__campo > label', 'inset', 'PostCard');
  const PostCard = {
    vao: n('.ob-post', 'gap'), dentro: n('.ob-post', 'padding'), raio: um(v('.ob-post', 'border-radius')), titulo: texto('.ob-post > :is(h1, h2, h3, h4)'), texto: texto('.ob-post__texto', texto('.ob-post')), autor: { vao: n('.ob-post__autor', 'gap'), recua: -n('.ob-post__autor > .ob-linhao__marca', 'margin-inline-start') },
    quando: { ...recheio(quando), vao: n(quando, 'gap'), raio: um(v(quando, 'border-radius')), icone: 20, entre: n('.ob-post__quando > span', 'gap'), nome: texto('.ob-post__quando b', texto('.ob-post')), detalhe: texto('.ob-post__quando small') }, arquivos: n('.ob-post__arquivos', 'gap'),
    reage: { cima: n('.ob-post__reage', 'margin-top'), vao: n('.ob-post__reage', 'gap'), altura: n(reage, 'height'), lados: recheio(reage).fim, dentro: n(reage, 'gap'), icone: 20, letra: { fontSize: acha(v(reage, 'font'), /^600 (\d+)px\//, 'a letra dos botões do mural')[0], lineHeight: 20, fontWeight: '600' }, leva: recheio('.ob-post__reage > .ob-post__leva').fim, volta: doCodigo('mural')(/setCopiou\(null\), (\d+)\)/, 'o aviso de copiado')[0] },
    gosta: { de: gostaDe, meio: gostaMeio / 100, pico: gostaPico, duracao: acha(v('.ob-post__gosta[aria-pressed="true"] > svg', 'animation'), /ob-post-gosta (\d+)ms/, 'o pulo do coração')[0], curva: curvas.out },
    conversa: { vao: n('.ob-comenta', 'gap'), longe: n('.ob-comenta', 'margin-top'), cima: recheio('.ob-comenta').cima, baixo: recheio('.ob-comenta').baixo, folga: recheio('.ob-post__conversa > div').fim, recua: n('.ob-comenta__fio ul', 'padding-inline-start'), entreVer: n('.ob-comenta__faz', 'margin-top'), entreBotoes: n('.ob-comenta__faz', 'gap'), apagado: n('.ob-comenta .ob-apagado', 'min-height') },
    comentario: { vao: n('.ob-comenta__um', 'gap'), entre: n('.ob-comenta__um > div', 'gap'), foto: 32, raio: um(v('.ob-comenta__um', 'border-radius')), texto: texto(comentario, texto('.ob-post')), nome: v('.ob-comenta__um b', 'font-weight'), detalhe: texto('.ob-comenta__um small', { linha: 1.45 }), alvo: { cima: alvoCima, lados: alvoLados } },
    escreve: { vao: n('.ob-escreve__campo', 'gap'), altura: n('.ob-escreve__campo > label', 'min-height'), lados: recheio('.ob-escreve__campo > label').fim, raio: n('.ob-escreve__campo > label', 'border-radius'), maximo: n('.ob-escreve textarea', 'max-height'), cima: recheio('.ob-escreve textarea').cima, fontSize: acha(FOLHA, /\.ob-escreve textarea \{ font-size: (\d+)px; \}/, 'a letra do comentário')[0], linha: 20, resta: 40, conta: { ...texto('.ob-escreve label > small'), baixo: n('.ob-escreve label > small', 'padding-bottom') }, erro: { dentro: n('.ob-falha[data-erro] > .ob-escreve__campo', 'padding'), raio: n('.ob-falha[data-erro] > .ob-escreve__campo', 'border-radius') }, para: { ...texto('.ob-escreve__para'), vao: n('.ob-escreve__para', 'gap'), baixo: recheio('.ob-escreve__para').baixo, inicio: recheio('.ob-escreve__para').inicio, nome: v('.ob-escreve__para b', 'font-weight') } },
    fotos: { vao: n('.ob-fotos', 'gap'), raio: um(v(foto, 'border-radius')), miuda: proporcao(foto), grande: proporcao(fotoGrande), duas: proporcao('.ob-fotos[data-quantas="2"] > button'), aperta: Number(v('.ob-fotos > button:active', 'scale')), mais: texto('.ob-fotos > button > b') },
    visor: { vao: n('.ob-fotos__visor', 'gap'), raio: um(v('.ob-fotos__visor > img', 'border-radius')), menor: 160, resto: acha(v('.ob-fotos__visor > img', 'max-height'), /^max\(160px, calc\(100dvh - (\d+)px\)\)$/, 'a altura da foto')[0], ponto: n('.ob-fotos__pe > span > i', 'width'), pontoEmUso: n('.ob-fotos__pe > span > i[data-uso]', 'width'), entre: n('.ob-fotos__pe > span', 'gap') },
  };

  // CodeScanner
  const varre = '.ob-leitor__varre';
  const [varreCima, varreLados] = v(varre, 'inset').split(' ').map(px);
  fundo('.ob-leitor__janela', 'inset', 'CodeScanner');
  fundo('.ob-leitor__ok', 'popover', 'CodeScanner');
  const CodeScanner = {
    vao: n('.ob-leitor', 'gap'), janela: { largura: acha(v('.ob-leitor__janela', 'width'), /^min\(100%, (\d+)px\)$/, 'a janela da câmera')[0], dentro: n('.ob-leitor__janela', 'padding'), raio: um(v('.ob-leitor__janela', 'border-radius')), camera: um(v('.ob-leitor__camera', 'border-radius')) },
    varre: { cima: varreCima, lados: varreLados, altura: n(`${varre} > i`, 'height'), duracao: acha(v(varre, 'animation'), /ob-leitor-varre ([\d.]+)s/, 'a linha que varre')[0] * 1000 }, ok: { tamanho: 2 * acha(v('.ob-leitor__ok', 'inset'), /^calc\(50% - (\d+)px\)$/, 'o sinal de lido')[0], icone: 30 },
    dica: { ...texto('.ob-leitor > p'), forte: v('.ob-leitor > p > b', 'font-weight') }, titulo: texto('.ob-leitor > h3'), junto: -lista(v('.ob-leitor > h3 + p', 'margin-top'))[0], pe: n('.ob-leitor__pe', 'gap'),
  };

  // WalletCard. A cor do plástico é do objeto, e não do tema.
  const CARTEIRA = le('src/carteira.jsx');
  const daCarteira = (padrao, oQue) => acha(CARTEIRA, padrao, oQue);
  const arte = Object.fromEntries([...(/const ARTE = \{([\s\S]*?)\n\};/.exec(CARTEIRA) ?? falha('A arte dos cartões mudou de lugar.'))[1].matchAll(/(\w+): (?:<>(.*?)<\/>|(<path [^>]*\/>))/g)].map(([, nome, varios, uma]) => [nome, formas(varios ?? uma).map((f) => f.d)]));
  const plastico = { blue: v('.ob-cartao', '--plastico'), ...Object.fromEntries(['green', 'purple', 'graphite', 'copper'].map((c) => [c, v(`.ob-cartao[data-cor="${c}"]`, '--plastico')])) };
  if (Object.keys(arte).sort().join() !== Object.keys(plastico).sort().join()) falha('Cada cor de cartão precisa de um desenho em ARTE.');
  const desenho = (classe) => (new RegExp(`className="${classe}"[^>]*>(.*?)</svg>`).exec(CARTEIRA) ?? falha(`Sem o desenho ${classe}.`))[1];
  const [recuaCima, recuaLados] = v('.ob-cartao', 'padding').split(' ').map(um);
  const [emP, dePerto, dePertoMais, desceDoLado, giraDoLado, encolheDoLado] = daCarteira(/perspective\((\d+)px\) translateX\(\$\{s \* \(p \* (\d+) \+ Math\.max\(0, l - 1\) \* (\d+)\)\}%\) translateY\(\$\{p \* (\d+)\}px\) rotateY\(\$\{-s \* p \* (\d+)\}deg\) scale\(\$\{1 - p \* ([\d.]+)\}\)/, 'a fila dos cartões');
  const [rijo, freio] = daCarteira(/mola\(s\.m, k, .*?, (\d+), (\d+)\)/, 'a mola da fila');
  const [pontoMenor, pontoCresce, pontoFraco, pontoForte] = daCarteira(/width: (\d+) \+ (\d+) \* p, opacity: ([\d.]+) \+ ([\d.]+) \* p/, 'os pontos da fila');
  const WalletCard = {
    proporcao: Number(v('.ob-cartao', 'aspect-ratio')), recuo: { cima: recuaCima, lados: recuaLados }, raio: um(v('.ob-cartao', 'border-radius')), plastico, arte, caixa: '0 0 340 214', tinta: v('.ob-cartao', 'color'), forca: Number(v('.ob-cartao__arte', 'fill-opacity')),
    sombra: porTema((c) => rgba(v('.ob-cartao', 'box-shadow')).replace('var(--color-relief-shade)', c.reliefShade)), beira: rgba(v('.ob-cartao::after', 'box-shadow')), aperta: Number(v('.ob-cartao:active', 'scale')),
    alto: { nome: texto('.ob-cartao__alto > b', { fontSize: n('.ob-cartao__alto', 'font-size'), linha: v('.ob-cartao__alto', 'line-height') }), tipo: texto('.ob-cartao__lado > small', { linha: v('.ob-cartao__alto', 'line-height') }) }, vao: n('.ob-cartao :is(.ob-cartao__alto, .ob-cartao__meio, .ob-cartao__pe)', 'gap'), meio: n('.ob-cartao .ob-cartao__meio', 'min-height'),
    chip: { largura: n('.ob-cartao__chip', 'width'), altura: n('.ob-cartao__chip', 'height'), fundo: v('.ob-cartao__chip > rect', 'fill'), risco: v('.ob-cartao__chip > path', 'stroke'), grosso: Number(v('.ob-cartao__chip > path', 'stroke-width')), d: formas(desenho('ob-cartao__chip')).at(-1).d, canto: 6, caixa: [40, 30] },
    ondas: { largura: n('.ob-cartao__ondas', 'width'), altura: n('.ob-cartao__ondas', 'height'), grosso: Number(v('.ob-cartao__ondas', 'stroke-width')), opacidade: Number(v('.ob-cartao__ondas', 'opacity')), d: formas(desenho('ob-cartao__ondas'))[0].d },
    pe: { vao: n('.ob-cartao__pe > span:first-child', 'gap'), numero: texto('.ob-cartao__numero'), dono: texto('.ob-cartao__dono > small'), entre: n('.ob-cartao__dono', 'gap'), marca: texto('.ob-cartao__marca') },
    fila: { larga: acha(v('.ob-carteira__fila', '--larga'), /^min\((\d+)%, (\d+)px\)$/, 'a largura do cartão')[0] / 100, maior: acha(v('.ob-carteira__fila', '--larga'), /^min\((\d+)%, (\d+)px\)$/, 'a largura do cartão')[1], cima: recheio('.ob-carteira__fila').cima, baixo: recheio('.ob-carteira__fila').baixo, perspectiva: emP, lado: dePerto / 100, junta: dePertoMais / 100, desce: desceDoLado, gira: giraDoLado, encolhe: encolheDoLado, calmo: daCarteira(/translateX\(\$\{d \* (\d+)\}%\)/, 'a fila parada')[0] / 100, passo: daCarteira(/PASSO = ([\d.]+)/, 'o passo da fila')[0], rijo, freio, cede: 3, depressa: 0.3 },
    pontos: { cima: n('.ob-carteira__pontos', 'margin-top'), largura: n('.ob-carteira__pontos > button', 'width'), altura: n('.ob-carteira__pontos > button', 'height'), menor: pontoMenor, cresce: pontoCresce, fraco: pontoFraco, forte: pontoForte }, folhas: lista(v('.ob-carteira__folhas', 'margin'))[0],
    pilha: { degrau: acha(v('.ob-carteira__pilha > .ob-cartao', 'transform'), /\* (\d+)px\)\)$/, 'o degrau da pilha')[0], anda: mov('.ob-carteira__pilha > .ob-cartao', 'transform'), folha: n('.ob-carteira__folha', 'margin-top') },
    fatura: { vao: n('.ob-fatura', 'gap'), entre: n('.ob-fatura > div:first-child', 'gap'), detalhe: texto('.ob-fatura small'), valor: texto('.ob-fatura strong'), barra: n('.ob-fatura__sulco', 'height'), pe: 12 },
  };

  // ShareChart
  const bloco = '.ob-blocos > button > span';
  const bolha = '.ob-bolhas > button';
  const escolhida = ':is(.ob-blocos > button[aria-pressed="true"] > span, .ob-bolhas > button[aria-pressed="true"])';
  const [tom] = acha(v(bloco, 'background'), /^color-mix\(in srgb, var\(--c\) (\d+)%, var\(--color-page\)\)$/, 'a cor fraca do ShareChart');
  const [cheia, papel] = (/^color-mix\(in srgb, var\(--c\) (\d+)%, (#[\da-f]{6})\)$/.exec(v(escolhida, 'background')) ?? falha('A cor cheia do ShareChart mudou.')).slice(1);
  const PARTES = doCodigo('partes');
  const daLista = '.ob-parte__lista button';
  const rosca = '.ob-rosca circle';
  fundo('.ob-rosca', 'inset', 'ShareChart');
  fundo('.ob-rosca::after', 'raised-sm', 'ShareChart');
  fundo(bloco, 'raised-sm', 'ShareChart');
  fundo(bolha, 'card', 'ShareChart');
  const estreito = (prop, seletor, em) => v(seletor, prop, em);
  const [miudaCima, miudaLados] = estreito('padding', bloco, '@container (max-width: 76px)').split(' ').map(px);
  const ShareChart = {
    pinta: [...(/PINTA = \[([^\]]+)\]/.exec(le('src/partes.jsx')) ?? falha('A ordem das cores do ShareChart mudou.'))[1].matchAll(/"(\w+)"/g)].map((x) => x[1]), tom: tom / 100, cheia: Number(cheia) / 100, papel, funda: rgba(v(escolhida, 'box-shadow')),
    diz: { ...texto('.ob .ob-parte__diz, .ob-parte__diz'), cima: lista(v('.ob .ob-parte__diz, .ob-parte__diz', 'margin'))[0], ponto: n('.ob-parte__diz > i', 'width'), vao: n('.ob-parte__diz > i', 'margin-inline-end'), forte: v('.ob-parte__diz > b', 'font-weight') },
    rosca: { tamanho: acha(v('.ob-rosca', 'width'), /^min\(100%, (\d+)px\)$/, 'o anel do ShareChart')[0], raio: PARTES(/cy="100" r="(\d+)"/, 'o raio do ShareChart')[0] / 200, fino: Number(v(rosca, 'stroke-width')) / 200, grosso: Number(v(`${rosca}[data-uso]`, 'stroke-width')) / 200, fraca: Number(v(rosca, 'opacity')), vaoEmUso: PARTES(/\(eu \? ([\d.]+) : ([\d.]+)\)/, 'o vão do anel')[0], vao: PARTES(/\(eu \? ([\d.]+) : ([\d.]+)\)/, 'o vão do anel')[1], meio: um(v('.ob-rosca::after', 'inset')), icone: 22, entre: n('.ob-rosca__meio', 'gap'), lados: recheio('.ob-rosca__meio').fim, nome: texto('.ob-rosca__meio > b'), parte: texto('.ob-rosca__meio > strong'), valor: texto('.ob-rosca__meio > small') },
    lista: { cima: lista(v('.ob-parte__lista', 'margin'))[0], vao: n('.ob-parte__lista', 'gap'), altura: n(daLista, 'min-height'), dentro: n(daLista, 'gap'), ...recheio(daLista), letra: texto(daLista), forte: v(`${daLista}[data-uso] > :is(span, b)`, 'font-weight'), ponto: n(`${daLista} > i`, 'width'), pontoEmUso: Number(v(`${daLista}[data-uso] > i`, 'scale')) },
    blocos: { altura: n('.ob-blocos', 'height'), folga: recheio('.ob-blocos > button').cima, dentro: n(bloco, 'padding'), raio: um(v(bloco, 'border-radius')), icone: 20, sinal: 18, parte: { ...texto('.ob-blocos > button'), fontWeight: v('.ob-blocos b', 'font-weight') }, nome: texto('.ob-blocos small', { linha: 1.35 }), miuda: { ate: 76, cima: miudaCima, lados: miudaLados, parte: px(v('.ob-blocos b', 'font-size', '@container (max-width: 76px)')), nome: px(v('.ob-blocos small', 'font-size', '@container (max-width: 76px)')) }, some: { largura: 44, icone: 84, altura: 44 } },
    bolhas: { largura: acha(v('.ob-bolhas', 'width'), /^min\(100%, (\d+)px\)$/, 'as bolhas')[0], caixa: [300, 256], vao: n(bolha, 'gap'), letra: texto(bolha), miuda: { ate: 34, fontSize: n('.ob-bolhas > button[data-miuda]', 'font-size') }, icone: { ate: 44, grande: 22, pequeno: 18 } },
  };
  for (const em of ['(max-width: 44px)', '(max-height: 84px)', '(max-height: 44px)']) if (!CSS.some((r) => r.em === `@container ${em}` && r.seletor.includes('.ob-blocos'))) falha(`O tamanho ${em} dos blocos mudou.`);

  // FlowChart
  const coluna = '.ob-balanco__colunas > button';
  const barra = '.ob-balanco__par > i';
  const saldo = '.ob-balanco__par > em';
  const partes = (valor, oQue) => { const [maximo, parte] = acha(valor, /^min\((\d+)px, (\d+)%\)$/, oQue); return { maximo, parte: parte / 100 }; };
  const area = '.ob-ponte__area';
  fundo('.ob-saldo > dl > div', 'inset-sm', 'FlowChart');
  usa('.ob-balanco [data-lado="in"]', '--lado', 'var(--color-teal)', 'FlowChart');
  usa('.ob-balanco [data-lado="out"]', '--lado', 'var(--color-red)', 'FlowChart');
  const FlowChart = {
    vao: n('.ob-balanco', 'gap'), saldo: { vao: n('.ob-saldo', 'gap'), entre: n('.ob-saldo__alto', 'gap'), nome: texto('.ob-saldo__alto > small'), valor: texto('.ob-saldo__alto > strong') },
    lados: { vao: n('.ob-saldo > dl', 'gap'), entre: n('.ob-saldo > dl > div', 'gap'), ...recheio('.ob-saldo > dl > div'), raio: um(v('.ob-saldo > dl > div', 'border-radius')), nome: texto('.ob-saldo dt'), dentro: n('.ob-saldo dt', 'gap'), ponto: n('.ob-saldo dt > i', 'width'), valor: texto('.ob-saldo dd') },
    coluna: { entre: n('.ob-balanco__colunas', 'gap'), vao: n(coluna, 'gap'), ...recheio(coluna), raio: um(v(coluna, 'border-radius')), nome: texto(`${coluna} > small`), forte: v(`${coluna}[aria-pressed="true"] > small`, 'font-weight') },
    pares: { altura: n('.ob-balanco__par', 'height'), vao: n('.ob-balanco__par', 'gap'), barra: partes(v(barra, 'width'), 'a barra do FlowChart') }, espelho: { altura: n('.ob-balanco__colunas[data-espelho] .ob-balanco__par', 'height'), barra: partes(v(`.ob-balanco__colunas[data-espelho] ${barra}`, 'width'), 'a barra do espelho') },
    barra: { menor: n(barra, 'min-height'), ponta: um(v(barra, 'border-radius').split(' ')[0]), pe: um(v(barra, 'border-radius').split(' ')[2]), fraca: Number(v(barra, 'opacity')) }, marca: { ...partes(v(saldo, 'width'), 'a marca do saldo'), altura: n(saldo, 'height'), beira: 2, fraca: Number(v(saldo, 'opacity')) },
    chave: { ...texto('.ob .ob-balanco__chave, .ob-balanco__chave'), vao: n('.ob .ob-balanco__chave, .ob-balanco__chave', 'gap'), largura: n('.ob-balanco__chave > em', 'width') }, mes: texto('.ob-balanco__mes > b'),
    ponte: { vao: n('.ob-ponte > div', 'gap'), altura: n(area, 'height'), cima: n(area, 'margin-top'), lados: um(v(`${area} > i`, 'inset-inline')), menor: n(`${area} > i`, 'min-height'), raio: n(`${area} > i`, 'border-radius'), tinha: acha(v(`${area} > i`, 'background'), /var\(--color-muted\) (\d+)%, var\(--color-page\)/, 'a cor do que se tinha')[0] / 100, longe: acha(FOLHA, /\.ob-ponte__area > b \{/, 'o número da ponte') && 7, numero: texto(`${area} > b`), nome: texto('.ob-ponte small'), forte: v('.ob-ponte > [data-lado="has"] small', 'font-weight'), liga: { inicio: um(v(`${area} > u`, 'left')), largura: um(v(`${area} > u`, 'width')), ponto: 2 } },
  };

  // ColorPicker
  const COR = doCodigo('cor');
  const bola = '.ob-cor__bola';
  const [forca, escura, clara] = COR(/FORCA = (\d+), ESCURA = (\d+), CLARA = (\d+)/, 'a força e a claridade das cores');
  fundo('.ob-cor__roda', 'card', 'ColorPicker');
  fundo(bola, 'knob', 'ColorPicker');
  fundo('.ob-cor__meio', 'lid', 'ColorPicker');
  const ColorPicker = {
    vao: n('.ob-cor', 'gap'), desligado: Number(v('.ob-cor[aria-disabled]', 'opacity')), forca, escura, clara, padrao: (/defaultValue = "(#[\dA-F]{6})"/.exec(le('src/cor.jsx')) ?? falha('A cor padrão mudou.'))[1], branco: v('.ob-cor__meio[data-branco]', 'color'), letra: texto('.ob-cor > b'),
    roda: { tamanho: acha(v('.ob-cor__roda', 'width'), /^min\(100%, (\d+)px\)$/, 'a roda')[0], dentro: acha(v('.ob-cor__anel', 'mask'), /transparent (\d+)%/, 'o vão da roda')[0] / 100, claridade: acha(v('.ob-cor__anel', 'background'), /hsl\(0 72% (\d+)%\)/, 'a claridade da roda')[0], meio: um(v('.ob-cor__meio', 'inset')), icone: COR(/nome=\{icon\} size=\{(\d+)\}/, 'o ícone da cor')[0], longe: COR(/50 \+ (\d+) \* Math\.sin/, 'a bolinha da roda')[0] / 100 },
    bola: { tamanho: n(bola, 'width'), beira: acha(v(bola, 'border'), /^(\d+)px solid var\(--color-overlay\)$/, 'a beira da bolinha')[0] }, faixa: { altura: n('.ob-cor__faixa', 'height'), cima: acha(v('.ob-cor__faixa > i', 'inset'), /^(\d+)px 0$/, 'a faixa de claridade')[0] },
  };
  // HoldButton
  const SEGURA = doCodigo('segurar');
  const daPrende = '.ob-prende__botao';
  const discoDaPrende = '.ob-prende__disco';
  const linhaDaPrende = '.ob-prende__linha';
  fundo(daPrende, 'inset', 'HoldButton');
  fundo(discoDaPrende, 'knob', 'HoldButton');
  fundo('.ob-falha[data-erro] > .ob-prende__tampa', 'lid', 'HoldButton');
  pinta(discoDaPrende, 'primary', 'HoldButton');
  pinta(linhaDaPrende, 'primary', 'HoldButton');
  pinta('.ob-prende__texto svg', 'success', 'HoldButton');
  usa(discoDaPrende, 'width', 'var(--disco)', 'HoldButton');
  const [linhaInicio, linhaFim] = v(linhaDaPrende, 'inset-inline').split(' ').map(px);
  const [textoInicio, textoFim] = v('.ob-prende__texto', 'padding-inline').split(' ').map(px);
  const [menorTempo, voltaDaPrende] = SEGURA(/const MENOR = (\d+), VOLTA = (\d+);/, 'os tempos do HoldButton');
  const [toqueCurto, dica] = SEGURA(/const TOQUE = (\d+), DICA = (\d+);/, 'o toque curto do HoldButton');
  const [pede, repique] = SEGURA(/const PEDE = (\d+), REPIQUE = (\d+);/, 'o segundo toque do HoldButton');
  const HoldButton = {
    altura: n(daPrende, 'height'), raio: n(daPrende, 'border-radius'), letra: texto(daPrende), desligado: Number(v(`${daPrende}:disabled`, 'opacity')), inicio: textoInicio, fim: textoFim, vao: n('.ob-prende__texto > span', 'gap'),
    disco: { tamanho: n('.ob-prende', '--disco'), margem: n(discoDaPrende, 'top'), icone: SEGURA(/nome=\{icon\} size=\{(\d+)\}/, 'o ícone do HoldButton')[0] },
    linha: { inicio: linhaInicio, fim: linhaFim, borda: SEGURA(/grosso: 4, borda: (\d+)/, 'a linha do HoldButton')[0], some: mov(linhaDaPrende, 'opacity') }, chega: mov('.ob-prende__texto > span', 'ob-voz-chega', 'animation'),
    // A volta desacelera como 1 - (1 - u)³, que em curva de Bézier é esta.
    dura: SEGURA(/duration = (\d+)/, 'o tempo do HoldButton')[0], menor: menorTempo, volta: { duracao: voltaDaPrende, curva: [1 / 3, 1, 2 / 3, 1].map(casas) }, toque: toqueCurto, dica, pede, repique, salto: SEGURA(/const SALTO = (\d+);/, 'o salto do HoldButton')[0],
  };

  // AmountField
  const VALOR = doCodigo('valor');
  const numero = '.ob-valor__numero';
  const atalho = '.ob-valor__atalhos > button';
  const marcaDoCampo = '.ob-valor__campo::after';
  fundo(atalho, 'raised-sm', 'AmountField');
  fundo(`${atalho}:active`, 'inset-sm', 'AmountField');
  fundo('.ob-falha[data-erro] > .ob-valor__campo', 'lid', 'AmountField');
  pinta(marcaDoCampo, 'primary', 'AmountField', 'background');
  pinta(`${numero} > small`, 'muted', 'AmountField');
  pinta(`${numero}[data-vazio], .ob-valor[data-disabled] ${numero}`, 'placeholder', 'AmountField');
  const [maiorLetra, larguraDaLetra] = acha(v(numero, 'font-size'), /^min\((\d+)px, calc\(100cqi \/ \(var\(--letras\) \* ([\d.]+)\)\)\)$/, 'a letra do AmountField');
  const [campoCimaDoValor, campoLadosDoValor] = v('.ob-valor__campo', 'padding').split(' ').map(px);
  const [vaoDaLinhaDoSaldo, vaoDoSaldo] = v('.ob-valor__saldo > div', 'gap').split(' ').map(px);
  const [atalhosLinha, atalhosVao] = v('.ob-valor__atalhos', 'gap').split(' ').map(px);
  const em1 = (seletor, prop) => parseFloat(v(seletor, prop));
  const AmountField = {
    vao: n('.ob-valor', 'gap'), digitos: VALOR(/const TETO = (\d+)/, 'os dígitos do AmountField')[0],
    campo: { cima: campoCimaDoValor, lados: campoLadosDoValor, raio: um(v('.ob-valor__campo', 'border-radius')) },
    numero: { maximo: maiorLetra, largura: larguraDaLetra, altura: n(numero, 'min-height'), linha: casas(n(numero, 'line-height') / maiorLetra), fontWeight: v(numero, 'font-weight'), espaco: em1(numero, 'letter-spacing'), vao: em1(numero, 'gap') },
    simbolo: { parte: em1(`${numero} > small`, 'font-size'), fontWeight: v(`${numero} > small`, 'font-weight'), espaco: em1(`${numero} > small`, 'letter-spacing'), conta: VALOR(/moeda\.simbolo\.length \* ([\d.]+)/, 'a largura do símbolo')[0] },
    muda: { ...mov(`${numero}[data-mexeu] > span > i`, 'ob-valor-sobe', 'animation'), de: acha(FOLHA, /@keyframes ob-valor-sobe \{ from \{ translate: 0 (\d+)%/, 'o número que sobe')[0] / 100 },
    marca: { largura: 2 * acha(v(marcaDoCampo, 'inset-inline'), /^calc\(50% - (\d+)px\)$/, 'a marca do AmountField')[0], altura: n(marcaDoCampo, 'height'), baixo: n(marcaDoCampo, 'bottom'), abre: mov(marcaDoCampo, 'scale') },
    saldo: { ...texto('.ob-valor__saldo'), entre: n('.ob-valor__saldo', 'gap'), linha: vaoDaLinhaDoSaldo, vao: vaoDoSaldo, forte: v('.ob-valor__saldo b', 'font-weight'), barra: n('.ob-barra__trilho', 'height') },
    atalhos: { linha: atalhosLinha, vao: atalhosVao, altura: n('.ob.ob-touch .ob-valor__atalhos > button', 'height'), largura: n(atalho, 'min-width'), lados: acha(v(atalho, 'padding'), /^0 (\d+)px$/, 'a folga do atalho')[0], letra: { ...texto(atalho), lineHeight: casas(texto(atalho).fontSize * linhaBase) }, desligado: Number(v(`${atalho}:disabled`, 'opacity')), aperta: mov(atalho, 'box-shadow') },
  };

  // PersonPicker
  const PESSOA = doCodigo('pessoa');
  const pessoa = '.ob-rostos button';
  const moeda = '.ob-rostos__moeda';
  fundo(moeda, 'raised-sm', 'PersonPicker');
  fundo(`${pessoa}:active > ${moeda}`, 'inset-sm', 'PersonPicker');
  fundo('.ob-rostos__lista > .ob-sulco::after', 'inset', 'PersonPicker');
  pinta(pessoa, 'muted', 'PersonPicker');
  pinta(`${pessoa}[aria-checked="true"]`, 'accent', 'PersonPicker');
  const PersonPicker = {
    folga: n('.ob-rostos', 'padding'), vao: n('.ob-rostos', 'gap'), largura: acha(v(pessoa, 'flex'), /^1 0 (\d+)px$/, 'a largura de cada pessoa')[0], entre: n(pessoa, 'gap'), raio: um(v(pessoa, 'border-radius')), baixo: recheio(pessoa).baixo, desligado: Number(v(`${pessoa}:disabled`, 'opacity')),
    moeda: n(moeda, 'width'), rosto: PESSOA(/seed=\{p\.seed\} size=\{(\d+)\}/, 'o rosto')[0], icone: PESSOA(/nome="plus" size=\{(\d+)\}/, 'o ícone de outra pessoa')[0], aperta: mov(moeda, 'box-shadow'), nome: texto(pessoa), forte: v(`${pessoa}[aria-checked="true"]`, 'font-weight'), mostra: PESSOA(/folga = (\d+)/, 'a folga da rolagem')[0],
  };

  // Receipt. O papel é um retângulo com uma fileira de dentes embaixo.
  const RECIBO = doCodigo('recibo');
  const papelDoRecibo = '.ob-recibo__papel';
  const folhaDoRecibo = `${papelDoRecibo} > div`;
  const altoDoRecibo = '.ob-recibo__alto';
  const doDado = '.ob-recibo dl > div';
  fundo('.ob-recibo__fenda::before', 'inset', 'Receipt');
  pinta(folhaDoRecibo, 'overlay', 'Receipt', 'background');
  usa('.ob-recibo', '--tom', 'var(--color-success)', 'Receipt');
  usa('.ob-recibo[data-estado="pending"]', '--tom', 'var(--color-warning)', 'Receipt');
  usa('.ob-recibo[data-estado="failed"]', '--tom', 'var(--color-danger)', 'Receipt');
  pinta(`.ob ${altoDoRecibo} > p, ${altoDoRecibo} > p`, 'muted', 'Receipt');
  pinta('.ob-recibo dt', 'muted', 'Receipt');
  const [sombraX, sombraY, borrao] = acha(v(papelDoRecibo, 'filter'), /^drop-shadow\((\d+)px (\d+)px (\d+)px var\(--color-relief-shade\)\)$/, 'a sombra do papel');
  const dentes = [...v(folhaDoRecibo, 'clip-path').matchAll(/([\d.]+)% calc\(100% - (\d+)px\)/g)];
  const altoDoDente = Math.max(...dentes.map((d) => Number(d[2])));
  if (!altoDoDente || dentes.length < 10) falha('O picote do Receipt mudou de forma.');
  const saiDoRecibo = recheio('.ob-recibo__sai');
  const foraDoRecibo = -acha(v('.ob-recibo__sai', 'margin'), /^0 (-\d+)px$/, 'a folga do papel')[0];
  const [linhaDoDado, vaoDoDado] = v(doDado, 'gap').split(' ').map(px);
  const Receipt = {
    vao: n('.ob-recibo', 'gap'), fenda: { altura: n('.ob-recibo__fenda::before', 'height'), raio: n('.ob-recibo__fenda::before', 'border-radius'), cima: n('.ob-recibo__fenda', 'padding-top') },
    sai: { ...mov(papelDoRecibo, 'ob-recibo-sai', 'animation'), de: acha(FOLHA, /@keyframes ob-recibo-sai \{ from \{ translate: 0 (-\d+)%/, 'o papel que sai')[0] / 100, fora: foraDoRecibo, lados: saiDoRecibo.fim, baixo: saiDoRecibo.baixo },
    // A sombra do filtro é medida pelo desvio, que é metade do borrão de uma caixa.
    papel: { ...recheio(folhaDoRecibo), vao: n(folhaDoRecibo, 'gap'), dente: altoDoDente, quantos: dentes.length - 1, sombra: porTema((c) => `${sombraX}px ${sombraY}px ${2 * borrao}px ${c.reliefShade}`) },
    alto: { vao: n(altoDoRecibo, 'gap'), estado: texto(`${altoDoRecibo} > span`), titulo: texto(`${altoDoRecibo} > strong`), detalhe: texto(`.ob ${altoDoRecibo} > p, ${altoDoRecibo} > p`) },
    dado: { ...texto('.ob-recibo dl'), altura: n(doDado, 'min-height'), linha: linhaDoDado, vao: vaoDoDado, forte: v('.ob-recibo dd', 'font-weight') },
    pe: { vao: n('.ob-recibo__pe', 'gap') }, copiou: RECIBO(/setDito\(""\); \}, (\d+)\)/, 'o tempo de "Copiado"')[0],
  };

  // SendFlight
  const VIAGEM = doCodigo('viagem');
  usa('.ob-viagem__fio', 'stroke', 'var(--color-primary)', 'SendFlight');
  const [liga, recolhe] = VIAGEM(/const LIGA = (\d+), RECOLHE = (\d+);/, 'os tempos do SendFlight');
  const [pulso, meioDoPulso, duraPulso] = VIAGEM(/scale: ([\d.]+), offset: ([\d.]+) \}, \{ scale: 1 \}\], \{ duration: (\d+)/, 'o pulso do SendFlight');
  const curvaDoFio = curva((/VAI = "([^"]+)"/.exec(le('src/viagem.jsx')) ?? falha('A curva do fio mudou.'))[1]);
  const SendFlight = {
    folga: VIAGEM(/FOLGA = (\d+)/, 'a folga do fio')[0], grosso: Number(v('.ob-viagem__fio', 'stroke-width')), liga: { duracao: liga, curva: curvaDoFio }, recolhe: { duracao: recolhe, curva: curvaDoFio }, some: { duracao: liga, curva: curva('cubic-bezier(0.42, 0, 1, 1)') },
    pulso: { escala: pulso, sobe: { duracao: casas(duraPulso * meioDoPulso), curva: curva('ease-out') }, desce: { duracao: casas(duraPulso * (1 - meioDoPulso)), curva: curva('ease-out') } },
  };
  return { Apps, DockBar, RowActions, DayList, CallPanel, TimedRequest, TimeRange, ReorderList, PostCard, CodeScanner, WalletCard, ShareChart, FlowChart, ColorPicker, HoldButton, AmountField, PersonPicker, Receipt, SendFlight };
}
/** "20px auto calc(…)" vira números; o que não é medida solta conta como 0. */
const lista = (valor) => valor.replace(/calc\([^()]*(?:\([^()]*\)[^()]*)*\)/g, 'auto').split(/\s+/).map((x) => (x === 'auto' ? 0 : px(x)));

/** Os desenhos de cada família de arquivo e a terminação de cada uma, de src/arquivos.jsx. */
export function desenhosDeArquivo(formas) {
  const fonte = le('src/arquivos.jsx');
  const folha = (/const FOLHA = <>(.*)<\/>;/.exec(fonte) ?? falha('A folha dos arquivos mudou.'))[1];
  const corpo = (/const DESENHOS = \{([\s\S]*?)\n\};/.exec(fonte) ?? falha('Os desenhos dos arquivos mudaram.'))[1];
  const desenhos = Object.fromEntries([...corpo.matchAll(/^ {2}(\w+): <>(.*)<\/>,$/gm)].map(([, nome, svg]) => [`arquivo-${nome}`, formas(svg.replace('{FOLHA}', folha))]));
  desenhos['arquivo-file'] = formas(folha);
  const grupos = (/fromEntries\(Object\.entries\(\{([\s\S]*?)\}\)\.flatMap/.exec(fonte) ?? falha('As terminações dos arquivos mudaram.'))[1];
  const terminacoes = Object.fromEntries([...grupos.matchAll(/(\w+): "([^"]+)"/g)].map(([, k, x]) => [k, x]));
  for (const k of Object.keys(terminacoes)) if (k !== 'key' && !desenhos[`arquivo-${k}`]) falha(`Sem desenho para os arquivos "${k}".`);
  return { desenhos, terminacoes };
}
