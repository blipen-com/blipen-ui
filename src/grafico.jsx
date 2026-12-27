// TrendChart: um número ao longo do tempo. Nada aqui mede a tela para desenhar: a altura é conhecida e a largura vai em
// porcentagem, então o servidor e o navegador fazem o mesmo desenho.
import { useState } from "react";
import { t, formatNumber, useLocale } from "./i18n.jsx";
import { comUnidade, ehNumero } from "./medida.js";

const ALTURA = 200, ALTURA_MINI = 48;
const FOLGA_MINI = 5; // meia marca: o ponto mais alto da miniatura não encosta na borda
// Larguras de referência do desenho, em px, para escolher quantas datas cabem. O CSS mostra o grupo certo (@container).
const LARGURAS = { p: 200, m: 380, g: 620 };
const LETRA = 7, DATA_MAX = 140, VAO = 14; // largura média de uma letra, a maior data e o espaço entre duas

/**
 * As marcas do eixo: múltiplos de 1, 2 ou 5 vezes uma potência de dez, no máximo cinco, com o menor e o maior valor dentro.
 * Se todos os valores são inteiros, as marcas também são: não existe meia senha.
 */
function marcas(valores) {
  let menor = Math.min(...valores), maior = Math.max(...valores);
  if (menor === maior) {
    const folga = Math.abs(menor) >= 1 ? Math.max(1, Math.abs(menor) * 0.1) : Math.abs(menor) || 1;
    menor = menor >= 0 ? Math.max(0, menor - folga) : menor - folga;
    maior += folga;
  }
  const certo = (v) => Number(v.toPrecision(15)); // tira a sobra da conta com vírgula: 0,30000000000000004
  const bruto = certo((maior - menor) / 3), base = 10 ** Math.floor(Math.log10(bruto));
  let passo = [1, 2, 5, 10].map((m) => certo(m * base)).find((p) => p >= bruto) ?? 10 * base;
  if (valores.every(Number.isInteger)) passo = Math.max(1, passo);
  const de = Math.floor(certo(menor / passo)), ate = Math.ceil(certo(maior / passo));
  return Array.from({ length: ate - de + 1 }, (_, i) => certo((de + i) * passo));
}

// O texto das marcas. Números grandes saem curtos ("1,5 mi"), a não ser que duas marcas fiquem com o mesmo texto.
function textosDoEixo(lista, unidade) {
  if (unidade === "%") return lista.map((n) => comUnidade(n, "%"));
  if (Math.max(...lista.map(Math.abs)) >= 10000) {
    const curtos = lista.map((n) => formatNumber(n, { notation: "compact", maximumFractionDigits: 2 }));
    if (new Set(curtos).size === curtos.length) return curtos;
  }
  return lista.map((n) => formatNumber(n, { maximumFractionDigits: 20 })); // o passo pode ser menor que um milésimo
}

// De quantas em quantas datas mostrar em cada largura, a contar da última, para uma não encostar na outra.
function pulos(rotulos) {
  const letras = Math.max(...rotulos.map((r) => String(r).length)), cada = Math.min(DATA_MAX, letras * LETRA);
  return Object.entries(LARGURAS).map(([nome, largura]) => [nome, Math.max(1, Math.ceil(((cada + VAO) * (rotulos.length - 1)) / (largura - cada)))]);
}

// Os trechos seguidos de uma série. Um valor que falta interrompe a linha.
function trechos(serie) {
  const saida = [];
  serie.forEach((v, i) => { if (v === null) return; if (i > 0 && serie[i - 1] !== null) saida.at(-1).push(i); else saida.push([i]); });
  return saida;
}

