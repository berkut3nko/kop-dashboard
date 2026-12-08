import { formatNumber } from './format.js'

export function perOneMillion(value, population) {
  if (!population) return 0
  return Math.round((value / population) * 1e6)
}

function todayLabel(delta) {
  const sign = delta >= 0 ? '+' : ''
  return `${sign}${formatNumber(delta)} сьогодні`
}

// KPI-картки рахуються з глобальних даних API (GET /v3/covid-19/all):
// значення — із total-поля; бейдж — зміна «сьогодні», обчислена з today*.
export function buildKpiCards(global, mode) {
  const isPerMillion = mode === 'perMillion'
  const population = global.population ?? 0
  const unit = isPerMillion ? 'на 1 млн' : ''
  const todayCases = global.todayCases ?? 0
  const todayDeaths = global.todayDeaths ?? 0
  const todayRecovered = global.todayRecovered ?? 0
  const todayActive = todayCases - todayRecovered - todayDeaths

  const valueFor = (total) => (isPerMillion ? perOneMillion(total, population) : total)

  return [
    {
      id: 'cases',
      title: 'Усього випадків',
      value: valueFor(global.cases ?? 0),
      unit,
      trend: todayLabel(todayCases),
      tone: 'negative',
    },
    {
      id: 'deaths',
      title: 'Смерті',
      value: valueFor(global.deaths ?? 0),
      unit,
      trend: todayLabel(todayDeaths),
      tone: 'negative',
    },
    {
      id: 'active',
      title: 'Активні',
      value: valueFor(global.active ?? 0),
      unit,
      trend: todayLabel(todayActive),
      tone: 'neutral',
    },
    {
      id: 'recovered',
      title: 'Одужали',
      value: valueFor(global.recovered ?? 0),
      unit,
      trend: todayLabel(todayRecovered),
      tone: 'positive',
    },
  ]
}
