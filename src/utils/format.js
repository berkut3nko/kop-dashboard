export function formatNumber(value) {
  return new Intl.NumberFormat('uk-UA').format(value)
}

export function formatPercent(value) {
  const formatted = new Intl.NumberFormat('uk-UA', {
    signDisplay: 'always',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)
  return `${formatted} %`
}
