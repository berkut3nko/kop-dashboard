import { useDashboardStore } from './dashboardStore.js'

// Селектори: єдиний спосіб прочитати глобальний стан. Кожен повертає скаляр
// (рядок, булеве значення) або структуру, що зберігається в стані, тому Zustand
// порівнює результат через Object.is і не перерендерує компонент без потреби.

export const selectFilters = (state) => state.filters
export const selectFavorites = (state) => state.favorites
export const selectChartType = (state) => state.chartType
export const selectTheme = (state) => state.theme
export const selectSortKey = (state) => state.sortKey
export const selectSortDirection = (state) => state.sortDirection
export const selectCountries = (state) => state.countries
export const selectCountriesError = (state) => state.countriesError
export const selectCountriesLoading = (state) => state.countriesLoading

export const selectIsDark = (state) => state.theme === 'dark'

// Ключі обраного для однієї країни; повертає масив, тому вибір робить Select.
export const selectIsFavorite = (iso3) => (state) => state.favorites.includes(iso3)

// Хуки-селектори: скорочення для частого читання, щоб у компонентах не повторювався виклик store.
export const useFilters = () => useDashboardStore(selectFilters)
export const useFavorites = () => useDashboardStore(selectFavorites)
export const useChartType = () => useDashboardStore(selectChartType)
export const useIsFavorite = (iso3) => useDashboardStore(selectIsFavorite(iso3))