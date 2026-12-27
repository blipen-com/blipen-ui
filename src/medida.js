// Um número com a sua unidade, no formato do idioma em uso. Serve ao cartão de indicador e ao gráfico.
import { formatNumber } from "./i18n.jsx";

/** Aceita só número de verdade: nada de null, texto ou NaN. */
export const ehNumero = (v) => typeof v === "number" && Number.isFinite(v);

/** O número no idioma em uso. O muito pequeno sai com três algarismos: com as casas de costume, viraria 0. */
export const numero = (n) => formatNumber(n, n !== 0 && Math.abs(n) < 0.01 ? { maximumSignificantDigits: 3 } : undefined);

/** "6 pontos", "33%". O sinal de porcentagem segue o idioma: em francês e alemão ele fica separado do número. */
export function comUnidade(n, unidade) {
  if (unidade === "%") return formatNumber(n / 100, { style: "percent", maximumFractionDigits: 2 });
  return numero(n) + (unidade ? " " + unidade : "");
}
