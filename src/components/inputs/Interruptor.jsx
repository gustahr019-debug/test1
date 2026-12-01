import "./Interruptor.css";

/**
 * Switch reutilizável.
 *
 * @param {Object} props
 * @param {string} props.name
 * Nome do campo switch.
 *
 * @param {boolean} props.checked
 * Estado atual do switch.
 *
 * @param {(event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange
 * Função executada ao alterar o estado do switch.
 *
 * @param {string} [props.label]
 * Texto exibido ao lado do switch.
 *
 * @param {boolean} [props.disabled=false]
 * Define se o switch estará desabilitado.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao container principal.
 *
 * @returns {JSX.Element}
 */
export default function Interruptor({
  name,
  checked,
  onChange,
  label,
  disabled = false,
  style = {},
}) {
  return (
    // Container principal do switch
    <label className="switch" style={style}>
      {/* Input checkbox responsável pelo estado */}
      <input
        className="switch-input"
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />

      {/* Elemento visual do switch */}
      <span className="switch-slider"></span>

      {/* Texto exibido ao lado do switch */}
      {label && <span className="switch-label">{label}</span>}
    </label>
  );
}
