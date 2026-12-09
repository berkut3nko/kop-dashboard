import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { getCountries } from '../api/diseaseApi.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { useFetch } from '../hooks/useFetch.js'
import { filterCountries, validateFilters } from '../utils/filterCountries.js'
import { aggregateCountries, buildKpiCards } from '../utils/kpi.js'
import FilterPanel from '../components/FilterPanel/FilterPanel.jsx'
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx'
import KpiCard from '../components/KpiCard/KpiCard.jsx'
import UnitsToggle from '../components/UnitsToggle/UnitsToggle.jsx'
import CountryTable from '../components/CountryTable/CountryTable.jsx'
import './DashboardContainer.css'
// Filters context imported for use by child components if needed

const DEFAULT_VALUES = { search: '', continent: 'all', minCases: '', limit: '' }
const DEBOUNCE_DELAY = 400

// Контейнер дашборду: форму управління, debounce вводу, завантаження через useFetch,
// похідні вибірки (фільтрація → KPI-агрегація → сортування таблиці).
function DashboardContainer() {
  const { register, control, reset, formState: { errors } } = useForm({
    defaultValues: DEFAULT_VALUES,
    mode: 'onChange',
    validate: ({ formValues }) => {
      const raw = validateFilters(formValues)
      return Object.fromEntries(
        Object.entries(raw).map(([field, message]) => [field, { message }]),
      )
    },
  })

  // Єдине джерело істини — стан форми; debounce вирішує, коли передавати параметри в запит.
  const values = useWatch({ control })
  const debounced = useDebounce(values, DEBOUNCE_DELAY)
  const { data: countries, loading, error } = useFetch(getCountries, debounced)

  const [mode, setMode] = useState('absolute')
  const [sortKey, setSortKey] = useState('cases')
  const [sortDirection, setSortDirection] = useState('desc')

  const filtered = useMemo(
    () => filterCountries(countries ?? [], debounced),
    [countries, debounced],
  )

  const cards = useMemo(
    () => buildKpiCards(aggregateCountries(filtered), mode),
    [filtered, mode],
  )

  const sorted = useMemo(() => {
    if (!filtered.length) return []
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

  function handleSort(key) {
    if (key === sortKey) {
      setSortDirection((dir) => (dir === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDirection(key === 'country' ? 'asc' : 'desc')
    }
  }

  function handleReset() {
    reset()
  }

  const hasData = countries !== null
  const showContent = !error && hasData && filtered.length > 0

  return (
    <div className="dashboard">
      <FilterPanel register={register} errors={errors} onReset={handleReset} />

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

      {showContent ? (
        <>
          <section className="dashboard-section" aria-label="Ключові показники">
            <div className="dashboard-section-head">
              <h2>Ключові показники</h2>
              <span className="dashboard-section-note">Підсумки по вибраним країнам</span>
              <UnitsToggle mode={mode} onChange={setMode} />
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
              onSort={handleSort}
            />
          </section>
        </>
      ) : null}
    </div>
  )
}

export default DashboardContainer