import { Routes, Route, NavLink } from 'react-router'
import DashboardPage from './pages/DashboardPage.jsx'
import CountryPage from './pages/CountryPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { useTheme } from './context/useTheme.js'
import './App.css'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Переключити тему (зараз ${theme === 'light' ? 'світла' : 'темна'})`}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  )
}

function App() {
  const { theme } = useTheme()

  return (
    <div className={`app ${theme === 'dark' ? 'app--dark' : ''}`}>
      <header className="app-header">
        <div className="app-header-main">
          <h1>Епідемстатистика</h1>
          <p className="app-subtitle">
            Варіант 8 — disease.sh. Контрольована форма фільтрів, власні хуки (useDebounce, useFetch),
            таблиця країн із сортуванням і KPI за вибраною вибіркою.
          </p>
        </div>
        <nav className="app-nav">
          <NavLink to="/" className="app-nav-link" end>
            Дашборд
          </NavLink>
        </nav>
        <ThemeToggle />
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/country/:iso3" element={<CountryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App