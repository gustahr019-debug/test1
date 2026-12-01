import "./Tabela.css";

/**
 * Container principal da tabela.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * Conteúdo interno da tabela.
 *
 * @returns {JSX.Element}
 */
export default function Tabela({ children }) {
  return (
    <div className="tabela-container">
      <table className="tabela">{children}</table>
    </div>
  );
}