/** Uma ou duas séries de números ao longo do tempo. Com `compact`, só a linha, para caber em um `StatCard`. */
export function TrendChart({ label, labels, current, previous, currentLabel, previousLabel, unit, height, compact = false, initialPoint, className, ...rest }) {
  useLocale();
  const [ativo, setAtivo] = useState(null);
  const n = labels.length, alto = height ?? (compact ? ALTURA_MINI : ALTURA);
  const limpa = (serie) => labels.map((_, i) => (ehNumero(serie?.[i]) ? serie[i] : null));
  const series = [{ nome: currentLabel ?? t("aui.trend.current"), tipo: "atual", valores: limpa(current) }];
  if (previous) series.push({ nome: previousLabel ?? t("aui.trend.previous"), tipo: "anterior", valores: limpa(previous) });
  const todos = series.flatMap((s) => s.valores).filter((v) => v !== null);
  const classe = ["ob-grafico", compact && "ob-grafico--mini", className].filter(Boolean).join(" ");

  if (!todos.length)
    return (
      <div {...rest} className={classe} role="group" aria-label={label}>
        <p className="ob-grafico__vazio" style={{ height: alto }}>{t("aui.trend.empty")}</p>
      </div>
    );

  const eixo = compact ? [] : marcas(todos), textos = compact ? [] : textosDoEixo(eixo, unit);
  const baixo = compact ? Math.min(...todos) : eixo[0], cima = compact ? Math.max(...todos) : eixo.at(-1), folga = compact ? FOLGA_MINI : 0;
  // arredonda para a mesma conta dar o mesmo texto em qualquer máquina
  const x = (i) => (n === 1 ? 50 : Number(((i / (n - 1)) * 100).toFixed(3)));
  const y = (v) => Number((cima === baixo ? alto / 2 : folga + ((cima - v) / (cima - baixo)) * (alto - folga * 2)).toFixed(2));

  const inicio = Number.isInteger(initialPoint) && initialPoint >= 0 && initialPoint < n ? initialPoint : null;
  const mexendo = ativo !== null && ativo < n;
  const marcado = mexendo ? ativo : inicio;
  // por onde o teclado entra: o ponto destacado ou o último com valor
  const entrada = inicio ?? labels.findLastIndex((_, i) => series.some((s) => s.valores[i] !== null));
  const valor = (s, i) => (s.valores[i] === null ? t("aui.noValue") : comUnidade(s.valores[i], unit));
  const lido = marcado ?? entrada;
  const frase = `${labels[lido]}: ` + series.map((s) => (series.length > 1 ? s.nome + " " : "") + valor(s, lido)).join(", ");

  const aponta = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (r.width) setAtivo(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))));
  };
  const tecla = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape") {
      if (!mexendo) return; // já saiu: o Esc é de quem está em volta, como um diálogo
      setAtivo(null);
      e.stopPropagation();
    } else {
      const vai = { ArrowRight: lido + 1, ArrowUp: lido + 1, ArrowLeft: lido - 1, ArrowDown: lido - 1, Home: 0, End: n - 1 }[e.key];
      if (vai === undefined) return;
      setAtivo(Math.max(0, Math.min(n - 1, vai)));
    }
    e.preventDefault();
  };

  // A etiqueta fica do lado com mais espaço, a 10px dos pontos. O deslize igual à posição a mantém dentro do desenho.
  const alturas = marcado === null ? [] : series.map((s) => s.valores[marcado]).filter((v) => v !== null).map(y);
  const alta = alturas.length ? Math.min(...alturas) : alto / 2, funda = alturas.length ? Math.max(...alturas) : alto / 2;
  const deLado = (i) => ({ left: x(i) + "%", "--desliza": -x(i) + "%" });
  const ondeEtiqueta = alta >= alto - funda ? { bottom: alto - alta + 14 } : { top: funda + 14 };
  const datas = compact ? [] : pulos(labels);

  return (
    <div {...rest} className={classe}>
      {!compact && series.length > 1 && (
        <div className="ob-grafico__legenda" aria-hidden="true">
          {series.map((s) => <span key={s.tipo}><i className="ob-grafico__amostra" data-serie={s.tipo} />{s.nome}</span>)}
        </div>
      )}
      <div className="ob-grafico__corpo">
        {!compact && (
          <div className="ob-grafico__valores" aria-hidden="true" style={{ height: alto }}>
            {/* a forma curta de um número pode variar entre versões do Intl: fica a do servidor */}
            {eixo.map((m, i) => <span key={m} style={{ top: y(m) }} suppressHydrationWarning>{textos[i]}</span>)}
          </div>
        )}
        <div
          className="ob-grafico__area" data-mexendo={mexendo || undefined} style={{ height: alto }} tabIndex={0} role="slider" aria-label={label} aria-orientation="horizontal"
          aria-valuemin={1} aria-valuemax={n} aria-valuenow={lido + 1} aria-valuetext={frase}
          onPointerMove={aponta} onPointerDown={aponta} onPointerLeave={(e) => { if (e.pointerType !== "touch") setAtivo(null); }}
          onFocus={() => setAtivo((a) => a ?? entrada)} onBlur={() => setAtivo(null)} onKeyDown={tecla}
        >
          {eixo.map((m) => <span key={m} className="ob-grafico__apoio" data-zero={(m === 0 && baixo < 0) || undefined} style={{ top: y(m) }} />)}
          {marcado !== null && (mexendo || !compact) && <span className="ob-grafico__guia" style={{ left: x(marcado) + "%" }} />}
          <svg className="ob-grafico__linhas" viewBox={`0 0 100 ${alto}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
            {[...series].reverse().map((s) => (
              <path key={s.tipo} data-serie={s.tipo} vectorEffect="non-scaling-stroke" d={trechos(s.valores).filter((p) => p.length > 1).map((p) => "M" + p.map((i) => `${x(i)} ${y(s.valores[i])}`).join("L")).join("")} />
            ))}
          </svg>
          {/* um valor sem vizinhos não faz linha: vira um ponto */}
          {[...series].reverse().flatMap((s) => trechos(s.valores).filter((p) => p.length === 1).map(([i]) => <span key={s.tipo + i} className="ob-grafico__ponto" data-serie={s.tipo} style={{ left: x(i) + "%", top: y(s.valores[i]) }} />))}
          {marcado !== null && [...series].reverse().map((s) => s.valores[marcado] !== null && <span key={s.tipo} className="ob-grafico__ponto" data-marcado="" data-serie={s.tipo} style={{ left: x(marcado) + "%", top: y(s.valores[marcado]) }} />)}
          {marcado !== null && (mexendo || !compact) && (
            <div className="ob-grafico__etiqueta" aria-hidden="true" style={{ ...deLado(marcado), ...ondeEtiqueta }}>
              <span className="ob-grafico__quando">{labels[marcado]}</span>
              {series.map((s) => (
                <span key={s.tipo} className="ob-grafico__par">
                  {series.length > 1 && <span className="ob-grafico__nome"><i className="ob-grafico__amostra" data-serie={s.tipo} />{s.nome}</span>}
                  <strong>{valor(s, marcado)}</strong>
                </span>
              ))}
            </div>
          )}
        </div>
        {!compact && (
          <div className="ob-grafico__datas" aria-hidden="true">
            {labels.map((r, i) => {
              const cabe = datas.filter(([, pulo]) => (n - 1 - i) % pulo === 0).map(([nome]) => nome).join(" ");
              return cabe && <span key={i} data-cabe={cabe} style={deLado(i)}>{r}</span>;
            })}
          </div>
        )}
      </div>
      {/* os mesmos valores em tabela, para quem ouve a tela ler tudo sem andar ponto a ponto */}
      <div className="ob-sr">
        <table>
          <caption>{label}</caption>
          <thead><tr><td />{series.map((s) => <th key={s.tipo} scope="col">{s.nome}</th>)}</tr></thead>
          <tbody>{labels.map((r, i) => <tr key={i}><th scope="row">{r}</th>{series.map((s) => <td key={s.tipo}>{valor(s, i)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
