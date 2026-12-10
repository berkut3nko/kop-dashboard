import Select from './Select.jsx'

const OPTIONS = [
  { value: 'all', label: 'Всі континенти' },
  { value: 'Europe', label: 'Європа' },
  { value: 'Asia', label: 'Азія' },
]

const meta = {
  title: 'Дизайн-система/Атоми/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Випадаючий список. Контракт props: options ({value, label}), value, onChange ' +
          'та invalid (підсвітка помилки). Опції приходять ззовні, тому атом не знає, ' +
          'що саме вибирає користувач.',
      },
    },
  },
  argTypes: {
    invalid: { control: 'boolean' },
  },
}

export default meta

export function Default() {
  return <Select id="demo-select" options={OPTIONS} value="all" onChange={() => {}} />
}

export function Invalid() {
  return <Select id="demo-invalid" options={OPTIONS} invalid value="all" onChange={() => {}} />
}