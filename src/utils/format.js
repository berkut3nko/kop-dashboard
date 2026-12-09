export function formatNumber(value) {
  return new Intl.NumberFormat('uk-UA').format(value)
}

// Стислі підписи вісей графіка: 1500000 показується як 1,5 млн.
export function formatCompact(value) {
  return new Intl.NumberFormat('uk-UA', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}