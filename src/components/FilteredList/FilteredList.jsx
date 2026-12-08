import { useState } from 'react'
import { formatNumber } from '../../utils/format.js'
import './FilteredList.css'

const CONTINENT_LABELS = {
  Americas: 'Америка',
  Asia: 'Азія',
  Europe: 'Європа',
  Africa: 'Африка',
  Oceania: 'Океанія',
}

function FilteredList({ items }) {
  const [category, setCategory] = useState('all')

  const continents = Array.from(new Set(items.map((item) => item.continent))).sort()
  const visible =
    category === 'all'
      ? items
      : items.filter((item) => item.continent === category)

  return (
    <div className="filtered-list">
      <h3 className="filtered-list-title">Країни</h3>
      <label className="filtered-list-field">
        <span className="filtered-list-field-label">Категорія</span>
        <select
          className="filtered-list-select"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">Усі</option>
          {continents.map((continent) => (
            <option key={continent} value={continent}>
              {CONTINENT_LABELS[continent] ?? continent}
            </option>
          ))}
        </select>
      </label>
      {visible.length === 0 ? (
        <p className="filtered-list-empty">Немає записів для цієї категорії.</p>
      ) : (
        <ul className="filtered-list-items">
          {visible.map((item) => (
            <li key={item.countryInfo.iso3 ?? item.country} className="filtered-list-item">
              <span className="filtered-list-name">{item.country}</span>
              <span className="filtered-list-continent">
                {CONTINENT_LABELS[item.continent] ?? item.continent}
              </span>
              <span className="filtered-list-cases">
                {formatNumber(item.cases)} випадків
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FilteredList
