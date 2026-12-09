import { CONTINENTS } from '../../utils/filterCountries.js'
import './FilterPanel.css'

// Presentational-панель фільтрів. Вся логіка форми (react-hook-form) живе в контейнері;
// тут лише рендер: поля (register), помилки (errors), кнопка скидання (onReset).
// Поля — контрольовані RHF'ом (value не задається напрямую в DOM), єдина істина — стан форми.
function FilterPanel({ register, errors, onReset }) {
  return (
    <form
      className="filter-panel"
      noValidate
      aria-label="Панель фільтрів"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="filter-panel-head">
        <h2 className="filter-panel-title">Фільтри</h2>
        <p className="filter-panel-subtitle">
          Пошук за назвою та фільтри по континенту, мінімуму випадків і ліміту країн.
          Ввід затримується ~400 мс (debounce), тому запит формується лише після паузи.
        </p>
      </div>

      <div className="filter-panel-grid">
        <div className="filter-field filter-field--search">
          <label className="filter-field-label" htmlFor="filter-search">
            Пошук за назвою
          </label>
          <input
            id="filter-search"
            type="text"
            autoComplete="off"
            placeholder="Наприклад, Україна…"
            {...register('search')}
          />
        </div>

        <div className="filter-field">
          <label className="filter-field-label" htmlFor="filter-continent">
            Континент
          </label>
          <select id="filter-continent" {...register('continent')}>
            <option value="all">Всі континенти</option>
            {CONTINENTS.map((continent) => (
              <option key={continent.id} value={continent.id}>
                {continent.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label className="filter-field-label" htmlFor="filter-min-cases">
            Мінімум випадків
          </label>
          <input
            id="filter-min-cases"
            type="number"
            min="0"
            step="1"
            placeholder="Всі"
            {...register('minCases')}
          />
          {errors.minCases ? (
            <span className="filter-field-error" role="alert">
              {errors.minCases.message}
            </span>
          ) : null}
        </div>

        <div className="filter-field">
          <label className="filter-field-label" htmlFor="filter-limit">
            Ліміт країн
          </label>
          <input
            id="filter-limit"
            type="number"
            min="1"
            step="1"
            placeholder="Всі"
            {...register('limit')}
          />
          {errors.limit ? (
            <span className="filter-field-error" role="alert">
              {errors.limit.message}
            </span>
          ) : null}
        </div>
      </div>

      <button type="button" className="filter-panel-reset" onClick={onReset}>
        Скинути фільтри
      </button>
    </form>
  )
}

export default FilterPanel
