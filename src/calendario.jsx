// Calendar: o dia escolhido em destaque, a semana ou o mês num sulco e o que há naquele dia. Peça da Blipen UI, escrita aqui.
// A escolha é um disco só, que desliza de um dia ao outro. De semana para mês, o cartão se abre em volta da semana à vista.
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { IconButton } from "@ui/icon-button-clean";
import { SegmentedControl } from "./filtros.jsx";
import { ICONS } from "./icons.jsx";
import { isRtl, t, useLocale } from "./i18n.jsx";

const semAviso = () => () => {};
/** true no servidor e enquanto o React assume a página que veio dele; depois, false. */
const useNoServidor = () => useSyncExternalStore(semAviso, () => false, () => true);

// Um dia é um número: quantos dias desde 1970, em UTC. Assim nem o fuso nem o horário de verão mudam a conta.
const DIA = 864e5, LINHAS = 3;
const data = (n) => new Date(n * DIA);
export const paraTexto = (n) => data(n).toISOString().slice(0, 10);
/** "2026-12-25" vira número; texto que não é um dia de verdade vira null. */
export function paraNumero(texto) {
  if (typeof texto !== "string" || !/^\d{4}-\d\d-\d\d$/.test(texto)) return null;
  const n = Date.parse(texto + "T00:00:00Z") / DIA;
  return Number.isInteger(n) && paraTexto(n) === texto ? n : null;
}
const agora = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA); };
const noMes = (n, mais, dia) => { const d = data(n); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + mais, dia) / DIA; };
/** O mesmo dia em outro mês; se ele não existe lá (31 de fevereiro), o último do mês. */
export const somaMes = (n, mais) => Math.min(noMes(n, mais, data(n).getUTCDate()), noMes(n, mais + 1, 0));
/** O mês de um dia, em semanas inteiras: onde começa, quantas são e em que linha e coluna o dia cai. */
export function grade(n, comeco) {
  const primeiro = noMes(n, 0, 1), ultimo = noMes(n, 1, 0), inicio = primeiro - ((data(primeiro).getUTCDay() - comeco + 7) % 7);
  return { primeiro, ultimo, inicio, semanas: Math.floor((ultimo - inicio) / 7) + 1, linha: Math.floor((n - inicio) / 7), coluna: (n - inicio) % 7 };
}
const maiuscula = (s, loc) => s.charAt(0).toLocaleUpperCase(loc) + s.slice(1);
const Desenho = ({ nome }) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[nome]()}</svg>;

