import { Routes, Route, NavLink } from 'react-router'
import DashboardPage from './pages/DashboardPage.jsx'
import CountryPage from './pages/CountryPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { useDashboardStore } from './store/dashboardStore.js'
import { selectTheme } from './store/selectors.js'
import { useThemeEffect } from './store/theme.js'
import './App.css'

// Кнопка теми: тема читається через селектор, зміна виконується дією toggleTheme,
// а не локальним useState.
function ThemeToggle() {
  const theme = useDashboardStore(selectTheme)
  const toggleTheme = useDashboardStore((state) => state.toggleTheme)
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={`Переключити тему (зараз ${isDark ? 'темна' : 'світла'})`}
    >
      <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
    </button>
  )
}

function App() {
  useThemeEffect()

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-main">
          <h1>Епідемстатистика</h1>
          <p className="app-subtitle">
            Варіант 8, disease.sh. Глобальний стан у менеджері Zustand: фільтри, обране, тема,
            тип графіка. Recharts показує вибірку, що реагує на фільтри.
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