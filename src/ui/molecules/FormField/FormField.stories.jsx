import FormField from './FormField.jsx'
import Input from '../../atoms/Input/Input.jsx'

const meta = {
  title: 'Дизайн-система/Молекули/FormField',
  component: FormField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Поле форми: підпис, контрол і повідомлення про помилку. Контрол приходить пропом ' +
          'control (зазвичай Input або Select), тому молекула не знає, який саме контрол усередині. ' +
          'Контракт props: id, label, error, control.',
      },
    },
  },
}

export default meta

export function WithInput() {
  return <FormField id="f1" label="Пошук" control={<Input id="f1" placeholder="Назва…" />} />
}

export function WithError() {
  return (
    <FormField
      id="f2"
      label="Мінімум випадків"
      error="Введіть невід’ємне ціле число (≥ 0)"
      control={<Input id="f2" type="number" invalid />}
    />
  )
}