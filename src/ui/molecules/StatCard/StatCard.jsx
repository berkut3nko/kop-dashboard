import Card from '../../atoms/Card/Card.jsx'
import './StatCard.css'

// Молекула StatCard: карточка показника. Композиція атомів: Card як контейнер,
// а необов'язковий значок тренду приходить через prop badge (зазвичай це Badge).
// Значення вже відформатоване власником, тож молекула не знає нічого про дашборд.
function StatCard({ title, value, unit, badge = null, raised = false }) {
  return (
    <Card as="article" padding="md" raised={raised}>
      <div className="ui-stat-card">
        <h3 className="ui-stat-card-title">{title}</h3>
        <p className="ui-stat-card-value">
          <span className="ui-stat-card-number">{value}</span>
          {unit ? <span className="ui-stat-card-unit">{unit}</span> : null}
        </p>
        {badge ? <span className="ui-stat-card-badge-slot">{badge}</span> : null}
      </div>
    </Card>
  )
}

export default StatCard