import "./CaixaSelecao.css";

/**
 * Checkbox reutilizável.
 *
 * @param {Object} props
 * @param {string} props.name - Nome do campo.
 * @param {boolean} props.checked - Estado atual do checkbox.
 * @param {(event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange - Função chamada ao alterar o valor.
 * @param {string} [props.label] - Texto exibido ao lado do checkbox.
 * @param {boolean} [props.disabled=false] - Define se o checkbox está desabilitado.
 * @param {React.CSSProperties} [props.style] - Estilos adicionais.
 *
 * @returns {JSX.Element}
 */
export default function CaixaSelecao({
  name,
  checked,
  onChange,
  label,
  disabled = false,
  style = {},
}) {
  return (
    <label className="checkbox" style={style}>
      <input
        className="checkbox-input"
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />

      {label && <span className="checkbox-label">{label}</span>}
    </label>
  );
}
