import "./Tabela.css";

/**
 * Linha da tabela.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 *
 * @returns {JSX.Element}
 */
export default function LinhaTabela({ children }) {
  return <tr className="tabela-linha">{children}</tr>;
}
