import { CHART_TYPES, useDashboardStore } from '../store/dashboardStore.js'
import { selectChartType } from '../store/selectors.js'
import { SectionHeader, StatusMessage, ToggleGroup } from '../ui/index.js'
import CountriesChart from '../components/CountriesChart/CountriesChart.jsx'
import './ChartSection.css'

// Контейнер графічного віджета (connect-компонент): читає тип графіка та фільтри
// з менеджера стану, будує дані з кешу країн і передає їх у CountriesChart.
// Сам графік не знає нічого про store: усе приходить через props. Усі елементи
// оформлення (заголовок, перемикач, повідомлення) беруться з дизайн-системи ui/.
function ChartSection({ points, loading, error }) {
  const chartType = useDashboardStore(selectChartType)
  const setChartType = useDashboardStore((state) => state.setChartType)

  const chartOptions = CHART_TYPES.map((type) => ({ value: type.id, label: type.label }))
  const isEmpty = points.length === 0

  return (
    <section className="chart-section dashboard-section" aria-label="Графік країн">
      <SectionHeader
        title="Випадки та смерті за країнами"
        note={points.length > 0 ? `${points.length} країн у поточній вибірці` : 'Дані за активними фільтрами'}
        actions={
          <ToggleGroup
            options={chartOptions}
            value={chartType}
            onChange={setChartType}
            label="Тип графіка"
          />
        }
      />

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