/** Um calendário de semana ou de mês, com os compromissos do dia escolhido. */
export function Calendar({
  value, defaultValue, onChange, view, defaultView = "week", onViewChange, events = [], onAdd, addLabel, action, today, weekStart,
  className, style, "aria-label": nome,
}) {
  const loc = useLocale(), servidor = useNoServidor(), raiz = useRef(null), foca = useRef(false);
  const [diaDentro, setDiaDentro] = useState(defaultValue), [vistaDentro, setVistaDentro] = useState(defaultView);
  // O servidor não sabe que dia é para a pessoa. Sem um dia escolhido, ele só guarda o lugar, e o navegador preenche.
  const hoje = paraNumero(today) ?? (servidor ? null : agora());
  const escolhido = paraNumero(value) ?? paraNumero(diaDentro) ?? hoje, dia = escolhido ?? 0;
  const vista = (view ?? vistaDentro) === "month" ? "month" : "week", mes = vista === "month";
  const comeco = weekStart ?? (/^(pt|en)\b/.test(loc) ? 0 : 1);
  const { primeiro, ultimo, inicio, semanas, linha, coluna } = grade(dia, comeco);

  // o que troca entra com movimento; o que já estava na página quando ela abriu, não
  const [antes, setAntes] = useState(escolhido), [mudou, setMudou] = useState(false), [rumo, setRumo] = useState();
  if (antes !== escolhido) {
    setAntes(escolhido);
    if (antes !== null) {
      setMudou(true);
      if (noMes(antes, 0, 1) !== primeiro) setRumo(dia > antes ? "frente" : "tras");
    }
  }

  const vai = (n) => {
    if (n === escolhido) return;
    if (value === undefined) setDiaDentro(paraTexto(n));
    onChange?.(paraTexto(n));
  };
  const daGrade = (n) => { foca.current = true; vai(n); };
  const passa = (lado) => vai(mes ? somaMes(dia, lado) : dia + 7 * lado);
  // ao trocar de mês os botões são outros: o foco vai junto com a escolha
  useLayoutEffect(() => {
    if (foca.current) raiz.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({ preventScroll: true });
    foca.current = false;
  }, [escolhido]);
  const aoTeclar = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const lado = isRtl(loc) ? -1 : 1;
    const para = { ArrowLeft: dia - lado, ArrowRight: dia + lado, ArrowUp: dia - 7, ArrowDown: dia + 7, Home: dia - coluna, End: dia - coluna + 6, PageUp: somaMes(dia, -1), PageDown: somaMes(dia, 1) }[e.key];
    if (para === undefined) return;
    e.preventDefault();
    daGrade(para);
  };

  const escreve = (n, opcoes) => new Intl.DateTimeFormat(loc, { timeZone: "UTC", ...opcoes }).format(data(n));
  const porDia = new Map();
  for (const x of events) porDia.set(x.date, [...(porDia.get(x.date) ?? []), x]);
  const doDia = [...(porDia.get(paraTexto(dia)) ?? [])].sort((a, b) => (a.time ?? "").localeCompare(b.time ?? "")); // sem hora vem antes
  const cabem = doDia.length > LINHAS ? LINHAS - 1 : LINHAS, aMostra = doDia.slice(0, cabem), sobra = doDia.length - aMostra.length;
  const mesPorExtenso = maiuscula(escreve(dia, { month: "long", year: "numeric" }), loc);

  return (
    <section ref={raiz} className={["ob-cal", className].filter(Boolean).join(" ")} aria-label={nome ?? t("aui.cal.label")} data-vaga={escolhido === null || undefined}
      style={{ "--semanas": mes ? semanas : 1, "--linha": linha, "--disco": mes ? linha : 0, "--coluna": coluna, "--itens": Math.max(1, aMostra.length + (sobra ? 1 : 0)), ...style }}>
      <div className="ob-cal__topo">
        <SegmentedControl variant="tray" size="sm" aria-label={t("aui.cal.view")} value={vista} onChange={(v) => { if (view === undefined) setVistaDentro(v); onViewChange?.(v); }}
          options={[{ value: "week", label: t("aui.cal.week") }, { value: "month", label: t("aui.cal.month") }]} />
        <div className="ob-cal__acoes">
          <IconButton variant="secondary" className="ob-cal__volta" icon={<Desenho nome="back" />} label={t(mes ? "aui.cal.prevMonth" : "aui.cal.prevWeek")} onClick={() => passa(-1)} />
          <IconButton variant="secondary" className="ob-cal__segue" icon={<Desenho nome="back" />} label={t(mes ? "aui.cal.nextMonth" : "aui.cal.nextWeek")} onClick={() => passa(1)} />
          {action}
        </div>
      </div>

      <time className="ob-cal__data" dateTime={escolhido === null ? undefined : paraTexto(dia)}>
        <span key={"n" + dia} className="ob-cal__numero" data-entra={mudou || undefined}>{data(dia).getUTCDate()}</span>{" "}
        <span key={"d" + dia} className="ob-cal__nome" data-entra={mudou || undefined}>
          <strong>{maiuscula(escreve(dia, { weekday: "long" }), loc)}</strong>{" "}
          <small>{mesPorExtenso}</small>
        </span>
      </time>

      <div className="ob-cal__sulco" role="grid" aria-label={mesPorExtenso} onKeyDown={aoTeclar}>
        <div className="ob-cal__semana ob-cal__letras" role="row">
          {Array.from({ length: 7 }, (_, i) => <span key={i} role="columnheader" aria-label={escreve(inicio + i, { weekday: "long" })}>{escreve(inicio + i, { weekday: "narrow" })}</span>)}
        </div>
        <div className="ob-cal__janela" role="rowgroup">
          <span className="ob-cal__disco" aria-hidden="true" />
          <div key={primeiro} className="ob-cal__dias" role="presentation" data-entra={rumo}>
            {Array.from({ length: semanas }, (_, s) => (
              <div key={s} className="ob-cal__semana" role="row" data-fora={(!mes && s !== linha) || undefined}>
                {Array.from({ length: 7 }, (_, i) => {
                  const n = inicio + s * 7 + i, quantos = porDia.get(paraTexto(n))?.length ?? 0, este = n === escolhido;
                  return (
                    <div key={i} role="gridcell" aria-selected={este}>
                      <button type="button" className="ob-cal__botao" tabIndex={este ? 0 : -1} onClick={() => daGrade(n)} data-escolhido={este || undefined}
                        data-outro={n < primeiro || n > ultimo || undefined} aria-current={n === hoje ? "date" : undefined}
                        aria-label={[escreve(n, { dateStyle: "full" }), quantos ? t("aui.cal.events", { count: quantos }) : ""].filter(Boolean).join(", ")}>
                        {data(n).getUTCDate()}
                        {quantos > 0 && <span className="ob-cal__pontos" aria-hidden="true">{Array.from({ length: Math.min(3, quantos) }, (_, p) => <i key={p} />)}</span>}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ob-cal__pe">
        <div className="ob-cal__agenda" aria-live="polite">
          <ul key={dia} data-entra={mudou || undefined}>
            {aMostra.map((x, i) => (
              <li key={x.id ?? i}>{x.time && <time>{x.time}</time>}<b>{x.title}</b>{x.place && <span>{x.place}</span>}</li>
            ))}
            {!doDia.length && <li><span>{t("aui.cal.empty")}</span></li>}
            {sobra > 0 && <li><span>{t("aui.cal.more", { count: sobra })}</span></li>}
          </ul>
        </div>
        {onAdd && <IconButton variant="primary" className="ob-cal__mais" icon={<Desenho nome="plus" />} label={addLabel ?? t("aui.cal.add")} onClick={() => onAdd(paraTexto(dia))} />}
      </div>
    </section>
  );
}
