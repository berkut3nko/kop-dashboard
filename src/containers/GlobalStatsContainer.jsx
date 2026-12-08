import { useEffect, useMemo, useState } from 'react'
import { getGlobalStats } from '../api/diseaseApi.js'
import { buildKpiCards } from '../utils/kpi.js'
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx'
import KpiCard from '../components/KpiCard/KpiCard.jsx'
import UnitsToggle from '../components/UnitsToggle/UnitsToggle.jsx'
import './GlobalStatsContainer.css'

function GlobalStatsContainer() {
  const [global, setGlobal] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [mode, setMode] = useState('absolute')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      setError(null)
      try {
        const data = await getGlobalStats()
        if (cancelled) return
        setGlobal(data)
        setStatus(data && data.cases !== undefined ? 'ready' : 'empty')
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

  const cards = useMemo(
    () => (global ? buildKpiCards(global, mode) : []),
    [global, mode],
  )

  return (
    <section className="kpi-section" aria-label="Ключові показники">
      {status === 'loading' ? (
        <StatusMessage kind="loading" title="Завантаження ключових показників…" />
      ) : null}
      {status === 'error' ? (
        <StatusMessage kind="error" title="Не вдалося завантажити показники">
          {error}
        </StatusMessage>
      ) : null}
      {status === 'empty' ? (
        <StatusMessage kind="empty" title="Немає даних">
          Глобальна статистика недоступна або пуста.
        </StatusMessage>
      ) : null}
      {status === 'ready' ? (
        <>
          <div className="kpi-head">
            <h2>Ключові показники</h2>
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
        </>
      ) : null}
    </section>
  )
}

export default GlobalStatsContainer
