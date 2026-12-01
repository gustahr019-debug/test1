import "./Tabela.css";

/**
 * Cabeçalho de coluna da tabela.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 *
 * @returns {JSX.Element}
 */
export default function CabecalhoColunaTabela({ children }) {
  return <th className="tabela-cabecalho">{children}</th>;
}
