import { useEffect, useMemo } from 'react'
import { getCountries } from '../api/diseaseApi.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { filterCountries, validateFilters } from '../utils/filterCountries.js'
import { aggregateCountries, buildKpiCards } from '../utils/kpi.js'
import { toChartPoints } from '../utils/chart.js'
import CountryTable from '../components/CountryTable/CountryTable.jsx'
import KpiCard from '../components/KpiCard/KpiCard.jsx'
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx'
import UnitsToggle from '../components/UnitsToggle/UnitsToggle.jsx'
import ChartSection from './ChartSection.jsx'
import FavoritesPanel from './FavoritesPanel.jsx'
import FilterPanelContainer from './FilterPanelContainer.jsx'
import { DEFAULT_PARAMS, useDashboardStore } from '../store/dashboardStore.js'
import {
  selectFavorites,
  selectFilters,
  selectSortDirection,
  selectSortKey,
} from '../store/selectors.js'
import './DashboardContainer.css'

// Контейнер дашборду: надсилає запит до API, пише результат у менеджер стану
// (кеш даних) і будує похідні вибірки. Фільтри, сортування, обране та тип графіка
// читаються через селектори, тобто єдине джерело істини — менеджер стану.
function DashboardContainer() {
  const filters = useDashboardStore(selectFilters)
  const favorites = useDashboardStore(selectFavorites)
  const sortKey = useDashboardStore(selectSortKey)
  const sortDirection = useDashboardStore(selectSortDirection)
  const setMode = useDashboardStore((state) => state.setMode)
  const requestSort = useDashboardStore((state) => state.requestSort)
  const toggleFavorite = useDashboardStore((state) => state.toggleFavorite)
  const setCountries = useDashboardStore((state) => state.setCountries)

  // Запит до API через useFetch; результат осідає у менеджері стану (кеш даних),
  // тому фільтри, графік і блок «Обране» читають країни з одного джерела.
  const { data: countries, loading, error } = useFetch(getCountries, DEFAULT_PARAMS)

  useEffect(() => {
    setCountries(countries ?? null, error ?? null)
  }, [countries, error, setCountries])

  // Фільтри затримуються (debounce), щоб не перебудовувати вибірку на кожну клавішу.
  const debouncedFilters = useDebounce(filters, 400)
  const errors = validateFilters(filters)

  const filtered = useMemo(
    () => filterCountries(countries ?? [], debouncedFilters),
    [countries, debouncedFilters],
  )

  const sorted = useMemo(() => {
    const dir = sortDirection === 'asc' ? 1 : -1
    return [...filtered].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === 'string' && typeof bv === 'string') {
        return av.localeCompare(bv, 'en', { sensitivity: 'base' }) * dir
      }
      return ((av ?? 0) - (bv ?? 0)) * dir
    })
  }, [filtered, sortKey, sortDirection])

  const cards = useMemo(
    () => buildKpiCards(aggregateCountries(filtered), filters.mode),
    [filtered, filters.mode],
  )
  const chartPoints = useMemo(() => toChartPoints(sorted), [sorted])

  const hasData = countries !== null
  const showContent = !error && hasData && filtered.length > 0

  return (
    <div className="dashboard">
      <FilterPanelContainer errors={errors} />

      {error ? (
        <StatusMessage kind="error" title="Не вдалося завантажити дані">
          {error}
        </StatusMessage>
      ) : null}

      {loading && !hasData ? (
        <StatusMessage kind="loading" title="Завантаження даних…" />
      ) : null}

      {!error && hasData && countries.length === 0 ? (
        <StatusMessage kind="empty" title="Немає даних">
          API повернув порожній список країн.
        </StatusMessage>
      ) : null}

      {!error && hasData && countries.length > 0 && filtered.length === 0 ? (
        <StatusMessage kind="empty" title="Нічого не знайдено за поточним фільтром">
          Скиньте фільтри або змініть пошук.
        </StatusMessage>
      ) : null}

      <FavoritesPanel />

      {showContent ? (
        <>
          <section className="dashboard-section" aria-label="Ключові показники">
            <div className="dashboard-section-head">
              <h2>Ключові показники</h2>
              <span className="dashboard-section-note">Підсумки по вибраним країнам</span>
              <UnitsToggle mode={filters.mode} onChange={setMode} />
            </div>
            <div className="kpi-grid">
              {cards.map((card) => (
                <KpiCard
                  key={card.id}
                  title={card.title}
                  value={card.value}
                  unit={card.unit}
                  trend={card.trend}
                  tone={card.tone}
                />
              ))}
            </div>
          </section>

          <ChartSection points={chartPoints} />

          <section className="dashboard-section" aria-label="Таблиця країн">
            <div className="dashboard-section-head">
              <h2>Країни</h2>
              <span className="dashboard-section-note">
                {loading
                  ? 'Оновлення даних…'
                  : `${filtered.length} з ${countries.length} країн · натисніть заголовок стовпця, щоб сортувати`}
              </span>
            </div>
            <CountryTable
              countries={sorted}
              sortKey={sortKey}
              sortDirection={sortDirection}
              onSort={requestSort}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          </section>
        </>
      ) : null}
    </div>
  )
}

export default DashboardContainer