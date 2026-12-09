import { formatNumber } from './format.js'

export function perOneMillion(value, population) {
  if (!population) return 0
  return Math.round((value / population) * 1e6)
}

function todayLabel(delta) {
  const sign = delta >= 0 ? '+' : ''
  return `${sign}${formatNumber(delta)} сьогодні`
}

// Агрегація країн у вибірці → об’єкт у формі глобальної статистики,
// без полів «сьогодні» (їх у країн немає — лише загальні total'и).
export function aggregateCountries(countries) {
  const totals = { cases: 0, deaths: 0, active: 0, recovered: 0, population: 0 }
  for (const country of countries) {
    totals.cases += country.cases ?? 0
    totals.deaths += country.deaths ?? 0
    totals.active += country.active ?? 0
    totals.recovered += country.recovered ?? 0
    totals.population += country.population ?? 0
  }
  return totals
}

// KPI-картки рахуються з об’єкта { cases, deaths, active, recovered, population }
// (глобальна статистика API чи сума вибірки). Бейдж «сьогодні» з’являється
// лише коли є сегодняні дельти (todayCases / todayDeaths / todayRecovered).
export function buildKpiCards(stats, mode) {
  const isPerMillion = mode === 'perMillion'
  const population = stats.population ?? 0
  const unit = isPerMillion ? 'на 1 млн' : ''
  const todayCases = stats.todayCases ?? null
  const todayDeaths = stats.todayDeaths ?? null
  const todayRecovered = stats.todayRecovered ?? null
  const todayActive =
    todayCases !== null && todayDeaths !== null && todayRecovered !== null
      ? todayCases - todayRecovered - todayDeaths
      : null

  const valueFor = (total) => (isPerMillion ? perOneMillion(total, population) : total)

  return [
    {
      id: 'cases',
      title: 'Усього випадків',
      value: valueFor(stats.cases ?? 0),
      unit,
      trend: todayCases !== null ? todayLabel(todayCases) : null,
      tone: 'negative',
    },
    {
      id: 'deaths',
      title: 'Смерті',
      value: valueFor(stats.deaths ?? 0),
      unit,
      trend: todayDeaths !== null ? todayLabel(todayDeaths) : null,
      tone: 'negative',
    },
    {
      id: 'active',
      title: 'Активні',
      value: valueFor(stats.active ?? 0),
      unit,
      trend: todayActive !== null ? todayLabel(todayActive) : null,
      tone: 'neutral',
    },
    {
      id: 'recovered',
      title: 'Одужали',
      value: valueFor(stats.recovered ?? 0),
      unit,
      trend: todayRecovered !== null ? todayLabel(todayRecovered) : null,
      tone: 'positive',
    },
  ]
}
