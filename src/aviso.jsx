// Notice: um aviso dentro da página. Peça da Blipen UI, escrita aqui. É um sulco, porque só se lê: o que se toca são os botões dele.
import { Desenho } from "./miudos.jsx";

const ICONE = { success: "check", warning: "alert", danger: "alert" };
const PAPEL = { polite: "status", assertive: "alert" };

/** O que houve, em uma frase, e o que dá para fazer. */
export function Notice({ tone = "neutral", icon = ICONE[tone], action, note, live = tone === "danger" ? "assertive" : tone === "success" ? "polite" : "off", className, children, ...rest }) {
  return (
    <div {...rest} data-tone={tone} className={["ob-notice", className].filter(Boolean).join(" ")}>
      <Desenho nome={icon} />
      <div className="ob-notice__corpo">
        {/* só a frase é lida como aviso: os botões ficam fora dele */}
        <p role={PAPEL[live]}>{children}</p>
        {action && <div className="ob-notice__acao">{action}</div>}
        {note && <small>{note}</small>}
      </div>
    </div>
  );
}
