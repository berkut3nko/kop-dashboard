import DashboardContainer from './containers/DashboardContainer.jsx'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>Епідемстатистика</h1>
        <p className="app-subtitle">
          Варіант 8 — disease.sh. Контрольована форма фільтрів, власні хуки (useDebounce, useFetch),
          таблиця країн із сортуванням і KPI за вибраною вибіркою.
        </p>
      </header>

      <DashboardContainer />
    </main>
  )
}

export default App
