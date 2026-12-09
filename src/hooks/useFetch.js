import { useEffect, useState } from 'react'

function toErrorMessage(err) {
  return err instanceof Error ? err.message : 'Не вдалося завантажити дані'
}

// Власний хук завантаження даних: приймає асинхронну fetch-функцію (params) і параметри
// запиту, повертає { data, loading, error }. Не прив'язаний до конкретного компонента:
// будь-яка функція (params) => Promise<data> працює без змін.
// Поточний запит «успішно завершився» лише тоді, коли `settled.params` — той самий об'єкт
// параметрів, що й зараз, тому `loading` похідний від стану, без синхронного setState в ефекті.
export function useFetch(fetcher, params) {
  const [settled, setSettled] = useState({ params: null, data: null, error: null })

  useEffect(() => {
    let cancelled = false

    fetcher(params)
      .then((data) => {
        if (!cancelled) setSettled({ params, data, error: null })
      })
      .catch((err) => {
        if (!cancelled) setSettled({ params, data: null, error: toErrorMessage(err) })
      })

    return () => {
      cancelled = true
    }
  }, [fetcher, params])

  const loading = settled.params !== params
  return {
    data: settled.data,
    loading,
    error: loading ? null : settled.error,
  }
}
