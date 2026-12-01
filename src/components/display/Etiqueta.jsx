import "./Etiqueta.css";

/**
 * Componente de etiqueta reutilizável.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * Conteúdo exibido dentro da etiqueta.
 *
 * @param {"default" | "primary" | "success" | "warning" | "danger"} [props.color="default"]
 * Cor da etiqueta.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao container principal.
 *
 * @returns {JSX.Element}
 */
export default function Etiqueta({ children, color = "default", style = {} }) {
  const className = `etiqueta etiqueta-${color}`;

  return (
    // Container principal da etiqueta
    <span className={className} style={style}>
      {children}
    </span>
  );
}
