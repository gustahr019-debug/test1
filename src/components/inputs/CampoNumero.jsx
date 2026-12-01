import "./CampoNumero.css";

/**
 * Campo numérico reutilizável.
 *
 * @param {Object} props
 * @param {string} props.label - Texto exibido acima do campo.
 * @param {string} props.name - Nome do campo.
 * @param {number | string} props.value - Valor atual do campo.
 * @param {(event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange - Função chamada ao alterar o valor.
 * @param {string} [props.placeholder] - Placeholder do campo.
 * @param {number} [props.min] - Valor mínimo permitido.
 * @param {number} [props.max] - Valor máximo permitido.
 * @param {number} [props.step=1] - Incremento do campo.
 * @param {boolean} [props.disabled=false] - Define se o campo está desabilitado.
 * @param {React.CSSProperties} [props.style] - Estilos adicionais.
 *
 * @returns {JSX.Element}
 */
export default function CampoNumero({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  min,
  max,
  step = 1,
  disabled = false,
  style = {},
}) {
  return (
    <div className="number-field" style={style}>
      {label && (
        <label className="number-field-label" htmlFor={name}>
          {label}
        </label>
      )}

      <input
        className="number-field-input"
        id={name}
        name={name}
        type="number"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      />
    </div>
  );
}
