// StageFunnel: quantos chegam a cada etapa e onde se perde mais. Peça da Blipen UI, escrita aqui.
import { useCorre } from "./corre.js";
import { formatNumber, t, useLocale } from "./i18n.jsx";
import { ehNumero, numero } from "./medida.js";

/** De cada etapa para a seguinte: a parte que passa, e em qual delas passa menos. -1 quando ninguém se perde. */
export function passagens(valores) {
  const taxas = valores.slice(1).map((v, i) => (ehNumero(v) && ehNumero(valores[i]) && valores[i] > 0 ? v / valores[i] : null));
  const menor = Math.min(...taxas.filter((x) => x !== null));
  return { taxas, pior: menor < 1 ? taxas.indexOf(menor) : -1 };
}

function Etapa({ etapa, topo, taxa, pior, format }) {
  const tem = ehNumero(etapa.value), mostra = useCorre(tem ? etapa.value : null);
  const passa = taxa == null ? null : formatNumber(taxa, { style: "percent", maximumFractionDigits: 0 });
  return (
    <li>
      <strong>{tem ? format(mostra ?? etapa.value) : <><span aria-hidden="true">—</span><span className="ob-sr">{t("aui.noValue")}</span></>}</strong>
      <span className="ob-funil__tubo" data-vazio={!(tem && etapa.value > 0) || undefined} style={{ "--parte": tem && topo > 0 ? Math.max(0, etapa.value / topo) : 0 }} aria-hidden="true"><i /></span>
      <span className="ob-funil__nome">{etapa.label}</span>
      {passa && <span className="ob-funil__passa" data-pior={pior || undefined}><span aria-hidden="true">{passa}</span><span className="ob-sr">{t("aui.funnel.pass", { percent: passa })}</span></span>}
    </li>
  );
}

/** As etapas de um caminho, da primeira à última: um tubo para cada uma, a parte que passa entre elas e a maior perda. */
export function StageFunnel({ stages, label, format = numero, unit, className, ...rest }) {
  useLocale();
  const valores = stages.map((x) => x.value), { taxas, pior } = passagens(valores), topo = Math.max(0, ...valores.filter(ehNumero));
  const perda = pior < 0 ? 0 : valores[pior] - valores[pior + 1], nome = typeof unit === "function" ? unit(perda) : unit;
  return (
    <div {...rest} className={["ob-funil", className].filter(Boolean).join(" ")} role="group" aria-label={label}>
      <ol role="list" style={{ "--etapas": stages.length }}>
        {stages.map((x, i) => <Etapa key={x.id ?? i} etapa={x} topo={topo} taxa={taxas[i]} pior={i === pior} format={format} />)}
      </ol>
      {pior >= 0 && <p>{t("aui.funnel.loss")} <b>{t("aui.funnel.step", { from: stages[pior].label, to: stages[pior + 1].label })}</b>, {format(perda)}{nome ? " " + nome : ""}</p>}
    </div>
  );
}
