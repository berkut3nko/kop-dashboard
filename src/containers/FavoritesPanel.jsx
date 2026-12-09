import { useMemo } from 'react'
import { Link } from 'react-router'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectCountries, selectFavorites } from '../store/selectors.js'
import FavoriteButton from '../components/FavoriteButton/FavoriteButton.jsx'
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx'
import { countryKey } from '../utils/countryKey.js'
import { formatNumber } from '../utils/format.js'
import './FavoritesPanel.css'

// Контейнер блоку «Обране»: список ключів обраного читається через селектор,
// дані країн — з кешу в менеджері стану. Клік по зірці викликає дію toggleFavorite.
function FavoritesPanel() {
  const favorites = useDashboardStore(selectFavorites)
  const countries = useDashboardStore(selectCountries)
  const toggleFavorite = useDashboardStore((state) => state.toggleFavorite)

  const rows = useMemo(() => {
    const byKey = new Map((countries ?? []).map((country) => [countryKey(country), country]))
    return favorites
      .map((key) => ({ key, country: byKey.get(key) }))
      .filter((row) => row.country)
  }, [favorites, countries])

  return (
    <section className="favorites-panel" aria-label="Обране">
      <div className="dashboard-section-head">
        <h2>Обране</h2>
        <span className="dashboard-section-note">
          {favorites.length === 0 ? 'Поки що порожньо' : `${favorites.length} у списку`}
        </span>
      </div>

      {favorites.length === 0 ? (
        <StatusMessage kind="empty" title="Немає обраних країн">
          Натисніть зірку у рядку таблиці, щоб додати країну в обране.
        </StatusMessage>
      ) : (
        <ul className="favorites-list">
          {rows.map(({ key, country }) => (
            <li key={key} className="favorites-item">
              <Link to={`/country/${key}`} className="favorites-item-link">
                {country.country}
              </Link>
              <span className="favorites-item-value">{formatNumber(country.cases ?? 0)} випадків</span>
              <FavoriteButton
                isFavorite
                onToggle={() => toggleFavorite(key)}
                label={`Видалити ${country.country} з обраного`}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default FavoritesPanel