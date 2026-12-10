import Input from './Input.jsx'

const meta = {
  title: 'Дизайн-система/Атоми/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Текстове або числове поле. Контракт props: type (text, number), placeholder, ' +
          'value, onChange, min, step та invalid (підсвітка помилки). Поле контролється ззовні, ' +
          'тому атом не знає нічого про форму чи дашборд.',
      },
    },
  },
  argTypes: {
    type: { control: 'select', options: ['text', 'number'] },
    placeholder: { control: 'text' },
    invalid: { control: 'boolean' },
  },
}

export default meta

export function Text() {
  return <Input id="demo-search" placeholder="Пошук…" />
}

export function Number() {
  return <Input id="demo-number" type="number" min={0} step={1} placeholder="Всі" />
}

export function Invalid() {
  return <Input id="demo-invalid" invalid placeholder="Помилка" value="-5" />
}