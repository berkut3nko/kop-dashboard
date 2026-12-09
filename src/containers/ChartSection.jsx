import { CHART_TYPES, useDashboardStore } from '../store/dashboardStore.js'
import { selectChartType } from '../store/selectors.js'
import ChartTypeToggle from '../components/ChartTypeToggle/ChartTypeToggle.jsx'
import CountriesChart from '../components/CountriesChart/CountriesChart.jsx'
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx'
import './ChartSection.css'

// Контейнер графічного віджета (connect-компонент): читає тип графіка та фільтри
// з менеджера стану, будує дані з кешу країн і передає їх у CountriesChart.
// Сам графік не знає нічого про store: усе приходить через props.
function ChartSection({ points, loading, error }) {
  const chartType = useDashboardStore(selectChartType)
  const setChartType = useDashboardStore((state) => state.setChartType)

  const isEmpty = points.length === 0

  return (
    <section className="chart-section dashboard-section" aria-label="Графік країн">
      <div className="dashboard-section-head">
        <h2>Випадки та смерті за країнами</h2>
        <span className="dashboard-section-note">
          {points.length > 0 ? `${points.length} країн у поточній вибірці` : 'Дані за активними фільтрами'}
        </span>
        <ChartTypeToggle types={CHART_TYPES} active={chartType} onChange={setChartType} />
      </div>

      {error ? (
        <StatusMessage kind="error" title="Графік недоступний">{error}</StatusMessage>
      ) : null}

      {!error && loading && isEmpty ? (
        <StatusMessage kind="loading" title="Завантаження даних для графіка…" />
      ) : null}

      {!error && !isEmpty ? (
        <CountriesChart type={chartType} points={points} xKey="name" />
      ) : null}
    </section>
  )
}

export default ChartSection