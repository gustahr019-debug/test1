import "./BotaoRadio.css";

/**
 * Grupo de botões radio reutilizável.
 *
 * @param {Object} props
 * @param {string} props.name
 * Nome compartilhado entre os radios.
 * Radios com o mesmo nome pertencem ao mesmo grupo.
 *
 * @param {Array<{ label: string, value: string }>} props.options
 * Lista de opções que serão renderizadas.
 *
 * @param {string} props.value
 * Valor atualmente selecionado.
 *
 * @param {(event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange
 * Função executada ao selecionar uma opção.
 *
 * @param {string} [props.label]
 * Texto exibido acima do grupo.
 *
 * @param {boolean} [props.disabled=false]
 * Define se os radios estarão desabilitados.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao container principal.
 *
 * @returns {JSX.Element}
 */
export default function BotaoRadio({
  name,
  options,
  value,
  onChange,
  label,
  disabled = false,
  style = {},
}) {
  return (
    // Container principal do grupo
    <div className="radio-group" style={style}>
      {/* Label principal do grupo */}
      {label && <span className="radio-group-label">{label}</span>}

      {/* Container das opções */}
      <div className="radio-group-options">
        {options.map((option) => (
          // Cada opção é encapsulada em uma label
          // Isso permite clicar no texto para selecionar o radio
          <label key={option.value} className="radio-group-option">
            {/* Input radio */}
            <input
              className="radio-group-input"
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              disabled={disabled}
            />

            {/* Texto exibido ao lado do radio */}
            <span className="radio-group-text">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
