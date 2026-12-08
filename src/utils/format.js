export function formatNumber(value) {
  return new Intl.NumberFormat('uk-UA').format(value)
}
