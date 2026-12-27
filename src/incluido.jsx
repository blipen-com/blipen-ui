// FeatureGrid: o que está incluído, em um relance. Peça da Blipen UI, escrita aqui. Nada aqui se toca, então tudo é sulco: os
// principais em azulejos grandes, o resto em pílulas.
import { Desenho } from "./miudos.jsx";

/** Quantas das seis colunas cada um ocupa, para nenhuma linha acabar com um buraco. */
export function vao(i, total, porLinha) {
  const sobra = total % porLinha, solto = porLinha === 3 && sobra === 1 && total > 1 ? 4 : sobra; // 4 ou 7 grandes: os últimos quatro vão dois a dois
  return i < total - solto ? 6 / porLinha : solto === 1 ? 6 : 3;
}

/** Os itens de um plano, de um produto ou de um serviço. Só mostra. */
export function FeatureGrid({ items, label, className, ...rest }) {
  const grandes = items.filter((x) => x.main), miudos = items.filter((x) => !x.main);
  const linha = (x, i, l, grande) => <li key={x.id ?? x.label} data-grande={grande || undefined} style={{ "--vao": vao(i, l.length, grande ? 3 : 2) }}><Desenho nome={x.icon} size={grande ? 24 : 16} /><span>{x.label}</span></li>;
  return (
    <div {...rest} className={["ob-incluido", className].filter(Boolean).join(" ")}>
      <ul role="list" aria-label={label}>{grandes.map((x, i, l) => linha(x, i, l, true))}{miudos.map((x, i, l) => linha(x, i, l, false))}</ul>
    </div>
  );
}
