// disease.sh API (без ключей) — URL-и та функції запитів для варіанту 8.
// GET /v3/covid-19/all — глобальна статистика (форма mockGlobal ЛР1).
// GET /v3/covid-19/countries?sort=cases — масив країн (форма mockCountries ЛР1).

const BASE_URL = 'https://disease.sh/v3/covid-19'

export async function getGlobalStats() {
  const response = await fetch(`${BASE_URL}/all`)
  if (!response.ok) {
    throw new Error(`Запит до статистики не вдався (HTTP ${response.status})`)
  }
  return response.json()
}

export async function getCountries() {
  const response = await fetch(`${BASE_URL}/countries?sort=cases`)
  if (!response.ok) {
    throw new Error(`Запит до країн не вдався (HTTP ${response.status})`)
  }
  const data = await response.json()
  return Array.isArray(data) ? data : []
}
