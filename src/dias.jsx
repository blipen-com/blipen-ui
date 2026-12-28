// DayList: o que aconteceu, em ordem, dia por dia, em uma linha do tempo. Peça da Blipen UI, escrita aqui. É só para ver.
import { emMinutos, escreve } from "./dia.jsx";
import { classes } from "./gesto.jsx";
import { t, useLocale } from "./i18n.jsx";

/** Os acontecimentos de cada dia, com a hora ao lado de um ponto no sulco. */
export function DayList({ days, label, emptyText, format, titleAs: T = "h3", className, ...rest }) {
  useLocale();
  const vazia = days.every((d) => !d.items.length);
  return (
    <div {...rest} role={label ? "group" : undefined} aria-label={label} className={classes("ob-tempo", className)}>
      {vazia ? <p>{emptyText ?? t("aui.nothingHere")}</p> : days.filter((d) => d.items.length).map((d) => (
        <section key={d.id ?? d.label}>
          <T>{d.label}</T>
          <ul role="list">
            {d.items.map((x, i) => {
              const min = emMinutos(x.time);
              return (
                <li key={x.id ?? i} data-tom={x.tone}>
                  <time className="ob-num" dateTime={min === null ? undefined : x.time.padStart(5, "0")}>{escreve(x.time, format, true)}</time><i aria-hidden="true" />
                  <span><b>{x.title}</b>{x.detail && <small>{x.detail}</small>}</span>{x.value != null && <strong className="ob-num">{x.value}</strong>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
