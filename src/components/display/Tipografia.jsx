import "./Tipografia.css";

/**
 * Componente de tipografia reutilizável.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * Conteúdo textual exibido.
 *
 * @param {"h1" | "h2" | "h3" | "p" | "span"} [props.variant="p"]
 * Variante visual e semântica do texto.
 *
 * @param {"left" | "center" | "right"} [props.align="left"]
 * Alinhamento do texto.
 *
 * @param {"default" | "muted" | "primary" | "danger"} [props.color="default"]
 * Cor do texto.
 *
 * @param {"px"} [props.tamanho]
 * tamanho da fonte em px
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao texto.
 *
 * @returns {JSX.Element}
 */
export default function Tipografia({
  children,
  variant = "p",
  align = "left",
  color = "default",
  tamanho,
  style = {},
}) {
  // Define dinamicamente a tag HTML
  const Component = variant;

  const className = `
    tipografia
    tipografia--${variant}
    tipografia--${align}
    tipografia--${color}
  `;

  return (
    <Component
      className={className}
      style={{
        fontSize: tamanho ?? "",
        ...style,
      }}
    >
      {children}
    </Component>
  );
}
