import { Link } from 'react-router'
import { formatNumber } from '../../utils/format.js'
import { countryKey } from '../../utils/countryKey.js'
import FavoriteButton from '../FavoriteButton/FavoriteButton.jsx'
import './CountryTable.css'

const CONTINENT_LABELS = {
  'North America': 'Північна Америка',
  'South America': 'Південна Америка',
  Europe: 'Європа',
  Asia: 'Азія',
  Africa: 'Африка',
  Oceania: 'Океанія',
}

const COLUMNS = [
  { key: 'country', label: 'Країна', sortable: true, numeric: false },
  { key: 'continent', label: 'Континент', sortable: false, numeric: false },
  { key: 'cases', label: 'Випадки', sortable: true, numeric: true },
  { key: 'deaths', label: 'Смерті', sortable: true, numeric: true },
  { key: 'recovered', label: 'Одужали', sortable: true, numeric: true },
  { key: 'active', label: 'Активні', sortable: true, numeric: true },
  { key: 'casesPerOneMillion', label: 'На 1 млн', sortable: true, numeric: true },
  { key: 'favorite', label: 'Обране', sortable: false, numeric: false },
]

// Презентаційна таблиця: дані, сортування та обране приходить через props.
// favorites — масив ключів; клік по зірці повідомляється нагору через onToggleFavorite.
function CountryTable({ countries, sortKey, sortDirection, onSort, favorites = [], onToggleFavorite }) {
  const favoriteSet = new Set(favorites)

  return (
    <div className="country-table-wrap">
      <table className="country-table">
        <thead>
          <tr>
            {COLUMNS.map((column) => {
              const active = sortKey === column.key
              return (
                <th
                  key={column.key}
                  scope="col"
                  className={column.numeric ? 'country-table-cell country-table-cell--numeric' : 'country-table-cell'}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className="country-table-sort"
                      aria-label={`Сортувати за полем: ${column.label}`}
                      aria-pressed={active}
                      onClick={() => onSort(column.key)}
                    >
                      {column.label}
                      {active ? (
                        <span className="country-table-sort-dir" aria-hidden="true">
                          {sortDirection === 'asc' ? '↑' : '↓'}
                        </span>
                      ) : null}
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {countries.map((country) => {
            const key = countryKey(country)
            const isFavorite = favoriteSet.has(key)
            const isClickable = Boolean(country.countryInfo?.iso3)

            return (
              <tr key={key} className={isFavorite ? 'country-table-row country-table-row--favorite' : 'country-table-row'}>
                <td className={isClickable ? 'country-table-cell country-table-cell--name country-table-cell--link' : 'country-table-cell country-table-cell--name'}>
                  {isClickable ? (
                    <Link to={`/country/${key}`} className="country-table-link">
                      {country.country}
                    </Link>
                  ) : (
                    country.country
                  )}
                </td>
                <td className="country-table-cell country-table-cell--muted">
                  {CONTINENT_LABELS[country.continent] ?? country.continent ?? '—'}
                </td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.cases ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.deaths ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.recovered ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.active ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">
                  {formatNumber(Math.round(country.casesPerOneMillion ?? 0))}
                </td>
                <td className="country-table-cell country-table-cell--favorite-cell">
                  <FavoriteButton
                    isFavorite={isFavorite}
                    onToggle={() => onToggleFavorite(key)}
                    label={`${isFavorite ? 'Видалити' : 'Додати'} ${country.country} ${isFavorite ? 'з обраного' : 'в обране'}`}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default CountryTable