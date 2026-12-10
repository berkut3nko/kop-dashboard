import './Input.css'

// Атом Input: текстове або числове поле. Усі властивості поля приходять через props
// (type, placeholder, value, onChange, min, step), тож компонент не знає нічого
// про дашборд і придатний для будь-якої форми.
function Input({ id, type = 'text', placeholder, value, onChange, min, step, invalid = false }) {
  return (
    <input
      id={id}
      className={`ui-input${invalid ? ' ui-input--invalid' : ''}`}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      min={min}
      step={step}
      aria-invalid={invalid || undefined}
    />
  )
}

export default Input