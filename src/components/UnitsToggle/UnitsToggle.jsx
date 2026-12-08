import './UnitsToggle.css'

const OPTIONS = [
  { id: 'absolute', label: 'Загальні' },
  { id: 'perMillion', label: 'На 1 млн' },
]

function UnitsToggle({ mode, onChange }) {
  return (
    <div className="units-toggle" role="group" aria-label="Режим відображення показників">
      {OPTIONS.map((option) => {
        const active = option.id === mode
        const className = active
          ? 'units-toggle-item units-toggle-item--active'
          : 'units-toggle-item'
        return (
          <button
            key={option.id}
            type="button"
            className={className}
            aria-pressed={active}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default UnitsToggle
