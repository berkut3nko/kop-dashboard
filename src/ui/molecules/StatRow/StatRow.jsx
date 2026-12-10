import './StatRow.css'

// Молекула StatRow: короткий рядок «підпис і значення» (наприклад, код ISO3).
// Усе приходить через props, тому молекула не знає, що показує.
function StatRow({ label, value }) {
  return (
    <div className="ui-stat-row">
      <span className="ui-stat-row-label">{label}</span>
      <span className="ui-stat-row-value">{value}</span>
    </div>
  )
}

export default StatRow