// Чиста логіка фільтрації країн: пошук за назвою, континент, мінімум випадків, ліміт.
// Ніякого стану, fetch чи side-effect — лише функції над масивами (простіше переперевикористати).

export const CONTINENTS = [
  { id: 'North America', label: 'Північна Америка' },
  { id: 'South America', label: 'Південна Америка' },
  { id: 'Europe', label: 'Європа' },
  { id: 'Asia', label: 'Азія' },
  { id: 'Africa', label: 'Африка' },
  { id: 'Oceania', label: 'Океанія' },
]

function parseOptionalInteger(value, min) {
  if (value === '' || value === null || value === undefined) return null
  const n = Number(value)
  return Number.isInteger(n) && n >= min ? n : null
}

// Перевірка параметрів форми; повертає масив { minCases?, limit? } текстових помилок.
export function validateFilters(values) {
  const errors = {}

  if (values.minCases !== '' && values.minCases !== undefined) {
    if (parseOptionalInteger(values.minCases, 0) === null) {
      errors.minCases = 'Введіть невід’ємне ціле число (≥ 0)'
    }
  }
  if (values.limit !== '' && values.limit !== undefined) {
    if (parseOptionalInteger(values.limit, 1) === null) {
      errors.limit = 'Введіть ціле число від 1'
    }
  }
  return errors
}

export function filterCountries(countries, params) {
  const search = (params.search ?? '').trim().toLowerCase()
  const continent = params.continent ?? 'all'
  const minCases = parseOptionalInteger(params.minCases, 0)
  const limit = parseOptionalInteger(params.limit, 1)

  let result = Array.isArray(countries) ? countries : []

  if (continent !== 'all') {
    result = result.filter((country) => country.continent === continent)
  }
  if (search) {
    result = result.filter((country) => (country.country ?? '').toLowerCase().includes(search))
  }
  if (minCases !== null) {
    result = result.filter((country) => (country.cases ?? 0) >= minCases)
  }
  if (limit !== null) {
    result = [...result].sort((a, b) => (b.cases ?? 0) - (a.cases ?? 0)).slice(0, limit)
  }
  return result
}
