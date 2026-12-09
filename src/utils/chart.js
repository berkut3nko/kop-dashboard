// Побудова даних для графіка: країн вибірки або кумулятивного рядка країни.
// Тільки чисті функції над масивами, без стану та запитів.

// Країни вибірки у вигляді точок для Recharts. Порядок і ліміт визначає
// контейнер (сортування та limit беруться з менеджера стану), тому тут лише map.
export function toChartPoints(countries) {
  return countries.map((country) => ({
    key: country.countryInfo?.iso3 ?? country.country,
    name: country.country,
    cases: country.cases ?? 0,
    deaths: country.deaths ?? 0,
  }))
}

function toSortedEntries(record) {
  return Object.entries(record ?? {})
    .map(([date, value]) => ({ date, value: Number(value) || 0 }))
    .sort((a, b) => parseDate(a.date) - parseDate(b.date))
}

function parseDate(date) {
  const [month, day, year] = String(date).split('/')
  return new Date(Number(year), Number(month) - 1, Number(day)).getTime()
}

// Кумулятивні ряди історії (cases, deaths) у точки: { date, cases, deaths }.
// Рядки мають однакові дати, тому об'єднуємо їх у спільну точку по даті.
export function toTimelinePoints(timeline) {
  const cases = toSortedEntries(timeline?.cases)
  const deaths = toSortedEntries(timeline?.deaths)
  const deathsByDate = new Map(deaths.map((point) => [point.date, point.value]))

  return cases.map((point) => ({
    date: point.date,
    cases: point.value,
    deaths: deathsByDate.get(point.date) ?? 0,
  }))
}