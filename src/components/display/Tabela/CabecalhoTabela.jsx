/**
 * Cabeçalho da tabela.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 *
 * @returns {JSX.Element}
 */
export default function CabecalhoTabela({ children }) {
  return <thead>{children}</thead>;
}
