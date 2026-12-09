import { Link } from 'react-router'
import { formatNumber } from '../../utils/format.js'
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
]

function recordKey(country) {
  return country.countryInfo?.iso3 ?? country.country
}

function continentLabel(continent) {
  return CONTINENT_LABELS[continent] ?? continent ?? '—'
}

function directionLabel(direction) {
  return direction === 'asc' ? '↑' : '↓'
}

function CountryTable({ countries, sortKey, sortDirection, onSort }) {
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
                          {directionLabel(sortDirection)}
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
            const key = recordKey(country)
            const iso3 = country.countryInfo?.iso3
            const isClickable = Boolean(iso3)
            
            const nameClass = isClickable 
              ? 'country-table-cell country-table-cell--name country-table-cell--link'
              : 'country-table-cell country-table-cell--name'
            
            return (
              <tr key={key}>
                <td className={nameClass}>
                  {isClickable ? (
                    <Link to={`/country/${iso3}`} className="country-table-link">
                      {country.country}
                    </Link>
                  ) : (
                    country.country
                  )}
                </td>
                <td className="country-table-cell country-table-cell--muted">{continentLabel(country.continent)}</td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.cases ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.deaths ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.recovered ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">{formatNumber(country.active ?? 0)}</td>
                <td className="country-table-cell country-table-cell--numeric">
                  {formatNumber(Math.round(country.casesPerOneMillion ?? 0))}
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
