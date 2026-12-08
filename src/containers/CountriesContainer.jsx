import { useEffect, useMemo, useState } from 'react'
import { getCountries } from '../api/diseaseApi.js'
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx'
import CountryTable from '../components/CountryTable/CountryTable.jsx'
import './CountriesContainer.css'

function CountriesContainer() {
  const [countries, setCountries] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [sortKey, setSortKey] = useState('cases')
  const [sortDirection, setSortDirection] = useState('desc')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      setError(null)
      try {
        const data = await getCountries()
        if (cancelled) return
        setCountries(data)
        setStatus(data.length > 0 ? 'ready' : 'empty')
      } catch (err) {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'Не вдалося завантажити дані')
        setStatus('error')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const sorted = useMemo(() => {
    if (!countries) return []
    const dir = sortDirection === 'asc' ? 1 : -1
    return [...countries].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === 'string' && typeof bv === 'string') {
        return av.localeCompare(bv, 'en', { sensitivity: 'base' }) * dir
      }
      return ((av ?? 0) - (bv ?? 0)) * dir
    })
  }, [countries, sortKey, sortDirection])

  function handleSort(key) {
    if (key === sortKey) {
      setSortDirection((dir) => (dir === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDirection(key === 'country' ? 'asc' : 'desc')
    }
  }

  return (
    <section className="countries-section" aria-label="Таблиця країн">
      <div className="countries-head">
        <h2>Країни</h2>
        <p className="countries-subtitle">
          Натисніть на заголовок стовпця, щоб сортувати (за назвою або числовим показником).
        </p>
      </div>
      {status === 'loading' ? (
        <StatusMessage kind="loading" title="Завантаження даних країн…" />
      ) : null}
      {status === 'error' ? (
        <StatusMessage kind="error" title="Не вдалося завантажити дані країн">
          {error}
        </StatusMessage>
      ) : null}
      {status === 'empty' ? (
        <StatusMessage kind="empty" title="Немає даних">
          API повернув порожній список країн.
        </StatusMessage>
      ) : null}
      {status === 'ready' ? (
        <CountryTable
          countries={sorted}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSort={handleSort}
        />
      ) : null}
    </section>
  )
}

export default CountriesContainer
