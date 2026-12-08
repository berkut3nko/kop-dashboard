import GlobalStatsContainer from './containers/GlobalStatsContainer.jsx'
import CountriesContainer from './containers/CountriesContainer.jsx'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>Епідемстатистика</h1>
        <p className="app-subtitle">
          Варіант 8 — disease.sh. Реальні дані з API, стани запиту, сортування таблиці країн.
        </p>
      </header>

      <GlobalStatsContainer />
      <CountriesContainer />
    </main>
  )
}

export default App
