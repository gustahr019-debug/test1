import "./Ajuda.css";

/**
 * Componente de ajuda reutilizável.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * Elemento que ativará a ajuda.
 *
 * @param {string} props.content
 * Conteúdo exibido na ajuda.
 *
 * @param {"top" | "right" | "bottom" | "left"} [props.position="top"]
 * Posição da ajuda.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao container principal.
 *
 * @returns {JSX.Element}
 */
export default function Ajuda({
  children,
  content,
  position = "top",
  style = {},
}) {
  const className = `ajuda-content ajuda-content--${position}`;

  return (
    // Container principal
    <div className="ajuda" style={style}>
      {/* Elemento alvo */}
      {children}

      {/* Conteúdo exibido ao passar o mouse */}
      <span className={className}>{content}</span>
    </div>
  );
}
