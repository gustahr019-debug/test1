import "./Avatar.css";

/**
 * Componente de avatar reutilizável.
 *
 * @param {Object} props
 * @param {string} [props.src]
 * URL da imagem do avatar.
 *
 * @param {string} [props.alt="Avatar"]
 * Texto alternativo da imagem.
 *
 * @param {string} [props.initials]
 * Iniciais exibidas caso não exista imagem.
 *
 * @param {"sm" | "md" | "lg"} [props.size="md"]
 * Tamanho do avatar.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao container principal.
 *
 * @returns {JSX.Element}
 */
export default function Avatar({
  src,
  alt = "Avatar",
  initials,
  size = "md",
  style = {},
}) {
  const className = `avatar avatar--${size}`;

  return (
    // Container principal do avatar
    <div className={className} style={style}>
      {/* Renderiza a imagem caso exista */}
      {src ? (
        <img className="avatar-image" src={src} alt={alt} />
      ) : (
        // Caso não exista imagem,
        // renderiza as iniciais
        <span className="avatar-initials">{initials}</span>
      )}
    </div>
  );
}
