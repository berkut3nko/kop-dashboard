import './ChartTypeToggle.css'

// Перемикач типу графіка. Презентаційний: типи приходять у props, активний тип
// повідомляється нагору через onChange; жодного стану всередині.
function ChartTypeToggle({ types, active, onChange }) {
  return (
    <div className="chart-toggle" role="group" aria-label="Тип графіка">
      {types.map((type) => {
        const isActive = type.id === active
        const className = isActive ? 'chart-toggle-item chart-toggle-item--active' : 'chart-toggle-item'
        return (
          <button
            key={type.id}
            type="button"
            className={className}
            aria-pressed={isActive}
            onClick={() => onChange(type.id)}
          >
            {type.label}
          </button>
        )
      })}
    </div>
  )
}

export default ChartTypeToggle