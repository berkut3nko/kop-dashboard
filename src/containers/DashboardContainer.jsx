import { useEffect, useMemo } from 'react'
import { getCountries } from '../api/diseaseApi.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { filterCountries, validateFilters } from '../utils/filterCountries.js'
import { aggregateCountries, buildKpiCards } from '../utils/kpi.js'
import { toChartPoints } from '../utils/chart.js'
import { formatNumber } from '../utils/format.js'
import { countryKey } from '../utils/countryKey.js'
import { DataTable, StatusMessage, StatCard, ToggleGroup, SectionHeader, Badge } from '../ui/index.js'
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

// Конвертує KPI-картку у формат StatCard з Badge для тренду.
function buildStatCard(card) {
  const badge = card.trend ? (
    <Badge tone={card.tone === 'positive' ? 'success' : card.tone === 'negative' ? 'danger' : 'neutral'}>
      {card.trend}
    </Badge>
  ) : null

  return {
    key: card.id,
    title: card.title,
    value: formatNumber(card.value),
    unit: card.unit,
    badge,
  }
}

// Конвертує країну у рядок для DataTable.
function buildTableRow(country, favorites, continentLabels) {
  const key = countryKey(country)
  const isFavorite = favorites.includes(key)

  return {
    key,
    title: country.country,
    continentLabel: continentLabels[country.continent] ?? country.continent ?? '—',
    cases: formatNumber(country.cases ?? 0),
    deaths: formatNumber(country.deaths ?? 0),
    recovered: formatNumber(country.recovered ?? 0),
    active: formatNumber(country.active ?? 0),
    casesPerOneMillion: formatNumber(Math.round(country.casesPerOneMillion ?? 0)),
    isFavorite,
  }
}

const CONTINENT_LABELS = {
  'North America': 'Північна Америка',
  'South America': 'Південна Америка',
  Europe: 'Європа',
  Asia: 'Азія',
  Africa: 'Африка',
  Oceania: 'Океанія',
}

const UNITS_MODE_OPTIONS = [
  { value: 'absolute', label: 'Загальні' },
  { value: 'perMillion', label: 'На 1 млн' },
]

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

  const statCards = useMemo(() => cards.map(buildStatCard), [cards])
  const tableRows = useMemo(() => sorted.map((country) => buildTableRow(country, favorites, CONTINENT_LABELS)), [sorted, favorites])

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
          <SectionHeader
            title="Ключові показники"
            note="Підсумки по вибраним країнам"
            actions={<ToggleGroup options={UNITS_MODE_OPTIONS} value={filters.mode} onChange={setMode} label="Режим відображення показників" />}
          />
          <div className="kpi-grid">
            {statCards.map((card) => (
              <StatCard
                key={card.key}
                title={card.title}
                value={card.value}
                unit={card.unit}
                badge={card.badge}
              />
            ))}
          </div>

          <ChartSection points={chartPoints} />

          <SectionHeader
            title="Країни"
            note={
              loading
                ? 'Оновлення даних…'
                : `${filtered.length} з ${countries.length} країн · натисніть заголовок стовпця, щоб сортувати`
            }
          />
          <DataTable
            rows={tableRows}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={requestSort}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        </>
      ) : null}
    </div>
  )
}

export default DashboardContainer