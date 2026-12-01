import "./CampoTexto.css";

/**
 * Campo de texto reutilizável.
 *
 * @param {Object} props
 * @param {string} props.label - Texto exibido acima do campo.
 * @param {string} props.name - Nome do campo.
 * @param {string} props.value - Valor atual do campo.
 * @param {(event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange - Função chamada ao alterar o valor.
 * @param {string} [props.placeholder] - Placeholder do campo.
 * @param {string} [props.type="text"] - Tipo do input.
 * @param {boolean} [props.disabled=false] - Define se o campo está desabilitado.
 *
 * @returns {JSX.Element}
 */
export default function CampoTexto({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  type = "text",
  disabled = false,
}) {
  return (
    <div className="text-field">
      {label && (
        <label className="text-field-label" htmlFor={name}>
          {label}
        </label>
      )}

      <input
        className="text-field-input"
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
      />
    </div>
  );
}
