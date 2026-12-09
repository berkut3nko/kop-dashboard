import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import FilterPanel from '../components/FilterPanel/FilterPanel.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { DEFAULT_FILTERS, useDashboardStore } from '../store/dashboardStore.js'
import { selectFilters } from '../store/selectors.js'

// Контейнер панелі фільтрів. Стан форми (react-hook-form) потрібен лише для вводу
// у поля, а затверджені значення зберігаються в менеджері стану: там єдине джерело
// істини, яке читають і графік, і таблиця, і блок «Обране».
// Значення переходять у store після паузи у ввіді (debounce), тому запит і вибірка
// не перебудовуються на кожну натиснуту клавішу.
function FilterPanelContainer({ errors }) {
  const filters = useDashboardStore(selectFilters)
  const setFilters = useDashboardStore((state) => state.setFilters)
  const resetFilters = useDashboardStore((state) => state.resetFilters)

  const { register, control, reset, formState: { errors: fieldErrors } } = useForm({
    defaultValues: DEFAULT_FILTERS,
    mode: 'onChange',
  })

  const values = useWatch({ control })
  const debounced = useDebounce(values, 400)

  // Скидання фільтрів з іншого місця (наприклад, кнопка «Обране») має помітитись і у формі.
  useEffect(() => {
    const same = Object.keys(DEFAULT_FILTERS).every((field) => filters[field] === values?.[field])
    if (!same) reset({ ...filters })
  }, [filters, reset, values])

  // Затверджені значення форми йдуть в менеджер стану (дія setFilters).
  useEffect(() => {
    const same = Object.keys(DEFAULT_FILTERS).every((field) => filters[field] === debounced?.[field])
    if (!same) setFilters({ ...debounced })
  }, [debounced, filters, setFilters])

  function handleReset() {
    reset({ ...DEFAULT_FILTERS })
    resetFilters()
  }

  return (
    <FilterPanel
      register={register}
      errors={errors ?? fieldErrors}
      onReset={handleReset}
    />
  )
}

export default FilterPanelContainer