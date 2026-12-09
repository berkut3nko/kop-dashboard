import { create } from 'zustand'

// Централізований менеджер стану (Zustand). Тут живе глобальний стан застосунку:
// активні фільтри (пошук, континент, мінімум випадків, ліміт, режим показників),
// список «обране», тип графіка, тема оформлення, сортування таблиці та кеш
// завантажених даних країн.
// Єдине джерело істини: стан змінюється лише через дії нижче, кожна дія робить
// новий об'єкт стану ({...state, ...patch}), тому прямих мутацій немає.

export const DEFAULT_FILTERS = {
  search: '',
  continent: 'all',
  minCases: '',
  limit: '',
  mode: 'absolute',
}

// Стабільна посилання для параметрів запиту: useFetch не запитує повторно,
// поки цей об'єкт не змінюється, тому кеш даних працює без зайвих запитів.
export const DEFAULT_PARAMS = Object.freeze({ sort: 'cases' })

export const CHART_TYPES = [
  { id: 'line', label: 'Лінійний' },
  { id: 'bar', label: 'Стовпчиковий' },
]

function toggleFavorite(list, key) {
  return list.includes(key) ? list.filter((item) => item !== key) : [...list, key]
}

export const useDashboardStore = create((set) => ({
  filters: DEFAULT_FILTERS,
  favorites: [],
  chartType: 'bar',
  theme: 'light',
  sortKey: 'cases',
  sortDirection: 'desc',
  countries: null,
  countriesError: null,
  countriesLoading: false,

  setFilters: (patch) => set((state) => ({ filters: { ...state.filters, ...patch } })),

  resetFilters: () => set({ filters: DEFAULT_FILTERS }),

  setMode: (mode) => set((state) => ({ filters: { ...state.filters, mode } })),

  toggleFavorite: (key) => set((state) => ({ favorites: toggleFavorite(state.favorites, key) })),

  setChartType: (chartType) => set({ chartType }),

  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),

  requestSort: (key) =>
    set((state) =>
      key === state.sortKey
        ? { sortDirection: state.sortDirection === 'asc' ? 'desc' : 'asc' }
        : { sortKey: key, sortDirection: key === 'country' ? 'asc' : 'desc' },
    ),

  setCountriesLoading: (countriesLoading) => set({ countriesLoading }),

  setCountries: (countries, countriesError) =>
    set({ countries, countriesError, countriesLoading: false }),
}))