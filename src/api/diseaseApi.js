// disease.sh API (без ключей) — URL-и та функції запитів для варіанту 8.
// GET /v3/covid-19/countries?sort=cases — масив країн (форма mockCountries ЛР1).
// API не підтримує серверну фільтрацію (тільки sort), тому параметри форми,
// які приходять через useFetch, у запит не передаються — фільтрація й
// агрегація відбуваються клієнтськи (utils/filterCountries.js, utils/kpi.js).

const BASE_URL = 'https://disease.sh/v3/covid-19'

// У useFetch передається `getCountries` із параметрами форми; тут вони не йдуть
// у URL, оскільки API таких параметрів не підтримує.
export async function getCountries() {
  const response = await fetch(`${BASE_URL}/countries?sort=cases`)
  if (!response.ok) {
    throw new Error(`Запит до країн не вдався (HTTP ${response.status})`)
  }
  const data = await response.json()
  return Array.isArray(data) ? data : []
}

export async function getCountry(iso3) {
  const response = await fetch(`${BASE_URL}/countries/${iso3}`)
  if (!response.ok) {
    throw new Error(`Країну не знайдено (HTTP ${response.status})`)
  }
  return response.json()
}
