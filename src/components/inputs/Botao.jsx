import "./Botao.css";

/**
 * Botão reutilizável.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Conteúdo do botão.
 * @param {() => void} [props.onClick] - Função executada ao clicar.
 * @param {"button" | "submit" | "reset"} [props.type="button"] - Tipo do botão.
 * @param {boolean} [props.disabled=false] - Define se o botão está desabilitado.
 * @param {"primary" | "secondary"} [props.variant="primary"] - Variante visual do botão.
 * @param {React.CSSProperties} [props.style] - Estilos adicionais.
 *
 * @returns {JSX.Element}
 */
export default function Botao({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  style = {},
}) {
  const className = `button button-${variant}`;

  return (
    <button
      className={className}
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  );
}
