// O que o campo de pedido, a conversa, a faixa de horários e o botão com resposta dividem: ícone, espera, a frase com
// partes em destaque, o botão do fim do campo e a gaveta do erro.
import { cloneElement, isValidElement, Fragment, useEffect, useRef, useState } from "react";
import { useLinha } from "./corre.js";
import { ICONS } from "./icons.jsx";
import { t } from "./i18n.jsx";

// o svg que veio sem tamanho ocuparia todo o espaço: recebe o do lugar
const medido = (no, size) => (isValidElement(no) && no.type === "svg" && no.props.width == null && no.props.height == null ? cloneElement(no, { width: size, height: size }) : no ?? null);
/** Um ícone da biblioteca, pelo nome, ou o que o produto desenhou. */
export const Desenho = ({ nome, size = 18 }) => (typeof nome !== "string" ? medido(nome, size) : ICONS[nome] ? <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[nome]()}</svg> : null);

export function Espera() {
  const anel = useRef(null);
  useLinha(anel, "espera", () => ({ raio: 6.5, grosso: 2, centro: 9 }));
  return <span className="ob-giro" aria-hidden="true"><span ref={anel} className="ob-anel" style={{ "--anel": "18px" }} /></span>;
}

export const junta = (...refs) => (el) => refs.forEach((r) => { if (typeof r === "function") r(el); else if (r) r.current = el; });

/** A frase inteira de uma chave, com elementos no lugar de {nome}: cada idioma põe as partes na sua ordem. */
export const frase = (chave, partes) => t(chave).split(/\{(\w+)\}/).map((p, i) => <Fragment key={i}>{i % 2 ? partes[p] : p}</Fragment>);

/** O botão redondo do fim do campo. Com texto, envia; vazio, dita, se o produto souber ouvir; ditando, para. */
export function Envia({ botao, rotulo, vazio, parado, espera, onDictate, dictating, disabled }) {
  const dita = Boolean(onDictate) && !espera && (dictating || vazio);
  return (
    <button ref={botao} type={dita ? "button" : "submit"} className="ob-pede__envia" onClick={dita && !disabled ? onDictate : undefined}
      aria-label={dita ? t(dictating ? "aui.dictate.stop" : "aui.dictate") : rotulo} aria-disabled={(dita ? disabled : parado) || undefined}>
      {espera ? <Espera /> : <Desenho nome={dita ? (dictating ? "square" : "mic") : "arrow-right"} />}
    </button>
  );
}

/** O erro abre uma gaveta: o que está dentro vira a tampa. Ao fechar, a mensagem fica até a gaveta sumir. */
export function Gaveta({ erro, children }) {
  const [ultimo, setUltimo] = useState(erro);
  useEffect(() => { if (erro) setUltimo(erro); }, [erro]);
  const texto = erro || ultimo;
  return (
    <div className="ob-falha" data-erro={erro ? "" : undefined}>
      {children}
      <div className="ob-falha__gaveta" aria-hidden={erro ? undefined : true}><p>{texto && <><Desenho nome="alert" size={16} /><span>{texto}</span></>}</p></div>
    </div>
  );
}
