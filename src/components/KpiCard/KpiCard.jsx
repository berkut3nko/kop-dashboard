import { formatNumber, formatPercent } from '../../utils/format.js'
import './KpiCard.css'

const toneClass = {
  positive: 'kpi-card-badge kpi-card-badge--good',
  negative: 'kpi-card-badge kpi-card-badge--bad',
  neutral: 'kpi-card-badge kpi-card-badge--neutral',
}

function KpiCard({ title, value, unit = '', changePct = null, tone = 'neutral' }) {
  const showChange = typeof changePct === 'number'
  const badgeClass = toneClass[tone] ?? toneClass.neutral
  return (
    <article className="kpi-card">
      <h3 className="kpi-card-title">{title}</h3>
      <p className="kpi-card-value">
        <span className="kpi-card-number">{formatNumber(value)}</span>
        {unit ? <span className="kpi-card-unit">{unit}</span> : null}
      </p>
      {showChange ? (
        <span className={badgeClass}>{formatPercent(changePct)}</span>
      ) : null}
    </article>
  )
}

export default KpiCard
