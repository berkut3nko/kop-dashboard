import FilterPanel from './FilterPanel.jsx'

const FIELDS = [
  { id: 'search', label: 'Пошук', kind: 'text', placeholder: 'Назва…' },
  { id: 'continent', label: 'Континент', kind: 'select', options: [{ value: 'all', label: 'Всі' }, { value: 'Europe', label: 'Європа' }] },
  { id: 'min', label: 'Мінімум', kind: 'number', min: 0, step: 1, error: 'Введіть ціле число' },
]

const meta = {
  title: 'Дизайн-система/Організми/FilterPanel',
  component: FilterPanel,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Панель фільтрів, зібрана з Card, FormField, Input та Select. Поля описуються пропом fields ' +
          '({id, label, kind, placeholder, options, error}), кожен контрол прив\'язується до форми ' +
          'ззовні через fieldProps (register). Контракт props: title, description, fields, fieldProps, onReset.',
      },
    },
  },
}

export default meta

export function Default() {
  return (
    <FilterPanel
      title="Фільтри"
      description="Пошук за назвою та фільтри по континенту."
      fields={FIELDS}
      fieldProps={() => ({})}
      onReset={() => {}}
    />
  )
}