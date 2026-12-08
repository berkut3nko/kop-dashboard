import { useState } from 'react'
import KpiCard from './components/KpiCard/KpiCard.jsx'
import Counter from './components/Counter/Counter.jsx'
import UnitsToggle from './components/UnitsToggle/UnitsToggle.jsx'
import FilteredList from './components/FilteredList/FilteredList.jsx'
import { mockGlobal, mockCountries } from './data/mockData.js'
import { buildKpiCards } from './utils/kpi.js'
import './App.css'

function App() {
  const [mode, setMode] = useState('absolute')
  const cards = buildKpiCards(mockGlobal, mode)

  return (
    <main className="app">
      <header className="app-header">
        <h1>Епідемстатистика</h1>
        <p className="app-subtitle">
          ЛР1 — каркас дашборда, варіант 8 (disease.sh). Дані — mock, структурою з відповідями API.
        </p>
      </header>

      <section className="kpi-section" aria-label="Ключові показники">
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
              changePct={card.changePct}
              tone={card.tone}
            />
          ))}
        </div>
      </section>

      <section className="counter-section" aria-label="Лічильник">
        <Counter title="Демонстраційний лічильник" initialValue={10} />
      </section>

      <section className="filter-section" aria-label="Країни">
        <FilteredList items={mockCountries} />
      </section>
    </main>
  )
}

export default App
