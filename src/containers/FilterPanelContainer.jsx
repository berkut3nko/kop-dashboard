import { useEffect, useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { CONTINENTS } from '../utils/filterCountries.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { DEFAULT_FILTERS, useDashboardStore } from '../store/dashboardStore.js'
import { selectFilters } from '../store/selectors.js'
import { FilterPanel } from '../ui/index.js'

// Контейнер панелі фільтрів. Стан форми (react-hook-form) потрібен лише для вводу
// у поля, а затверджені значення зберігаються в менеджері стану: там єдине джерело
// істини, яке читають і графік, і таблиця, і блок «Обране».
// Значення переходять у store після паузи у ввіді (debounce), тому запит і вибірка
// не перебудовуються на кожну натиснуту клавішу. Опис полів формується тут і
// передається в організм FilterPanel із дизайн-системи як звичайні props.
const FIELD_OPTIONS = [{ value: 'all', label: 'Всі континенти' }].concat(
  CONTINENTS.map((continent) => ({ value: continent.id, label: continent.label })),
)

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

  const mergedErrors = errors ?? fieldErrors

  const fields = useMemo(
    () => [
      {
        id: 'search',
        label: 'Пошук за назвою',
        kind: 'text',
        placeholder: 'Наприклад, Україна…',
      },
      {
        id: 'continent',
        label: 'Континент',
        kind: 'select',
        options: FIELD_OPTIONS,
      },
      {
        id: 'minCases',
        label: 'Мінімум випадків',
        kind: 'number',
        placeholder: 'Всі',
        min: 0,
        step: 1,
        error: mergedErrors.minCases,
      },
      {
        id: 'limit',
        label: 'Ліміт країн',
        kind: 'number',
        placeholder: 'Всі',
        min: 1,
        step: 1,
        error: mergedErrors.limit,
      },
    ],
    [mergedErrors],
  )

  return (
    <FilterPanel
      title="Фільтри"
      description="Пошук за назвою та фільтри по континенту, мінімуму випадків і ліміту країн. Ввід затримується ~400 мс (debounce)."
      fields={fields}
      fieldProps={register}
      onReset={handleReset}
    />
  )
}

export default FilterPanelContainer