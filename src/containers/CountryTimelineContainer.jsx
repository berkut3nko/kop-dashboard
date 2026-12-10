import { useMemo } from 'react'
import { getCountryTimeline } from '../api/diseaseApi.js'
import { useFetch } from '../hooks/useFetch.js'
import { toTimelinePoints } from '../utils/chart.js'
import { CHART_TYPES, useDashboardStore } from '../store/dashboardStore.js'
import { selectChartType } from '../store/selectors.js'
import { SectionHeader, StatusMessage, ToggleGroup } from '../ui/index.js'
import CountriesChart from '../components/CountriesChart/CountriesChart.jsx'

const TIMELINE_DAYS = 30

// Кумулятивні ряди API перетворюються на щоденний приріст: значення мінус
// попереднє. У першої точки немає попередньої, тому приріст дорівнює собі.
function toDailyPoints(points) {
  return points.map((point, index) => {
    const previous = points[index - 1]
    return {
      date: point.date,
      cases: previous ? Math.max(0, point.cases - previous.cases) : point.cases,
      deaths: previous ? Math.max(0, point.deaths - previous.deaths) : point.deaths,
    }
  })
}

// Контейнер графіка динаміки на сторінці країни (connect-компонент): завантажує
// історію країни, будує точки та передає їх у той самий CountriesChart, що й на
// дашборді. Тип графіка читається через селектор із менеджера стану, тому вибір
// типу зберігається між дашбордом і сторінкою країни. Уся оформления приходить
// з дизайн-системи ui/, тож контейнер не дублює CSS кнопок чи заголовків.
function CountryTimelineContainer({ iso3 }) {
  const chartType = useDashboardStore(selectChartType)
  const setChartType = useDashboardStore((state) => state.setChartType)

  const params = useMemo(() => ({ iso3, days: TIMELINE_DAYS }), [iso3])
  const { data: timeline, loading, error } = useFetch(getCountryTimeline, params)

  const points = useMemo(() => toTimelinePoints(timeline?.timeline), [timeline])
  const daily = useMemo(() => toDailyPoints(points), [points])

  const chartOptions = CHART_TYPES.map((type) => ({ value: type.id, label: type.label }))

  return (
    <section className="chart-section dashboard-section" aria-label="Динаміка за днями">
      <SectionHeader
        title={`Динаміка за останні ${TIMELINE_DAYS} днів`}
        note={points.length > 0 ? 'Щоденний приріст випадків та смертей' : 'Історія країни'}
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

      {!error && loading && points.length === 0 ? (
        <StatusMessage kind="loading" title="Завантаження історії країни…" />
      ) : null}

      {!error && points.length > 0 ? (
        <CountriesChart type={chartType} points={daily} xKey="date" />
      ) : null}
    </section>
  )
}

export default CountryTimelineContainer