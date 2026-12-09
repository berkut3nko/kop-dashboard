import { FiltersContext } from './useFilters.js'

export function FiltersProvider({ filters, children }) {
  return (
    <FiltersContext.Provider value={filters}>
      {children}
    </FiltersContext.Provider>
  )
}