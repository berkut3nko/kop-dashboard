import Button from '../../atoms/Button/Button.jsx'
import './ToggleGroup.css'

/* Молекула ToggleGroup: група кнопок-перемикачів (тип графіка, режим показників).
   Опції приходить пропом options ({value, label}), активна опція через value,
   вибір повідомляється нагору через onChange. Кнопки рендерить атом Button,
   тому ToggleGroup не дублює вигляд кнопки. */
function ToggleGroup({ options, value, onChange, label, size = 'sm' }) {
  return (
    <div className="ui-toggle-group" role="group" aria-label={label}>
      {options.map((option) => (
        <Button
          key={option.value}
          variant={option.value === value ? 'secondary' : 'ghost'}
          size={size}
          pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}

export default ToggleGroup