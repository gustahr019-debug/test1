import "./Tabela.css";

/**
 * Célula da tabela.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 *
 * @returns {JSX.Element}
 */
export default function CelulaTabela({ children }) {
  return <td className="tabela-celula">{children}</td>;
}
