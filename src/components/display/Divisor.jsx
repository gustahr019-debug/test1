import "./Divisor.css";

/**
 * Componente divisor reutilizável.
 *
 * @param {Object} props
 * @param {"horizontal" | "vertical"} [props.orientation="horizontal"]
 * Orientação do divisor.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao divisor.
 *
 * @returns {JSX.Element}
 */
export default function Divisor({ orientation = "horizontal", style = {} }) {
  const className = `divider divider--${orientation}`;

  return (
    // Linha divisória
    <div className={className} style={style} />
  );
}
