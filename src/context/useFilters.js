import { createContext, useContext } from 'react'

export const FiltersContext = createContext(null)

export function useFilters() {
  const context = useContext(FiltersContext)
  if (!context) {
    throw new Error('useFilters must be used within FiltersProvider')
  }
  return context
}