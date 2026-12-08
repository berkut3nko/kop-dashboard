export function perOneMillion(value, population) {
  if (!population) return 0
  return Math.round((value / population) * 1e6)
}

export function buildKpiCards(global, mode) {
  const isPerMillion = mode === 'perMillion'
  const population = global.population
  const unit = isPerMillion ? 'на 1 млн' : ''
  return [
    {
      id: 'cases',
      title: 'Усього випадків',
      value: isPerMillion ? perOneMillion(global.cases, population) : global.cases,
      unit,
      changePct: 2.4,
      tone: 'negative',
    },
    {
      id: 'deaths',
      title: 'Смерті',
      value: isPerMillion ? perOneMillion(global.deaths, population) : global.deaths,
      unit,
      changePct: 0.7,
      tone: 'negative',
    },
    {
      id: 'active',
      title: 'Активні',
      value: isPerMillion ? perOneMillion(global.active, population) : global.active,
      unit,
      changePct: -1.8,
      tone: 'positive',
    },
    {
      id: 'recovered',
      title: 'Одужали',
      value: isPerMillion ? perOneMillion(global.recovered, population) : global.recovered,
      unit,
      changePct: 3.1,
      tone: 'positive',
    },
  ]
}
