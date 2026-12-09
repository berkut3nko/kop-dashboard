import { useEffect, useState } from 'react'

// Власний хук затримки вводу: значення оновлюється лише через `delay` мс після останньої зміни.
// Використання: `const debounced = useDebounce(value, 400)` — `debounced` повертає стан,
// стабільний для подання в запит, поки користувач вводить.
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
