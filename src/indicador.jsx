// StatCard: um número com contexto, em um sulco de cantos de cartão.
import { useId } from "react";
import { Skeleton } from "@ui/skeleton-clean";
import { ICONS } from "./icons.jsx";
import { t, useLocale } from "./i18n.jsx";
import { comUnidade, ehNumero, numero } from "./medida.js";

// O sinal da variação: a seta do conjunto, virada para cima ou para baixo pelo CSS; sem mudança, um traço.
const Sinal = ({ rumo }) => (
  <svg className="ob-indicador__sinal" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {ICONS[rumo === "same" ? "minus" : "arrow-right"]()}
  </svg>
);

// Enquanto carrega, o conteúdo continua ocupando o lugar, invisível, e o esqueleto fica por cima: o cartão não muda de tamanho.
const Lugar = ({ espera, largura, altura, children, ...rest }) => (
  <div {...rest} data-espera={espera || undefined}>
    {espera ? <div className="ob-indicador__guarda">{children}</div> : children}
    {espera && <Skeleton className="ob-indicador__esqueleto" width={largura} height={altura} aria-hidden="true" />}
  </div>
);

/** Um indicador de um painel de resumo: rótulo, número, quanto mudou, um gráfico pequeno e um rodapé. */
export function StatCard({ label, value, change, changeUnit, period, betterWhen = "higher", chart, footer, loading = false, className, ...rest }) {
  useLocale();
  const id = useId();
  const vazio = value == null || value === "" || Number.isNaN(value);
  const texto = vazio ? "–" : typeof value === "number" ? numero(value) : String(value);
  // número comprido encolhe pela quantidade de letras, que o servidor também conhece; a altura da linha é sempre a mesma
  const tamanho = texto.length > 15 ? "pequeno" : texto.length > 9 ? "medio" : undefined;

  const mudou = ehNumero(change);
  const rumo = !mudou || change === 0 ? "same" : change > 0 ? "up" : "down";
  const tom = rumo === "same" ? "neutro" : (rumo === "up") === (betterWhen !== "lower") ? "bom" : "ruim";
  // carregando, a linha da variação já tem lugar se o período ou a variação vierem, mesmo com `change={null}`
  const temLinha = mudou || (loading && (change !== undefined || period != null));
  const quanto = mudou || loading ? comUnidade(Math.abs(mudou ? change : 10), changeUnit) : "";
  const parado = mudou && change === 0;

  return (
    <div {...rest} className={["ob-indicador", className].filter(Boolean).join(" ")} role="group" aria-labelledby={id}>
      <p id={id} className="ob-indicador__rotulo">{label}</p>
      {loading && <span className="ob-sr" role="status">{t("aui.loading")}</span>}
      <Lugar espera={loading} largura="min(96px, 60%)" altura={24} className="ob-indicador__valor" data-tamanho={tamanho}>
        {vazio ? <><span aria-hidden="true">{texto}</span><span className="ob-sr">{t("aui.noValue")}</span></> : texto}
      </Lugar>
      {temLinha && (
        <Lugar espera={loading} largura="min(150px, 80%)" altura={12} className="ob-indicador__linha">
          <span className="ob-indicador__mudanca" data-tom={tom} data-rumo={rumo}>
            <Sinal rumo={rumo} />
            {parado ? t("aui.change.same") : <><span aria-hidden="true">{quanto}</span><span className="ob-sr">{t("aui.change." + rumo, { amount: quanto })}</span></>}
          </span>
          {period != null && <>{" "}<span>{period}</span></>}
        </Lugar>
      )}
      {chart != null && <Lugar espera={loading} largura="100%" altura={10} className="ob-indicador__grafico">{chart}</Lugar>}
      {footer != null && <div className="ob-indicador__pe">{footer}</div>}
    </div>
  );
}
