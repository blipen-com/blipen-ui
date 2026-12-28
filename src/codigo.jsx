// QrCode: um código para outra câmera ler. Peça da Blipen UI, escrita aqui. O desenho sai de qr.js, no próprio aparelho.
import { useMemo } from "react";
import { desenhaQr } from "./qr.js";

/** A margem clara em volta do código, em módulos. O padrão pede quatro: com menos, há câmera que não lê. */
const MARGEM = 4;

/** A placa clara, igual nos dois temas, dentro de um sulco. */
export function QrCode({ value, label, size = 164, className, ...rest }) {
  const { lado, d } = useMemo(() => desenhaQr(value), [value]), total = lado + 2 * MARGEM;
  return (
    <div {...rest} className={["ob-qr", className].filter(Boolean).join(" ")}>
      <svg role="img" aria-label={label} viewBox={`${-MARGEM} ${-MARGEM} ${total} ${total}`} width={Math.ceil((size * total) / lado)} shapeRendering="crispEdges"><path d={d} /></svg>
    </div>
  );
}
