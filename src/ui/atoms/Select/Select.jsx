import './Select.css'

// Атом Select: випадаючий список. Варіанти передаються пропом options
// ({value, label}), вибір повідомляється нагору через onChange.
function Select({ id, value, onChange, options, invalid = false }) {
  return (
    <select
      id={id}
      className={`ui-select${invalid ? ' ui-select--invalid' : ''}`}
      value={value}
      onChange={onChange}
      aria-invalid={invalid || undefined}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

export default Select