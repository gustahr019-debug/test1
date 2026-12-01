import React from "react";
import "./CampoSelecao.css";

/**
 * Campo de seleção reutilizável.
 *
 * @param {Object} props
 * @param {string} props.name
 * Nome do campo select.
 *
 * @param {Array<{ label: string, value: string }>} props.options
 * Lista de opções exibidas no select.
 *
 * @param {string} props.value
 * Valor atualmente selecionado.
 *
 * @param {(event: React.ChangeEvent<HTMLSelectElement>) => void} props.onChange
 * Função executada ao alterar a opção selecionada.
 *
 * @param {string} [props.label]
 * Texto exibido acima do select.
 *
 * @param {string} [props.placeholder]
 * Texto exibido como opção inicial.
 *
 * @param {boolean} [props.disabled=false]
 * Define se o select estará desabilitado.
 *
 * @param {React.CSSProperties} [props.style]
 * Estilos adicionais aplicados ao container principal.
 *
 * @returns {JSX.Element}
 */
export default function CampoSelecao({
  name,
  options,
  value,
  onChange,
  label,
  placeholder = "Selecione uma opção",
  disabled = false,
  style = {},
}) {
  return (
    // Container principal do campo
    <div className="select-field" style={style}>
      {/* Label exibida acima do select */}
      {label && (
        <label className="select-field-label" htmlFor={name}>
          {label}
        </label>
      )}

      {/* Campo de seleção */}
      <select
        className="select-field-select"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        {/* Opção placeholder */}
        <option value="" disabled>
          {placeholder}
        </option>

        {/* Lista de opções */}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
