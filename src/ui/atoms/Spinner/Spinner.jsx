import './Spinner.css'

// Атом Spinner: індикатор завантаження. Ротація та колірна смуга задані
// через токени, тому індикатор однаковий у всьому застосунку.
function Spinner({ label = 'Завантаження' }) {
  return (
    <span className="ui-spinner" role="status" aria-label={label}>
      <span className="ui-spinner-ring" aria-hidden="true" />
      <span className="ui-spinner-label">{label}</span>
    </span>
  )
}

export default Spinner