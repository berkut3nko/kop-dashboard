import { useEffect } from 'react'
import { useDashboardStore } from './dashboardStore.js'
import { selectIsDark, selectTheme } from './selectors.js'

// Синхронізація теми з оформленням документа: клас на <html> читає CSS у src/index.css.
// Хук: єдине місце, де тема з менеджера стану впливає на всю сторінку.
export function useThemeEffect() {
  const theme = useDashboardStore(selectTheme)
  const isDark = useDashboardStore(selectIsDark)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle('theme-dark', isDark)
  }, [theme, isDark])
}